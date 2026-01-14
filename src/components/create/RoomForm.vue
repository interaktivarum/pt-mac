<template>
  <div class="column gap-md">

    <div class="row justify-between items-start">
      <div class="column gap-none">
        <div class="items-center row gap-xs text-grey-8">
          <q-icon name="door_front" />
          <span>Redigera rum</span>
        </div>
        <h2>{{ room.name }}</h2>
      </div>

      <q-btn icon="delete" color="negative" @click="remove" unelevated />

    </div>

    <!-- Form -->
    <div class="column gap-md">

      <FormItem label="Namn">
        <q-input v-model="room.name" filled bg-color="transparent" />
      </FormItem>

      <FormItem label="Rummet vid spelets start" padding>
        <div class="column">
          <q-toggle v-model="room.state.visible" label="Synligt vid start" color="pBg" />
          <q-toggle v-model="room.state.open" label="Öppet vid start" color="pBg" :disable="!room.state.visible" />
        </div>
      </FormItem>

      <FormItem label="Text">
        <q-editor class="q-default" v-model="room.text" paragraph-tag="p" placeholder="Hej" :toolbar="[
          ['bold', 'italic', 'underline',
            // {
            //   // label: 'Storlek',
            //   icon: $q.iconSet.editor.fontSize,
            //   fixedLabel: true,
            //   fixedIcon: true,
            //   list: 'no-icons',
            //   options: [
            //     'size-3',
            //     'size-4',
            //     'size-5',
            //     'size-6',
            //     'size-7',
            //   ]
            // },
            {
              // label: 'Typsnitt',
              icon: $q.iconSet.editor.font,
              fixedIcon: true,
              list: 'no-icons',
              options: [
                'default_font',
                'arial',
                'arial_black',
                'comic_sans',
                'courier_new',
                'impact',
                'lucida_grande',
                'times_new_roman',
                'verdana',
                'rouge_script',
                'indie_flower'
              ]
            },
            'removeFormat'
          ],
          ['link'],
          ['unordered', 'ordered'],
          ['hr']
        ]" :fonts="{
          arial: 'Arial',
          arial_black: 'Arial Black',
          comic_sans: 'Comic Sans MS',
          courier_new: 'Courier New',
          impact: 'Impact',
          lucida_grande: 'Lucida Grande',
          times_new_roman: 'Times New Roman',
          verdana: 'Verdana',
          rouge_script: 'Rouge Script',
          indie_flower: 'Indie Flower'
        }" min-height="5rem" />
      </FormItem>

      <!-- {{ room.text }}
      <div v-html="room.text" /> -->
    </div>

  </div>
</template>

<script setup lang="ts">
import type { Room } from 'src/ts/classes/Room';
import { watch } from 'vue';
import FormItem from '../layout/FormItem.vue';
import { useEditStore } from 'src/stores/editStore';
const editStore = useEditStore()

const room = defineModel<Room>({ required: true })

function remove() {
  const confirm = window.confirm(
    'Är du säker på att du vill ta bort rummet?'
  )
  if (!confirm) { return false }

  if (!editStore.tale) { return false }
  editStore.tale.rooms = editStore.tale?.rooms.filter(r => r !== room.value)
  editStore.selected = { type: 'tale', obj: editStore.tale }
}

watch(
  () => room.value.state.visible,
  (value) => {
    if (!value) {
      room.value.state.open = false
    }
  }
)

</script>
