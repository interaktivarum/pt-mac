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
        <div />
      </q-toolbar>
    </q-header>


    <q-page-container>
      <router-view />
    </q-page-container>

    <q-footer class="bg-p">
      <TaleFooter />
    </q-footer>
  </q-layout>
</template>

<script setup lang="ts">

import { useAppStore } from 'src/stores/appStore'
import TaleFooter from 'src/components/tales/TaleFooter.vue'

const appStore = useAppStore()

</script>
