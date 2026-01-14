<template>
  <q-page class="q-mt-xl q-mb-xl">
    <ContentColumn class="row q-gutter-md">
      <div class="col">
        <div class="row justify-between">
          <h1 class="q-mt-none">
            {{ tale?.record.name }}
          </h1>
          <div>
            Skapad av {{ tale?.user?.record.firstName + ' ' +
              tale?.user?.record.lastName }}
          </div>
        </div>
        <p>{{ tale?.record.text_lobby }}</p>
        <div v-if="!sessionStore.session">
          <q-input v-model="slug" />
          <q-input v-model="playerName" />
          <q-btn
            unelevated
            color="pBg"
            @click="getOrCreateSession"
          >
            Spela: {{ tale?.record.name }}
          </q-btn>
        </div>
        <div v-else>
          <p>Du spelar redan {{ sessionStore.session.tale?.record.name }} som {{ sessionStore.player?.record.name }}.</p>
          <q-btn
            unelevated
            color="pBg"
            @click="goToSession(sessionStore.session.record.id)"
          >
            Fortsätt spela
          </q-btn>
        </div>
        <!-- <pre>{{ tale }}</pre> -->
      </div>
      <div class="col">
        <img v-if="tale" :src="tale?.image">
      </div>
      <!-- <div>{{ sessionStore.session }}</div>
      <div>{{ sessionStore.player }}</div> -->
    </ContentColumn>
  </q-page>
</template>

<script setup lang="ts">
// import { useAppStore } from 'src/stores/appStore'
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTaleStore } from 'src/stores/taleStore'
import { useSessionStore } from 'src/stores/sessionStore'
import type { ID } from 'src/ts/backend/backendGeneral'
import backend from 'src/ts/backend/backendApp'
import ContentColumn from 'src/components/layout/ContentColumn.vue'
// import { SessionPlayer } from 'src/ts/classes/SessionPlayer'

const route = useRoute()
const router = useRouter()

// const appStore = useAppStore()
const taleStore = useTaleStore()
const sessionStore = useSessionStore()

const slug = ref('Test')
const playerName = ref('Testaren')

const tale = computed(() => {
  return taleStore.getTaleOverview(route.params.id as ID)
})

async function getOrCreateSession () {
  // Get or create session
  if (!tale.value) { return }
  let record = await backend.getSessionBySlug(slug.value)
  if (!record) {
    record = await backend.createSession(tale.value?.record.id, slug.value)
  }
  console.log(record)
  if (!record) { return }

  await sessionStore.createSessionPlayer(record, { session: record.id, name: playerName.value })

  goToSession(record.id)
}

async function goToSession (id: ID) {
// Re-route
  router.push({ name: 'TalePlay', params: { id } })
}

</script>

<style lang="scss" scoped>

</style>
