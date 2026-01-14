<template>
  <q-card
    class="cursor-pointer"
    @click="goToTale()"
  >
    <img :src="tale.image">

    <q-card-section>
      <div class="text-h6">
        {{ tale.record.name }}
      </div>
      <div class="text-subtitle2">
        av {{ tale.user?.record.firstName + ' ' +
          tale.user?.record.lastName }}
      </div>
    </q-card-section>

    <q-card-section class="q-pt-none">
      {{ tale.record.text_lobby }}
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import type { TaleOverview } from 'src/ts/classes_pb/TaleOverview'
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const props = defineProps<{ tale: TaleOverview }>()

const tale = computed(() => { return props.tale })

function goToTale () {
  router.push({ name: 'TaleLobby', params: { id: tale.value.record.id } })
}

</script>
