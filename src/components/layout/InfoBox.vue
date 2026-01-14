<template>
  <q-card class="items-center justify-between row q-pa-xs gap-sm text-body2 bg-transparent" unelevated flat square>
    <q-icon v-if="props.icon" :name="props.icon" size="sm" />
    <div class="col">
      <slot />
    </div>
    <slot name="actions" />
  </q-card>
</template>

<script setup lang="ts">
const props = defineProps<{ icon?: string }>()
</script>
