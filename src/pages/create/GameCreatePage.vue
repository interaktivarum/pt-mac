<template>
  <q-page class="">
    <ContentColumn>
      <div>
        <h2>Skapa nytt spel</h2>
        <q-btn @click="createGame" unelevated color="primary">Skapa ett nytt spel</q-btn>
        <h2>Redigera spel</h2>
        <template v-if="games.length">
          <q-card v-for="game in games" :key="game.parse.id" bordered>
            {{ game.name }}
            <q-btn @click="editGame(game)">Redigera</q-btn>
            <img v-if="game.media?.file._url" :src="game.media?.file._url" />
          </q-card>
        </template>
        <template v-else>
          Du har inte skapat några spel.
        </template>
      </div>
    </ContentColumn>
  </q-page>
</template>

<script setup lang="ts">
import { onMounted, ref, type Ref } from 'vue'
import { useRouter } from 'vue-router'
import ContentColumn from 'src/components/layout/ContentColumn.vue'
// import { Tale } from 'src/ts/classes/Tale'
import { Game, GameParse } from 'src/ts/classes/Game'

const router = useRouter()

const games: Ref<Game[]> = ref([])

onMounted(async () => {
  const gamesParse = await (await GameParse.queryAll()).find()
  gamesParse.forEach(gp => {
    games.value.push(new Game(gp))
  })
})

async function createGame() {
  const game = new Game()
  await game.save()
  editGame(game)
}

// async function createTale() {
//   const tale = new Tale()
//   await tale.save()
//   editTale(tale)
// }

function editGame(game: Game) {
  router.push({ name: 'GameEdit', params: { id: game.parse.id } })
}

// function editTale(tale: Tale) {
//   router.push({ name: 'TaleEdit', params: { id: tale.parse.id } })
// }

</script>
