<template>
  <div>
    <EventColumns>
      <template #left>
        <q-icon
          name="hourglass_top"
          size="sm"
        />
      </template>

      {{ event.player }} startade spelet. Nu är ni igång!
    </EventColumns>
  </div>
</template>

<script setup lang="ts">
import type { SessionStoryEvent } from 'src/ts/classes_pb/SessionStoryEvent'
import { computed } from 'vue'
import EventColumns from '../EventColumns.vue'

const props = defineProps<{ event: SessionStoryEvent }>()

const event = computed(() => { return props.event })

</script>
