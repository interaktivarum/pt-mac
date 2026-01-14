<template>

  <FormItem label="Möjliga lösenord" hint="Ange ett eller flera lösenord som ger olika effekt i spelet." no-border
    card-class="bg-transparent">
    <template #right>
      <q-btn icon="add" @click="addAnswer" flat class="bg-p q-mb-xs">Nytt lösenord</q-btn>
    </template>

    <template v-if="content.answers.length">
      <template v-for="(a, i) in content.answers" :key="i">
        <div class="row gap-xs">
          <AnswerForm :model-value="a" class="col">
            <!-- <FormItem no-border no-padding> -->
            <q-input v-model="a.value" label="Ange lösenord"
              hint="Använd kommatecken för att ange fler möjliga lösenord som ger samma effekt i spelet." filled
              bg-color="white">
              <template #append>
                <q-toggle v-model="a.caseSensitive" icon="sym_r_match_case" size="lg" />
              </template>
            </q-input>
            <!-- </FormItem> -->
            <div v-if="a.value.length" class="q-pl-sm text-body2 text-grey-8">
              Möjliga svar: <span class="text-primary">{{ AnswerStatics.exampleAnswers(a) }}</span>
            </div>
            <q-separator />
          </AnswerForm>
          <q-btn @click="removeAnswer(a)" icon="sym_r_clear" flat color="grey"></q-btn>
        </div>
      </template>
    </template>
    <div v-else class="text-italic">
      Inga lösenord har skapats
    </div>

  </FormItem>

</template>

<script setup lang="ts">
import FormItem from 'src/components/layout/FormItem.vue';
import { type Answer, AnswerStatics } from 'src/ts/classes/Answer';
import type { ChallengeContentPassword } from 'src/ts/classes/ChallengeContent';
import AnswerForm from '../AnswerForm.vue';
import { QInput } from 'quasar';
import { EffectStatics } from 'src/ts/classes/Effect';

const content = defineModel<ChallengeContentPassword>({ required: true })

function addAnswer() {
  const answer = AnswerStatics.create()
  if (!content.value.answers.length) {
    answer.effects.push(EffectStatics.create('next_challenge'))
  }
  content.value.answers.push(answer)
}

function removeAnswer(answer: Answer) {
  const confirm = window.confirm(
    'Är du säker på att du vill ta bort lösenordet?'
  )
  if (!confirm) return false
  content.value.answers = content.value.answers.filter(a => a !== answer)
}

</script>
