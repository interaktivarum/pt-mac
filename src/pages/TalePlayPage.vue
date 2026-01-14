<template>
  <q-page class="q-mt-xl q-mb-xl">
    <ContentColumn class="row q-gutter-md">
      <!-- Left column -->
      <div class="col-8">
        <h1>{{ session?.tale?.record.name }}</h1>
        <div
          v-if="sessionStore.session"
          class="row justify-between"
        >
          <div>Du spelar som {{ sessionStore.player?.record.name }}</div>
          <q-btn
            unelevated
            dense
            color="negative"
            @click="leaveSession"
          >
            Sluta spela
          </q-btn>
        </div>
        <p v-html="session?.tale?.record.text_intro" />
        <q-btn
          v-if="!sessionStore.sessionState?.state.started"
          @click="sessionStore.startSession"
        >
          Starta
        </q-btn>
        <q-btn
          v-else
          @click="sessionStore.initSession"
        >
          Återställ
        </q-btn>
        <!-- Session events -->
        <div>
          <template
            v-for="(event,i) in sessionStore.sessionStory?.events"
            :key="i"
          >
            <SessionStoryEvent :event="event" />
          </template>
        </div>
      </div>
      <!-- Right column -->
      <div class="col">
        <img v-if="session?.tale" :src="session?.tale?.image">
      </div>
    </ContentColumn>
    <!-- <pre> {{ sessionStore.player }} </pre> -->
    <!-- <pre>{{ sessionStore.sessionStory }}</pre> -->
    <pre>{{ sessionStore.sessionState }}</pre>
    <!-- <pre>{{ session }}</pre> -->
  </q-page>
</template>

<script setup lang="ts">
// import { ref } from 'vue'
// import { useAppStore } from 'src/stores/appStore'
import { onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSessionStore } from 'src/stores/sessionStore'
import type { ID } from 'src/ts/backend/backendGeneral'
import ContentColumn from 'src/components/layout/ContentColumn.vue'
import SessionStoryEvent from 'src/components/tales/SessionStoryEvent.vue'

const route = useRoute()
const router = useRouter()

// const appStore = useAppStore()
// const taleStore = useTaleStore()
const sessionStore = useSessionStore()

// const session : Ref<Session | undefined> = ref()

onMounted(async () => {
  await sessionStore.loadSession(route.params.id as ID)
  await sessionStore.joinSession()
})

const session = computed(() => { return sessionStore.session })

async function leaveSession () {
  const id = sessionStore.session?.tale?.record.id
  await sessionStore.leaveSession()
  router.push({ name: 'TaleLobby', params: { id } })
}

</script>

<style lang="scss" scoped>

</style>
