<template>
  <q-page class="q-mt-xl q-mb-xl">
    <ContentColumn>
      <div class="row">
        <template
          v-for="tale in taleStore.talesOverview"
          :key="tale.id"
        >
          <div class="col-12 col-sm-6 col-md-4 col-lg-2">
            <TaleThumb :tale="tale" />
          </div>
        </template>
      </div>
    </ContentColumn>
  </q-page>
</template>

<script setup lang="ts">
// import { ref } from 'vue'
// import { useAppStore } from 'src/stores/appStore'
import { useTaleStore } from 'src/stores/taleStore'
import TaleThumb from 'src/components/tales/TaleThumb.vue'
import ContentColumn from 'src/components/layout/ContentColumn.vue'

// const appStore = useAppStore()
const taleStore = useTaleStore()

</script>
