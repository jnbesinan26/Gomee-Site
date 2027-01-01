<template>
  <q-page class="privacy-page" :class="$q.screen.lt.md ? 'q-pa-md' : 'q-pa-lg'">
    <base-container>
      <div class="text-center q-mb-xl">
        <h1 class="text-weight-bold text-primary q-mb-none">Privacy Policy</h1>
        <small class="text-grey-7">Last updated: January 1, 2027</small>
      </div>

      <legal-section title="Privacy Policy Summary">
        <div class="q-pa-md bg-grey-3 rounded-borders q-mb-md">
          <p class="text-italic">
            Gomee collects account information, messages, location data, and technical information
            to show nearby stores and provide messaging. Your data is encrypted in transit and is
            not sold to third parties. You can update your profile and delete your account at any
            time.
          </p>
        </div>
      </legal-section>

      <legal-section title="Introduction">
        <p>
          Gomee (developer: Gomee, "we," "our," or "us") is committed to protecting your privacy. This Privacy Policy
          explains how we collect, use, disclose, and safeguard your information when you use our
          Gomee mobile application ("App") and related services. The App connects consumers with
          local vendors through a map of nearby stores and in-app messaging.
        </p>
        <p>
          By using our App, you agree to the collection and use of information in accordance with
          this Privacy Policy.
        </p>
      </legal-section>

      <legal-section title="Information We Collect">
        <h4>Personal Information</h4>
        <p>We collect information you provide directly to us:</p>
        <ul>
          <li>
            <strong>Account Information (Google or Apple Sign-In):</strong> When you sign in with
            Google or Apple, we save your name and email address. With Apple, you can hide your
            email address, and we then receive a relay address. Google also provides your profile
            picture to our sign-in service, Supabase
          </li>
          <li>
            <strong>Without Signing In:</strong> You can browse the map and view stores. Messaging a
            store requires signing in
          </li>
          <li>
            <strong>Profile Information:</strong> The name and profile picture you set in the App
          </li>
          <li>
            <strong>Communication Data:</strong> Messages and photos sent through our in-app chat
            between users and vendors
          </li>
          <li>
            <strong>Business Information:</strong> For stores - name, category, description, map
            location, street address, contact number, opening hours, images (banner and logo), and
            an Items list (up to 20 items, each with a title and a photo)
          </li>
          <li>
            <strong>Requested Store Changes:</strong> When you ask to change your store's name,
            category, map location, street address, or contact number, we save the change you asked
            for, the details before it, and the decision with its reason, our notes, and the date of
            each step. Gomee's administrators review each request. The change becomes public only
            after they approve it
          </li>
          <li>
            <strong>Suspensions:</strong> If we suspend your account or store, we save the reason,
            the start and end, our notes, and which administrator decided
          </li>
          <li>
            <strong>Safety Information:</strong> Accounts you block, and stores you report with the
            reason you choose or describe
          </li>
        </ul>

        <p>
          Some information from features we have removed may still be stored, such as reservations,
          reviews, bookmarks, store promotions, store gallery images, custom map markers, and store
          verification documents (business permits and registrations, and government IDs). They are
          deleted with your account, or earlier if you ask us at support@gomee.app.
        </p>

        <h4>Location Information</h4>
        <ul>
          <li>
            <strong>Current Location:</strong> Real-time GPS coordinates, used to show your position
            on the map and to look up nearby stores through Supabase. We do not save your GPS
            position to your account
          </li>
          <li>
            <strong>Movement Detection:</strong> The App checks when you've moved far enough to
            refresh the nearby stores
          </li>
          <li>
            <strong>Store Location:</strong> If you set up a store, the location you choose for it
            is saved and is public. If you ask to change it later, the new location is saved, but it
            becomes public only after Gomee approves it
          </li>
        </ul>

        <h4>Technical Information</h4>
        <ul>
          <li>
            <strong>Platform Detection:</strong> Basic platform type (iOS, Android, or web) for
            compatibility purposes
          </li>
          <li>
            <strong>Device Identifier:</strong> A random ID generated by the App and saved with your
            account
          </li>
          <li>
            <strong>On Your Device:</strong> The App keeps your sign-in, profile, store, and blocks on
            your device, and removes them when you sign out. The random ID stays, and a code to
            follow an account deletion stays until you have seen its result
          </li>
          <li>
            <strong>Push Notification Tokens:</strong> On mobile, a device token used to send you
            notifications about new messages and about decisions on changes to your store details
          </li>
        </ul>
      </legal-section>

      <legal-section title="How We Use Your Information">
        <p>We use your information for the following purposes:</p>

        <h4>Core App Functionality</h4>
        <ul>
          <li>Show your position and nearby stores on the map using GPS and Mapbox</li>
          <li>Enable messaging with photos between users and vendors</li>
          <li>Maintain user accounts, profiles, and store listings</li>
          <li>Review requested changes to store details before they become public</li>
          <li>Show online status, typing, and seen indicators</li>
        </ul>

        <h4>Communication and Notifications</h4>
        <ul>
          <li>
            Send push notifications on mobile about new chat messages and about decisions on changes
            to your store details
          </li>
          <li>Enable real-time messaging and status updates</li>
        </ul>

        <h4>Service Improvement and Security</h4>
        <ul>
          <li>Maintain app security and prevent abuse</li>
          <li>Comply with legal obligations and enforce our Terms of Service</li>
        </ul>
      </legal-section>

      <legal-section title="Information Sharing and Disclosure">
        <p>We may share your information in the following circumstances:</p>

        <h4>With Other Users</h4>
        <ul>
          <li>
            Your messages are visible to the people you chat with. Your name and profile picture are
            shown to them, and your profile information may be publicly accessible, even where the
            App does not display it
          </li>
          <li>Your online status is visible to signed-in users only</li>
          <li>
            Store information (name, category, description, images, items, location, street address,
            hours, contact number) may be publicly accessible, even where the App does not currently
            display it
          </li>
          <li>Deleting a message hides it for everyone in the chat, but we keep the record</li>
        </ul>

        <h4>Service Providers</h4>
        <p>We share information with third-party service providers who help us operate our App:</p>
        <ul>
          <li>
            <strong>Google and Apple:</strong> Sign-in with your Google account, or with your Apple
            account on iPhone and iPad
          </li>
          <li>
            <strong>Supabase:</strong> User authentication, and primary database for user accounts,
            store listings, requested store changes, store map locations, nearby store lookups,
            messages, blocks, reports, user online/offline status, and real-time functionality
          </li>
          <li>
            <strong>Mapbox:</strong> Maps, and location search when setting a store's location.
            Mapbox receives map requests, which can reveal the area you are viewing
          </li>
          <li>
            <strong>Backblaze B2:</strong> File storage for profile pictures, store images, and chat
            photos. Files open through links, and anyone who has a link can open the file
          </li>
          <li>
            <strong>OneSignal:</strong> Push notifications on mobile. OneSignal receives your
            internal user ID, your device push token, basic information about your device and the App,
            and the sender's name and message text. For a
            decision on a change to your store details, it receives the store's internal ID, the
            request's internal ID, and whether the change was approved, not the details or the reason
          </li>
          <li>
            <strong>Google and Apple:</strong> Delivery of push notifications to your device. They
            receive your device push token and the content of the notification
          </li>
          <li>
            Like every internet service, these providers also receive your IP address when your
            device connects to them
          </li>
        </ul>

        <h4>Legal Requirements</h4>
        <p>
          We may disclose information to comply with legal obligations, enforce our Terms of
          Service, protect our rights, or during mergers and acquisitions. Specifically, we may
          share information:
        </p>
        <ul>
          <li>When required by law, regulation, or legal process</li>
          <li>To protect our rights, property, or safety, or that of our users</li>
          <li>In connection with a merger, acquisition, or sale of assets</li>
        </ul>

        <p>
          <strong>We do not sell your personal information to third parties.</strong>
        </p>
      </legal-section>

      <legal-section title="Location Data">
        <p>
          Our App requires location access to provide core functionality. We collect precise
          location data to:
        </p>
        <ul>
          <li>Show your current position on the map</li>
          <li>Find nearby stores and refresh them as you move</li>
          <li>
            Set your store's location, or ask to change it, if you choose to use your current
            location
          </li>
        </ul>
        <p>
          <strong
            >You can control location permissions in your device settings, but disabling location
            access may limit app functionality.</strong
          >
        </p>
      </legal-section>

      <legal-section title="Data Security and Storage">
        <p>We take these measures to protect your information:</p>
        <ul>
          <li>Data is encrypted in transit</li>
          <li>Sign-in is handled by Google or Apple, so we never receive your password</li>
        </ul>
        <p>
          However, no system is 100% secure. We cannot guarantee the absolute security of your
          information.
        </p>
      </legal-section>

      <legal-section title="Data Retention">
        <p>
          We keep your information while your account exists, because the App needs it to
          work.
        </p>
        <p>
          Your GPS position is used live and is not saved to your account, and we do not
          keep a history of it. A store's location is kept with its listing. If you ask to
          change it, the request keeps both the old and the new location. Deleted messages
          are hidden from the chat, but the record is kept until your account is deleted.
        </p>
        <p>
          If you delete only your store, we keep a small internal record that it was yours,
          with internal IDs and the time, so that its messages are deleted with your
          account. If that store was ever suspended, we also keep its name and the record of
          those suspensions. All of this is deleted with your account too. Until then,
          customers can still see the chat with that store, including the messages it sent.
        </p>
      </legal-section>

      <legal-section id="account-deletion" title="Deleting Your Account">
        <p>
          You can delete your account in Menu &gt; Settings &gt; Delete Account, or in
          Menu &gt; Delete Account while you use your store. You can also do it without
          the App at <a href="/account-deletion/">gomee.app/account-deletion</a>, or email
          support@gomee.app from the email address of your account. If you hid your
          email address with Apple, delete your account in the App, or contact us if you
          can't.
        </p>
        <p>
          Your account is locked right away and can't be restored. Most accounts are
          deleted within minutes. If we need to handle your request by hand, we finish it
          within 7 days. We do that, for example, when photos from an older version of the
          App have no record of their owner: we check those before we confirm the deletion.
        </p>
        <h4>What We Delete</h4>
        <ul>
          <li>Your profile and your sign-in, with your name, email address and picture</li>
          <li>Your stores, with their details, photos and items</li>
          <li>The messages and photos you sent, also as a store</li>
          <li>Your reviews and blocks</li>
          <li>
            Your store change requests, with the details before them, the reasons and
            our notes
          </li>
          <li>
            The records of any suspension of your account or stores, with the reasons and
            our notes
          </li>
          <li>Your verification files</li>
          <li>Your registration for push notifications at OneSignal</li>
        </ul>
        <h4>What Stays, and Why</h4>
        <ul>
          <li>
            The messages other people wrote, even if they mention you, because they
            belong to them. Their chats show you as "Deleted account"
          </li>
          <li>
            Emptied entries for those chats and the messages you sent, without their text
            or photos. They keep an internal ID and the time, so that the chats keep
            working, and stay until nobody in the chat has an account any more
          </li>
          <li>
            Reports you made about other stores, without who made them, so that we can
            still review those stores. They stay until the store is deleted
          </li>
          <li>
            A minimal record of each step of a store change or verification, as a record
            of our decisions: internal IDs, what happened and when. A verification step
            can also hold a note by our staff
          </li>
          <li>
            A record of the deletion. It has your internal account ID for 30 days, so
            that old sign-ins are refused, and no account ID after that
          </li>
          <li>
            Logs and push notification history at our service providers, and any backups we make. They
            can still hold some of your data, such as your email address, your IP address or the text
            of a message, for a limited time
          </li>
          <li>Emails you sent to support, until we delete them</li>
        </ul>
        <p>
          If a law requires us to keep certain information longer, we keep only that
          information, for as long as the law requires.
        </p>
        <p>
          If an older version of the App deactivated your account, it is not deleted yet.
          You can sign in to restore it for at least 30 days, or delete it right away.
          After that, we permanently delete it.
        </p>
      </legal-section>

      <legal-section title="Your Rights and Choices">
        <h4>Account Control</h4>
        <ul>
          <li>Update your name and profile picture in Menu &gt; Settings</li>
          <li>
            Update or delete your store in Menu &gt; My Store. Changes to its name, category,
            location, street address, or contact number need our approval first
          </li>
          <li>Switch between your personal account and your store in the Menu</li>
          <li>Edit or delete your own messages, and delete conversations</li>
          <li>
            Block accounts from a chat, and manage blocks and reports in Menu &gt; Privacy &amp;
            Safety
          </li>
          <li>Turn notifications on or off in your device settings</li>
          <li>
            Delete your account in Menu &gt; Settings &gt; Delete Account, or in Menu &gt; Delete
            Account while you use your store
          </li>
          <li>Manage any existing subscription through your device's app store</li>
        </ul>

        <h4>Location Settings</h4>
        <ul>
          <li>Enable or disable location access in device settings</li>
          <li>Choose between precise and approximate location sharing</li>
          <li>The App requires location access to find nearby stores</li>
        </ul>

        <h4>Data Rights (where applicable)</h4>
        <p>Depending on your location, you may have the right to:</p>
        <ul>
          <li>Access your personal information</li>
          <li>Correct inaccurate information</li>
          <li>Delete your personal information</li>
          <li>Restrict or object to processing</li>
          <li>Data portability</li>
        </ul>
      </legal-section>

      <legal-section title="Children's Privacy">
        <p>
          <strong>If you are under 13, please do not use the App.</strong> Our App does not collect
          age information during registration and does not have built-in age verification
          mechanisms. However, we do not knowingly collect personal information from children under
          13 years of age.
        </p>
        <p>
          If we become aware that we have inadvertently collected personal information from a child
          under 13, we will take immediate steps to delete such information from our servers.
          Parents and guardians should monitor their children's use of mobile applications and
          contact us at support@gomee.app if they have any concerns.
        </p>
      </legal-section>

      <legal-section title="International Data Transfers">
        <p>
          Your information may be transferred to and processed in countries other than your country
          of residence. These countries may have different data protection laws. We ensure
          appropriate safeguards are in place to protect your information in accordance with this
          Privacy Policy.
        </p>
      </legal-section>

      <legal-section title="Changes to This Privacy Policy">
        <p>
          We may update this Privacy Policy from time to time. We will notify you of any material
          changes by posting the new Privacy Policy in the App and updating the "Last updated" date.
          Your continued use of the App after such changes constitutes acceptance of the updated
          Privacy Policy.
        </p>
      </legal-section>

      <legal-section title="Contact Us">
        <p>
          If you have any questions, concerns, or requests regarding this Privacy Policy or our data
          practices, please contact us at:
        </p>
        <p><strong>Email:</strong> support@gomee.app</p>
        <p>
          We will respond to your inquiry within 30 days. We finish requests to delete an
          account within 7 days.
        </p>
      </legal-section>
    </base-container>
  </q-page>
</template>

<script setup lang="ts">
import { BaseContainer, LegalSection } from '@/components';
</script>
