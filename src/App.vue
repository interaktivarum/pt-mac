<template>
  <router-view />
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAppStore } from './stores/appStore'
import { useTaleStore } from './stores/taleStore'
import { useSessionStore } from './stores/sessionStore'
import useBackend from './composables/useBackend'

console.log('ENV vars', process.env.POCKETBASE_URL)

onMounted(() => {
  const appStore = useAppStore()
  void appStore.initStore()

  const taleStore = useTaleStore()
  void taleStore.initStore()

  const sessionStore = useSessionStore()
  void sessionStore.initStore()

  useBackend()
})

</script>
