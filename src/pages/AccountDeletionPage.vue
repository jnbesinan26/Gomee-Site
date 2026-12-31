<template>
  <q-page class="flex flex-center column q-pa-lg">
    <base-container>
      <q-card class="q-py-xl q-px-md text-center">
        <q-card-section>
          <h2 class="text-info q-mb-md">Delete Your Account</h2>
          <!-- A real page outside this app, so that it also works without JavaScript -->
          <q-btn
            href="/account-deletion/"
            label="Delete my Gomee account"
            color="primary"
            text-color="grey-10"
            size="lg"
            no-caps
            unelevated
          />
          <p class="q-mt-md q-mb-none">
            You can also email us at
            <a href="mailto:support@gomee.app" class="text-info">support@gomee.app</a> from the
            email address of your account. We finish your request within 7 days.
          </p>
          <p class="q-mt-md q-mb-none">
            If you sign in to Gomee with Apple, delete your account in the app: Menu, Settings, Delete
            Account. If you can't, contact us at the address above.
          </p>
        </q-card-section>
      </q-card>
    </base-container>
  </q-page>
</template>

<script setup lang="ts">
import { BaseContainer } from '@/components';
</script>
