<template>

  <q-input v-model="effect.params.message" label="Ange meddelande" type="textarea" filled bg-color="white" />
  <!-- <div v-if="effect.params.message.length" class="text-caption text-primary">
    Meddelandet visas.
  </div> -->

</template>

<script setup lang="ts">
import type { EffectMessage } from 'src/ts/classes/Effect';

const effect = defineModel<EffectMessage>({ required: true })

</script>
