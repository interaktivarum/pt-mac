<template>
  <div class="column gap-md">
    <div class="row justify-between">
      <div class="column gap-none">
        <div class="items-center row gap-xs text-grey-8">
          <q-icon name="menu_book" />
          <span>Redigera spel</span>
        </div>
        <h2>{{ editStore.game?.name }}</h2>
      </div>
    </div>

    <!-- Form -->
    <div v-if="game && tale" class="column gap-md">

      <FormItem label="Namn">
        <q-input v-model="game.name" filled bg-color="transparent" />
      </FormItem>

      <FormItem label="Bild">
        <q-file v-model="file" filled bg-color="transparent" accept=".jpg, .webp, .png, image/*"
          @update:model-value="imagePicked" />
      </FormItem>

      <FormItem label="Lockande text" hint="Kortfattad text för att locka till att spela spelet.">
        <q-input v-model="game.text_overview" type="textarea" filled bg-color="transparent" />
      </FormItem>

      <FormItem label="Text, lobby" hint="Visas för användare som valt att spela spelet.">
        <q-input v-model="tale.text_lobby" type="textarea" filled bg-color="transparent" />
      </FormItem>

    </div>

    <q-separator />

    <!-- Rooms -->
    <div>
      <FormItem label="Rum" hint="Dra och släpp för att sortera rummen i önskad ordning.">
        <template #right>
          <q-btn icon="add" @click="addRoom" class="bg-p q-mb-xs" flat>Nytt rum</q-btn>
        </template>
        <ol id="sortable">
          <li v-for="r in tale.rooms" :key="r.id">
            <q-chip class="cursor-pointer q-ml-none" square>{{ r.name }}</q-chip>
          </li>
        </ol>
      </FormItem>
    </div>


  </div>
</template>

<script setup lang="ts">
import { TaleStatics, type Tale } from 'src/ts/classes/Tale';
import { useSortable } from '@vueuse/integrations/useSortable'
import { useEditStore } from 'src/stores/editStore';
import FormItem from '../layout/FormItem.vue';
import { computed, ref } from 'vue';

const editStore = useEditStore()

const game = computed(() => {
  return editStore.game
})
const tale = defineModel<Tale>({ required: true })

// const list = ref([{ id: 1, name: 'a' }, { id: 2, name: 'b' }, { id: 3, name: 'c' }])
useSortable('#sortable', tale.value.rooms, { 'animation': 250 })
// option('animation', 250)

function addRoom() {
  // tale.value?.addRoom()
  TaleStatics.addRoom(tale.value)
}

const file = ref(undefined as File | undefined)

function imagePicked() {
  if (file.value) {
    const url = URL.createObjectURL(file.value)
    console.log(url)
    if (!game.value) { return }
    game.value.setMedia(file.value)
    // sessionStorage.setItem('img', article.value.image);
  }
}

// function toggleRemove() {
//   tale.value.deleteOnSave = !tale.value.deleteOnSave
// }

</script>
