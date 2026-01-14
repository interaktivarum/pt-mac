<template>

  <div class="column justify-between full-height">
    <div v-if="game">

      <q-list class="full-width">
        <q-item class="column">
          <q-item-label class="text-bold">Redigera: {{ editStore.gameUnchanged?.name }}</q-item-label>
          <q-item-label caption>Använd menyn nedan för att redigera spelet.</q-item-label>
        </q-item>

        <q-expansion-item class="ellipse full-width" default-opened icon="sym_r_info" label="Allmän info"
          :header-class="{ 'bg-p': selected?.obj === game }" :dark="selected?.obj === game" hide-expand-icon
          @click.stop="select({ type: 'game', obj: game })">
        </q-expansion-item>

        <q-expansion-item v-if="tale" class="ellipse full-width" default-opened icon="sym_r_menu_book"
          :label="game.name" :header-class="{ 'bg-p': selected?.obj === tale }" :dark="selected?.obj === tale"
          @click.stop="select({ type: 'tale', obj: tale })">

          <div v-auto-animate>
            <template v-for="r in tale.rooms" :key="r.id">
              <q-expansion-item group="rooms" :icon="r.state.open ? 'sym_r_door_open' : 'sym_r_door_front'"
                :label="r.name" :label-lines="1" :header-inset-level="0.25"
                :header-class="{ 'bg-p': selected?.obj === r }" :dark="selected?.obj === r"
                :default-opened="selected?.obj === r" @click.stop="select({ type: 'room', obj: r })">

                <div v-auto-animate>
                  <template v-for="c in r.challenges" :key="c.id">
                    <q-expansion-item group="challenges" icon="sym_r_extension" :label="c.name" :label-lines="1"
                      :header-inset-level="0.5" :header-class="{ 'bg-p': selected?.obj === c }"
                      :dark="selected?.obj === c" hide-expand-icon
                      @click.stop="select({ type: 'challenge', obj: c })" />
                  </template>
                </div>

                <q-expansion-item icon="add" label="Ny utmaning" :header-inset-level="0.5" header-class="bg-pi"
                  hide-expand-icon @click.stop="addChallenge(r)" />

              </q-expansion-item>
            </template>
          </div>
          <q-expansion-item icon="add" label="Nytt rum" :header-inset-level="0.25" header-class="bg-pi" hide-expand-icon
            @click.stop="addRoom" />
        </q-expansion-item>
      </q-list>
    </div>
    <div class="column">
      <q-expansion-item v-if="editStore.warnings.length" default-opened icon="sym_r_warning"
        label="Spelet har varningar" class="bg-warning" dense>
        <div class="q-pa-xs">
          <ol class="text-body2 q-ma-none">
            <li v-for="(w, i) in editStore.warnings" :key="i">
              {{ w }}
            </li>
          </ol>
        </div>
      </q-expansion-item>

      <q-btn @click="exit()" color="grey-4" text-color="black" unelevated square>
        Avsluta redigering
      </q-btn>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted } from 'vue'
import { TaleStatics, } from 'src/ts/classes/Tale'
import { RoomStatics, type Room } from 'src/ts/classes/Room'
import { useEditStore } from 'src/stores/editStore'
// import InfoBox from 'src/components/layout/InfoBox.vue'
import { useRouter } from 'vue-router'

const editStore = useEditStore()

const router = useRouter()

const game = computed(() => {
  return editStore.game
})

const tale = computed(() => {
  return game.value?.script?.tale
})

const selected = computed(() => {
  return editStore.selected
})

function addRoom() {
  // const room = tale.value?.addRoom()
  if (!tale.value) { return }
  const room = TaleStatics.addRoom(tale.value)
  if (room) {
    if (tale.value?.rooms.length === 1) {
      room.state.open = true
    }
    select({ type: 'room', obj: room })
  }
}

function addChallenge(room: Room) {
  const challenge = RoomStatics.addChallenge(room)
  if (challenge) {
    select({ type: 'challenge', obj: challenge })
  }
}

function select(pair: typeof editStore.selected) {
  editStore.selected = pair
}

onUnmounted(() => {
  editStore.initStore()
})

function exit() {
  router.push({ name: 'GameCreate' })
}

</script>

<style scoped lang="scss">
.ellipse * {
  overflow: hidden !important;
  text-overflow: ellipsis !important;
}
</style>
