<template>
  <div>
    <EventJoinedSession
      v-if="event.action === 'joinedSession'"
      :event="event"
    />
    <EventStartedSession
      v-else-if="event.action === 'startedSession'"
      :event="event"
    />
    <pre v-else>{{ event }}</pre>
  </div>
</template>

<script setup lang="ts">
// import type { SessionStoryEvent } from 'src/ts/classes/SessionStoryEvent'
import { computed } from 'vue'
import EventJoinedSession from './events/EventJoinedSession.vue'
import EventStartedSession from './events/EventStartedSession.vue'
import type { SessionStoryEvent } from 'src/ts/classes_pb/SessionStoryEvent';

const props = defineProps<{ event: SessionStoryEvent }>()

const event = computed(() => { return props.event })

</script>
