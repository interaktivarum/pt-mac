<template>
  <div class="row event q-pa-sm q-mb-sm">
    <div
      class="q-mr-md"
      style="clear:none"
    >
      <slot name="left" />
    </div>
    <div
      class="col q-pt-xs"
      style="clear:none"
    >
      <slot />
    </div>
    <div
      class=""
      style="clear:none"
    >
      <slot name="right" />
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.event {
  /* border: 1px solid transparent;
  border-bottom: 1px solid transparent; */
}

.event:not(.no-hover):hover {
  backdrop-filter: brightness(0.95);
  /* border-top: 1px solid rgba(0, 0, 0, 0.2);
  border-bottom: 1px solid rgba(0, 0, 0, 0.2); */
}
</style>
