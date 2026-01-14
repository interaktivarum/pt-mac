<template>
  <div class="column gap-md">
    <div class="row justify-between items-start">
      <div class="column gap-none">
        <div class="items-center row gap-xs text-grey-8">
          <q-icon name="lock" />
          <span>Redigera utmaning</span>
        </div>
        <h2>{{ challenge.name }}</h2>
      </div>

      <q-btn icon="delete" color="negative" @click="remove" unelevated />

    </div>
    <!-- Form -->
    <div class="column gap-md">
      <FormItem label="Namn" no-padding>
        <q-input v-model="challenge.name" filled bg-color="transparent" />
      </FormItem>

      <FormItem label="Typ av utmaning" no-padding>
        <q-select v-model="typeSelected" :options="typeOptions" emit-value map-options filled
          bg-color="transparent"></q-select>
      </FormItem>

      <FormItem label="Fråga" hint="Ange den fråga eller uppmaning som ska ställas till spelaren.">
        <q-input v-model="challenge.prompt" filled bg-color="transparent" />
      </FormItem>

      <div v-if="challenge.content.type === 'password'">
        <CTPasswordForm v-model="(challenge.content as ChallengeContentPassword)" />
      </div>
      <div v-else-if="challenge.content.type === 'quiz'">
        <CTQuizForm />
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import type { Challenge } from 'src/ts/classes/Challenge';
import { ref, watch } from 'vue';
import FormItem from '../layout/FormItem.vue';
import CTPasswordForm from './challengeTypes/CTPasswordForm.vue';
import CTQuizForm from './challengeTypes/CTQuizForm.vue';
import { ChallengeContentStatics, type ChallengeContentPassword, type ChallengeType } from 'src/ts/classes/ChallengeContent';
import { TaleStatics } from 'src/ts/classes/Tale';
import { useEditStore } from 'src/stores/editStore';

const editStore = useEditStore()

const challenge = defineModel<Challenge>({ required: true })

function remove() {
  const confirm = window.confirm(
    'Är du säker på att du vill ta bort utmaningen?'
  )
  if (!confirm) { return false }

  if (!editStore.tale) { return false }
  const room = TaleStatics.getRoomByChallenge(editStore.tale, challenge.value)
  if (!room) { return false }
  room.challenges = room?.challenges.filter(c => c !== challenge.value)
  editStore.selected = { type: 'room', obj: room }
}

const typeSelected = ref(challenge.value.content.type)
const typeOptions: { value: ChallengeType, label: string }[] =
  [
    { value: "password", label: "Lösenord" },
    { value: "quiz", label: "Quiz" },
    { value: "item", label: "Använd föremål" }
  ]

watch(typeSelected, (value) => {
  // challenge.value.setType(value)
  challenge.value.content = ChallengeContentStatics.create(value)
})

</script>
