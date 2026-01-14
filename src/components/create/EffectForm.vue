<template>

  <div>
    <FormItem card-class="bg-semi-transparent-dark">
      <q-select v-model="typeSelected" :options="typeOptions" label="Välj effekt" emit-value map-options filled
        bg-color="white" />
      <div class="q-ma-sm">
        <template v-if="effect.content.type === 'next_challenge'">
          <EFNextChallenge />
        </template>
        <template v-if="effect.content.type === 'message'">
          <EFMessage :model-value="effect.content" />
        </template>
        <template v-if="effect.content.type === 'open_room'">
          <EFOpenRoom :model-value="effect.content" />
        </template>
      </div>
    </FormItem>
  </div>

</template>

<script setup lang="ts">
import { EffectStatics, type Effect, type EffectType } from 'src/ts/classes/Effect';
import { ref, watch } from 'vue';
import EFNextChallenge from './effects/EFNextChallenge.vue';
import EFOpenRoom from './effects/EFOpenRoom.vue';
import FormItem from '../layout/FormItem.vue';
import EFMessage from './effects/EFMessage.vue';

const effect = defineModel<Effect>({ required: true })

const typeSelected = ref(effect.value.content.type)

const typeOptions: { value: EffectType, label: string }[] =
  [
    { value: "next_challenge", label: "Nästa utmaning" },
    { value: "message", label: "Meddelande" },
    { value: "open_room", label: "Öppna rum" },
  ]

watch(typeSelected, (value) => {
  effect.value.content = EffectStatics.createContent(value)
})

</script>
