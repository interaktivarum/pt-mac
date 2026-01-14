<template>
  <!-- <div> -->
  <q-select v-model="roomSelected" :options="roomOptions" label="Välj ett rum" emit-value map-options filled
    bg-color="white" />
  <!-- <div v-if="roomSelected" class="text-caption text-primary">
    Rummet {{ roomSelected.name }} öppnas.
  </div> -->
  <!-- </div> -->
</template>

<script setup lang="ts">
import { useEditStore } from 'src/stores/editStore';
import type { EffectOpenRoom } from 'src/ts/classes/Effect';
import type { Room } from 'src/ts/classes/Room';
import { TaleStatics } from 'src/ts/classes/Tale';
import { computed, onMounted, ref, watch } from 'vue';

const effect = defineModel<EffectOpenRoom>({ required: true })

const editStore = useEditStore()

const roomSelected = ref(undefined as Room | undefined)

onMounted(() => {
  // roomSelected.value = editStore.tale?.getRoomById(effect.value.params.idRoom)
  if (!editStore.tale) { return }
  roomSelected.value = TaleStatics.getRoomById(editStore.tale, effect.value.params.idRoom)
})

const roomOptions = computed(() => {
  return editStore.tale?.rooms.map(r => {
    return { value: r, label: r.name }
  })
})

watch(roomSelected, (room) => {
  if (!room) { return }
  effect.value.params.idRoom = room.id
})

</script>
