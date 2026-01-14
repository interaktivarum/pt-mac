<template>
  <div class="column gap-md">
    <div class="row justify-between items-start">
      <div class="column gap-none">
        <div class="items-center row gap-xs text-grey-8">
          <q-icon name="sym_r_info" />
          <span>Redigera allmän info</span>
        </div>
        <h2>{{ game.name }}</h2>
      </div>

      <q-btn icon="delete" color="negative" @click="remove" unelevated />

    </div>
    <div v-if="editStore.warnings.length">
      <q-card class="bg-warning" flat>
        <q-card-section>
          <span>Spelet har varningar:</span>
          <ol class="q-ma-none">
            <li v-for="(w, i) in editStore.warnings" :key="i">
              {{ w }}
            </li>
          </ol>
        </q-card-section>
      </q-card>
    </div>

    <!-- Form -->
    <div v-if="game" class="column gap-md">

      <FormItem label="Publicera spelet" hint="Publicera för att göra spelet synligt för andra." padding>
        <q-toggle v-model="game.published" label="Publicerat" color="pBg" />
      </FormItem>

      <!-- <FormItem label="Namn">
        <q-input v-model="game.name" filled bg-color="transparent" />
      </FormItem>

      <FormItem label="Lockande text" hint="Kortfattad text för att locka till att spela spelet.">
        <q-input v-model="game.text_overview" type="textarea" filled bg-color="transparent" />
      </FormItem> -->

    </div>

  </div>
</template>

<script setup lang="ts">
// import type { Tale } from 'src/ts/classes/Tale';
import { useEditStore } from 'src/stores/editStore';
import FormItem from '../layout/FormItem.vue';
import type { Game } from 'src/ts/classes/Game';
// import { computed } from 'vue';

const editStore = useEditStore()

// const tale = defineModel<Tale>({ required: true })
const game = defineModel<Game>({ required: true })

// const game = computed(() => {
//   return editStore.tale
// })

function remove() {
  const confirm = window.confirm(
    'Är du säker på att du vill ta bort spelet?'
  )
  if (!confirm) { return false }

  editStore.game?.delete()

}
</script>
