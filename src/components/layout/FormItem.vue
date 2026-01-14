<template>
  <div class="form-item column">
    <div class="row no-wrap justify-between items-end gap-sm">
      <div class="text-grey-8 col">
        <div :class="labelClass">{{ props.label }}</div>
        <div v-if="props.hint" class="text-caption" :class="hintClass">{{ hint }}</div>
      </div>
      <div>
        <slot name="right" />
      </div>
    </div>
    <q-card :bordered="!noBorder" flat class="column gap-sm" :class="[cardClass, { 'q-pa-sm': padding }]">
      <slot />
    </q-card>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ label?: string, hint?: string, padding?: boolean, noBorder?: boolean, labelClass?: string, hintClass?: string, cardClass?: string }>()
</script>

<style scoped lang="scss">
.q-card {
  transition: all 0.2s;
}

.form-item .q-card:focus-within {
  border-color: grey;
}
</style>
