<template>
  <div class="column gap-xs">
    <FormItem card-class="bg-semi-transparent-dark" no-padding>

      <slot />

      <FormItem label="Effekt" hint="Vad ska hända?" label-class="text-body2" no-border card-class="bg-transparent"
        class="q-ma-sm">
        <template #right>
          <q-btn icon="add" @click="addEffect" class="bg-p q-mb-xs" flat>Ny effekt</q-btn>
        </template>
        <!-- <div class="column gap-xs"> -->
        <template v-for="(e, ie) in answer.effects" :key="ie">
          <div class="row gap-xs">
            <EffectForm :model-value="e" class="col" />
            <q-btn @click="removeEffect(e)" icon="sym_r_clear" flat color="grey"></q-btn>
          </div>
        </template>
        <!-- </div> -->
      </FormItem>
    </FormItem>
  </div>
</template>

<script setup lang="ts">
import type { Answer } from 'src/ts/classes/Answer';
import FormItem from '../layout/FormItem.vue';
import { type Effect, EffectStatics } from 'src/ts/classes/Effect';
import EffectForm from './EffectForm.vue';

const answer = defineModel<Answer>({ required: true })

function addEffect() {
  answer.value.effects.push(EffectStatics.create(''))
}

function removeEffect(effect: Effect) {
  const confirm = window.confirm(
    'Är du säker på att du vill ta bort effekten?'
  )
  if (!confirm) return false
  answer.value.effects = answer.value.effects.filter(e => e !== effect)
}

</script>
