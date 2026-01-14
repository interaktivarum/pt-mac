<template>
  <q-layout view="lHh Lpr lFf">
    <q-header class="bg-p">
      <q-toolbar>
        
        <q-toolbar-title>
          <router-link :to="{name: 'Home'}">
            {{ appStore.appData?.record.title }}
          </router-link>
        </q-toolbar-title>

        <!-- <div>Interaktiva berättelser och äventyr</div> -->
        <div>
          <q-btn
            v-if="sessionStore.session"
            unelevated
            color="pFg"
            text-color="pBg"
            dense
            :to="{ name: 'TalePlay', params: { id: sessionStore.session.record.id} }"
          >
            {{ sessionStore.session.tale?.record.name }}

            <q-badge
              rounded
              color="green"
              floating
            />
          </q-btn>
        </div>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">

import { useAppStore } from 'src/stores/appStore'
import { useSessionStore } from 'src/stores/sessionStore'

const appStore = useAppStore()
const sessionStore = useSessionStore()

</script>
