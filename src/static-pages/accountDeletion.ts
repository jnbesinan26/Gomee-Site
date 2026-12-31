/**
 * Deletes a Gomee account from the website, without the app: sign in with Google, type DELETE,
 * follow the progress. Adds this to the static page /account-deletion/, which offers the email
 * request on its own.
 *
 * The session is only kept in memory and ended afterwards. Nothing starts by itself.
 */

const SUPABASE_URL = process.env.VUE_APP_SUPABASE_URL || '';
/** The public key */
const SUPABASE_KEY = process.env.VUE_APP_SUPABASE_KEY || '';

/** Must be in the redirect URLs of Supabase Auth, exactly like this */
const PAGE_URL = `${window.location.origin}/account-deletion/`;

/** For this tab: what proves that a return from Google belongs to a sign-in started here */
const SIGN_IN_KEY = 'gomee_deletion_sign_in';
/** On this device: the receipt, to show the progress again later. Nothing about the account */
const REQUEST_KEY = 'gomee_account_deletion';

const SIGN_IN_LIMIT_MS = 10 * 60_000;
/** An unknown receipt is only final after this long: the server may still be busy with the request */
const START_SETTLED_MS = 90_000;
const REQUEST_TIMEOUT_MS = 30_000;
const FIRST_DELAY_MS = 2_000;
const MAX_DELAY_MS = 30_000;

interface SignIn {
  verifier: string;
  startedAt: number;
}

interface Session {
  token: string;
  email: string;
  /** Signing in here made the account */
  isNew: boolean;
}

interface DeletionRequest {
  receipt: string;
  sentAt: number;
  /** The server confirmed that the account is locked */
  locked: boolean;
  /** The server keeps the receipt */
  tracked: boolean;
}

const LOCKED_TEXT =
  "Your account is locked and is being deleted. Most accounts are deleted within minutes. If we need to handle your request by hand, we finish it within 7 days. This can't be undone.";
const LOCKED_SIGN_IN =
  "This account is locked, so you can't sign in. If you asked to delete it, it is being deleted. Questions? Contact support@gomee.app.";
const SIGN_IN_FAILED = "Google sign-in wasn't completed. Nothing was deleted. Please try again.";

const PROBLEMS: Record<string, string> = {
  reauthentication_required:
    'Nothing was deleted. Your sign-in is too old. Please sign in with Google again.',
  last_admin:
    "Nothing was deleted. This is the last administrator account of Gomee, so it can't be deleted here. Please contact support@gomee.app. We finish your request within 7 days.",
  payment_record:
    "Nothing was deleted. This account has a payment record, so it can't be deleted here. Please contact support@gomee.app. We finish your request within 7 days.",
  unavailable:
    "Nothing was deleted. Account deletion isn't available right now. Please try again later, or email us.",
};
const FAILED = 'Nothing was deleted. Please check your connection and try again, or email us.';

const element = <T extends HTMLElement = HTMLElement>(id: string) =>
  document.getElementById(id) as T;

const CONTROLS = ['confirm', 'remove-empty', 'sign-in', 'check', 'done', 'another', 'cancel'] as const;

const show = (
  title: string,
  message: string,
  controls: (typeof CONTROLS)[number][],
  problem = '',
) => {
  element('title').textContent = title;
  element('message').textContent = message;
  element('problem').textContent = problem;
  element('problem').hidden = !problem;
  CONTROLS.forEach((id) => (element(id).hidden = !controls.includes(id)));
  element('self-service').hidden = false;
};

const showStart = (problem = '') =>
  show(
    'Delete it now',
    'Sign in with the Google account you use for Gomee. Nothing is deleted before you confirm it.',
    ['sign-in'],
    problem,
  );

const toBase64Url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');

const randomBytes = () => crypto.getRandomValues(new Uint8Array(32));

const post = (path: string, body: object, token = SUPABASE_KEY, keepalive = false) =>
  fetch(`${SUPABASE_URL}${path}`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
    keepalive,
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

// ---------------------------------------------------------------------------------------------
// Sign-in
// ---------------------------------------------------------------------------------------------

let session: Session | null = null;

const endSession = () => {
  if (!session) return;
  const { token } = session;
  session = null;
  // Best effort: the server ends it by itself when the account is locked
  post('/auth/v1/logout?scope=local', {}, token, true).catch(() => undefined);
};

const signIn = async () => {
  const verifier = toBase64Url(randomBytes());
  const challenge = toBase64Url(
    new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))),
  );
  endSession();
  sessionStorage.setItem(SIGN_IN_KEY, JSON.stringify({ verifier, startedAt: Date.now() }));

  const query = new URLSearchParams({
    provider: 'google',
    redirect_to: PAGE_URL,
    code_challenge: challenge,
    code_challenge_method: 's256',
    prompt: 'select_account',
  });
  window.location.assign(`${SUPABASE_URL}/auth/v1/authorize?${query}`);
};

const readTokenTime = (token: string): number => {
  const payload = (token.split('.')[1] ?? '').replace(/-/g, '+').replace(/_/g, '/');
  return JSON.parse(atob(payload)).iat * 1000;
};

/** Gives the sign-in started in this tab, once */
const takeSignIn = (): SignIn | null => {
  const stored = sessionStorage.getItem(SIGN_IN_KEY);
  sessionStorage.removeItem(SIGN_IN_KEY);
  try {
    const started = JSON.parse(stored ?? 'null') as SignIn | null;
    const age = Date.now() - (started?.startedAt ?? 0);
    return started?.verifier && age >= 0 && age < SIGN_IN_LIMIT_MS ? started : null;
  } catch {
    return null;
  }
};

/** @returns what to tell when it failed */
const finishSignIn = async (code: string): Promise<string | null> => {
  // Without it, the link was not opened by the sign-in of this tab
  const started = takeSignIn();
  if (!started) return SIGN_IN_FAILED;

  try {
    const response = await post('/auth/v1/token?grant_type=pkce', {
      auth_code: code,
      code_verifier: started.verifier,
    });
    const data = await response.json();
    if (!response.ok) {
      return data.error_code === 'user_banned' || data.code === 'user_banned'
        ? LOCKED_SIGN_IN
        : SIGN_IN_FAILED;
    }

    const token: string = data.access_token;
    const { email, created_at } = data.user;
    // Both are times of the server, so the clock of this device does not matter
    const accountAge = readTokenTime(token) - Date.parse(created_at);
    const isNew = accountAge < Date.now() - started.startedAt + 2_000;
    session = { token, email, isNew };
    return null;
  } catch {
    return SIGN_IN_FAILED;
  }
};

const showSignedIn = () => {
  if (!session) return showStart();
  const { email, isNew } = session;

  if (isNew) {
    show(
      'No Gomee account found',
      `There was no Gomee account for ${email}. Signing in here just made an empty one. You can remove it now, or sign in with another Google account. If you leave this page, the empty account stays.`,
      ['remove-empty', 'sign-in'],
    );
    return;
  }
  element<HTMLInputElement>('confirmation').value = '';
  element<HTMLButtonElement>('delete').disabled = true;
  show(
    'Confirm it',
    `You are signed in as ${email}. This permanently deletes this Gomee account, with its stores and the messages and photos it sent. It can't be undone.`,
    ['confirm', 'cancel'],
  );
};

// ---------------------------------------------------------------------------------------------
// Deletion
// ---------------------------------------------------------------------------------------------

const readRequest = (): DeletionRequest | null => {
  try {
    const request = JSON.parse(localStorage.getItem(REQUEST_KEY) ?? 'null');
    return typeof request?.receipt === 'string' ? request : null;
  } catch {
    return null;
  }
};

const saveRequest = (request: DeletionRequest) =>
  localStorage.setItem(REQUEST_KEY, JSON.stringify(request));

const callDeletion = async (body: object, token?: string) => {
  const response = await post('/functions/v1/account-deletion', body, token);
  return { status: response.status, data: response.ok ? await response.json() : null };
};

let isStarting = false;

/** One attempt is enough, except for a receipt that is already in use */
const requestDeletion = async (token: string, attempt = 1): Promise<void> => {
  const receipt = Array.from(randomBytes(), (byte) => byte.toString(16).padStart(2, '0')).join('');
  const request = { receipt, sentAt: Date.now(), locked: false, tracked: true };
  // Before the request, so that a lost answer or a closed page can be resolved later
  saveRequest(request);

  const refuse = (problem: string) => {
    localStorage.removeItem(REQUEST_KEY);
    endSession();
    showStart(problem);
  };

  let result = '';
  try {
    const { status, data } = await callDeletion({ action: 'start', receipt }, token);
    if (status === 401) return refuse(PROBLEMS.reauthentication_required ?? FAILED);
    if (status >= 400 && status < 500) return refuse(FAILED);
    result = data?.result;
    if (result === 'started' || result === 'already_started') {
      saveRequest({ ...request, locked: true, tracked: data.receiptSaved });
    }
  } catch {
    // No usable answer: the account may be locked, which followRequest() finds out
  }

  if (result === 'invalid_receipt' && attempt === 1) return requestDeletion(token, 2);
  if (result === 'invalid_receipt') return refuse(FAILED);
  const problem = PROBLEMS[result];
  if (problem) return refuse(problem);
  followRequest();
};

const startDeletion = async () => {
  if (isStarting || !session) return;
  isStarting = true;
  show('Asking for the deletion', 'Please wait.', []);
  try {
    await requestDeletion(session.token);
  } catch {
    // The receipt could not be stored, so nothing was sent
    endSession();
    showStart(FAILED);
  } finally {
    isStarting = false;
  }
};

// ---------------------------------------------------------------------------------------------
// Progress
// ---------------------------------------------------------------------------------------------

let timer: number | undefined;
let delay = FIRST_DELAY_MS;
let failures = 0;
let isChecking = false;

const showLocked = (note: string) => show('Deleting Your Account', `${LOCKED_TEXT} ${note}`, ['another']);

const showChecking = () =>
  show(
    'Checking Your Request',
    "We didn't get an answer, so we're checking whether deleting your account has started. This can take up to 2 minutes.",
    [],
  );

const showUnconfirmed = (request: DeletionRequest) => {
  if (request.locked) return showLocked("We can't get an update right now. We'll keep trying.");
  if (failures < 2) return;
  show(
    'Not Confirmed Yet',
    "We can't reach Gomee to find out whether your account is being deleted. It may already be locked. Please check your connection. We'll keep trying while this page is open.",
    ['check'],
  );
};

/** @returns whether to ask again */
const showState = (state: string, request: DeletionRequest, isSettled: boolean): boolean => {
  if (state === 'not_found') {
    if (request.locked) {
      show(
        'No Longer Available',
        "Your account was locked to be deleted, but the record of it is no longer available. We can't show whether it was finished. If you have questions, please contact support@gomee.app.",
        ['done'],
      );
      return false;
    }
    if (!isSettled) {
      // Gomee may have been out of reach before
      showChecking();
      return true;
    }
    localStorage.removeItem(REQUEST_KEY);
    endSession();
    showStart("Deleting your account didn't start, so nothing was deleted. Please try again.");
    return false;
  }

  request.locked = true;
  saveRequest(request);
  endSession();

  if (state === 'completed') {
    show(
      'Account Deleted',
      'Your account has been permanently deleted. If you sign in again, you start with a new, empty account. If you used Sign in with Apple, you can also remove Gomee in your Apple account settings.',
      ['done'],
    );
    return false;
  }
  if (state === 'needs_attention') {
    show(
      'Taking Longer',
      "Your account is locked, but it isn't deleted yet. We need to handle your request by hand, and finish it within 7 days. If you have questions, please contact support@gomee.app.",
      ['check', 'another'],
    );
    return true;
  }
  showLocked("You can close this page. Open it again on this device to see when it's done.");
  return true;
};

/** The user can leave it for another account while an answer is on its way */
const isCurrent = ({ receipt }: DeletionRequest) => readRequest()?.receipt === receipt;

const check = async () => {
  window.clearTimeout(timer);
  const request = readRequest();
  if (!request || isChecking) return;
  isChecking = true;

  let isOpen = true;
  try {
    // Before asking: the request may still arrive while this answer is on its way
    const isSettled = Math.abs(Date.now() - request.sentAt) >= START_SETTLED_MS;
    const { data } = await callDeletion({ action: 'status', receipt: request.receipt });
    const states = ['pending', 'running', 'needs_attention', 'completed', 'not_found'];
    if (!states.includes(data?.state)) throw new Error('No usable answer');
    failures = 0;
    if (isCurrent(request)) isOpen = showState(data.state, request, isSettled);
  } catch {
    failures++;
    if (isCurrent(request)) showUnconfirmed(request);
  } finally {
    isChecking = false;
  }

  if (!isOpen || document.hidden) return;
  timer = window.setTimeout(() => void check(), delay);
  delay = Math.min(delay * 1.5, MAX_DELAY_MS);
};

const followRequest = () => {
  const request = readRequest();
  if (!request) return showStart();
  delay = FIRST_DELAY_MS;
  failures = 0;

  if (request.locked && !request.tracked) {
    endSession();
    show('Deleting Your Account', `${LOCKED_TEXT} This device can't show the progress.`, ['done']);
    return;
  }
  if (request.locked) {
    showLocked("You can close this page. Open it again on this device to see when it's done.");
  } else {
    showChecking();
  }
  void check();
};

// ---------------------------------------------------------------------------------------------

const start = async () => {
  const params = new URLSearchParams(window.location.search);
  const code = params.get('code');
  const failure = params.get('error');
  // Leaves no code or error behind for a reload or the history
  if (code || failure) window.history.replaceState(null, '', window.location.pathname);

  const confirmation = element<HTMLInputElement>('confirmation');
  const isConfirmed = () => confirmation.value.trim().toUpperCase() === 'DELETE';
  confirmation.addEventListener('input', () => {
    element<HTMLButtonElement>('delete').disabled = !isConfirmed();
  });
  element('confirm').addEventListener('submit', (event) => {
    event.preventDefault();
    if (isConfirmed()) void startDeletion();
  });
  element('remove-empty').addEventListener('click', () => void startDeletion());
  element('sign-in').addEventListener('click', () => {
    signIn().catch(() => showStart(SIGN_IN_FAILED));
  });
  element('check').addEventListener('click', () => void check());
  element('cancel').addEventListener('click', () => {
    endSession();
    showStart();
  });
  const forgetRequest = () => {
    localStorage.removeItem(REQUEST_KEY);
    showStart();
  };
  element('done').addEventListener('click', forgetRequest);
  element('delete-another').addEventListener('click', forgetRequest);
  document.addEventListener('visibilitychange', () => {
    window.clearTimeout(timer);
    delay = FIRST_DELAY_MS;
    if (!document.hidden && !isStarting && readRequest()?.tracked) void check();
  });
  window.addEventListener('pagehide', () => {
    if (!isStarting) endSession();
  });
  // The browser can bring this page back as it was, for example with the back button
  window.addEventListener('pageshow', ({ persisted }) => {
    if (persisted) window.location.reload();
  });

  // An earlier request comes first: its account may already be locked
  if (readRequest()) return followRequest();

  if (code) {
    show('Signing in', 'Please wait.', []);
    const problem = await finishSignIn(code);
    return problem ? showStart(problem) : showSignedIn();
  }
  if (failure) {
    takeSignIn();
    return showStart(
      params.get('error_code') === 'user_banned' ? LOCKED_SIGN_IN : SIGN_IN_FAILED,
    );
  }
  showStart();
};

// Without them, the page only offers the email request
if (SUPABASE_URL && SUPABASE_KEY) void start();
