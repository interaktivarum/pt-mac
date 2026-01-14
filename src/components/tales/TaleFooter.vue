<template>
  <div>
    {{ sessionStore.session?.tale?.record.name }}
    <template
      v-for="room in sessionStore.session?.tale?.rooms"
      :key="room.record.id"
    >
      <div>{{ room.record.name }}</div>
    </template>
  </div>
</template>

<script setup lang="ts">
// import { useRouter } from 'vue-router'
import { useSessionStore } from 'src/stores/sessionStore'

// const router = useRouter()
const sessionStore = useSessionStore()

</script>
