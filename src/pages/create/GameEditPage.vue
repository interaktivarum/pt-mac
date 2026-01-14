<template>
  <q-page class="q-pt-xl q-pb-xl bg-grey-1">
    <ContentColumn>
      <!-- {{ selected }} -->
      <div v-if="selected">
        <div v-if="selected.type === 'game'">
          <GameForm :model-value="selected.obj" />
        </div>
        <div v-if="selected.type === 'tale'">
          <TaleForm :model-value="selected.obj" />
        </div>
        <div v-else-if="selected.type === 'room'">
          <RoomForm :model-value="selected.obj" />
        </div>
        <div v-else-if="selected.type === 'challenge'">
          <ChallengeForm :model-value="selected.obj" />
        </div>
      </div>
    </ContentColumn>
  </q-page>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ContentColumn from 'src/components/layout/ContentColumn.vue'
import TaleForm from 'src/components/create/TaleForm.vue'
import RoomForm from 'src/components/create/RoomForm.vue'
import ChallengeForm from 'src/components/create/ChallengeForm.vue'
import { useEditStore } from 'src/stores/editStore'
import GameForm from 'src/components/create/GameForm.vue'

const editStore = useEditStore()

const selected = computed(() => {
  return editStore.selected
})

</script>

<style scoped lang="scss"></style>
