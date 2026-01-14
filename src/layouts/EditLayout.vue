<template>
  <q-layout view="hHh Lpr fFf">
    <q-header class="bg-p" bordered>
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title>
          <router-link :to="{ name: 'Home' }">
            {{ appStore.appData?.record.title }}
          </router-link>
        </q-toolbar-title>

        <!-- <div>Interaktiva berättelser och äventyr</div> -->
        <div>
          <q-btn v-if="sessionStore.session" unelevated color="pFg" text-color="pBg" dense
            :to="{ name: 'TalePlay', params: { id: sessionStore.session.record.id } }">
            {{ sessionStore.session.tale?.record.name }}

            <q-badge rounded color="green" floating />
          </q-btn>
        </div>
        <InfoBox :class="{ 'bg-warning': editStore.isDirty }">
          <span v-if="editStore.isDirty">Du har osparade ändringar</span>
          <span v-else>Alla ändringar är sparade</span>
          <template #actions>
            <q-btn @click="editStore.saveGame" color="pi" unelevated :disabled="!editStore.isDirty"
              :loading="editStore.saving">Spara</q-btn>
          </template>
        </InfoBox>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered class="fixed">
      <TaleEditDrawer />
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>

  </q-layout>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'

import { useAppStore } from 'src/stores/appStore'
import { useSessionStore } from 'src/stores/sessionStore'
import { useEditStore } from 'src/stores/editStore'
import TaleEditDrawer from 'src/components/create/TaleEditDrawer.vue'
import { useRoute, useRouter, onBeforeRouteLeave } from 'vue-router'
import InfoBox from 'src/components/layout/InfoBox.vue'

const route = useRoute()
const router = useRouter()

const appStore = useAppStore()
const sessionStore = useSessionStore()
const editStore = useEditStore()

const leftDrawerOpen = ref(true)

const game = computed(() => editStore.game)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

// Load tale
onMounted(async () => {
  await editStore.loadGame(route.params.id as string)
  if (!game.value) {
    exit()
  }
})

watch(game, (value) => {
  if (!value) {
    exit()
  }
})

// Exit guard
onBeforeRouteLeave(() => {
  if (editStore.isDirty) {
    const answer = window.confirm(
      'Du har osparade ändringar. Vill du avsluta utan att spara?'
    )
    if (!answer) return false
  }
})

function exit() {
  router.push({ name: 'GameCreate' })
}

</script>
