<template>
  <div>
    <EventColumns>
      <template #left>
        <q-icon
          name="face"
          size="sm"
        />
      </template>
      {{ event.player }} gick med i spelet.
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
