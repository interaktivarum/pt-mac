import { isEqual, cloneDeep } from 'lodash'
import { defineStore } from 'pinia'
import type { Challenge } from 'src/ts/classes/Challenge'
import { Game, GameParse } from 'src/ts/classes/Game'
import type { Room } from 'src/ts/classes/Room'
import type { Tale } from 'src/ts/classes/Tale'

export const useEditStore = defineStore('edit', {
  state: () => ({
    game: undefined as Game | undefined,
    gameUnchanged: undefined as Game | undefined,
    selected: undefined as { type: 'none', obj: undefined } | { type: 'game', obj: Game } | { type: 'tale', obj: Tale } | { type: 'room', obj: Room } | { type: 'challenge', obj: Challenge } | undefined,
    saving: false
  }),
  getters: {
    tale: (state) => {
      return state.game?.script.tale
    },
    isDirty: (state) => {
      return !isEqual(state.game, state.gameUnchanged)
    },
    warnings: (state) => {
      const list: string[] = []
      if (!state.game?.name.length) {
        list.push("Spelet har inget namn.")
      }
      if (state.game?.script?.tale?.rooms.filter(r => r.state.open).length === 0) {
        list.push("Inget rum är öppet från start.")
      }
      return list
    }
  },
  actions: {
    async initStore() {
      this.game = undefined
      this.gameUnchanged = undefined
      this.selected = undefined
      this.saving = false
    },
    async loadGame(id: string) {

      const q = await GameParse.queryById(id)
      const gameParse = await q.first()

      if (!gameParse) {
        this.initStore()
        return
      }

      // Set store states
      // this.game = new Game(gameParse)
      this.game = new Game(gameParse)
      this.gameUnchanged = cloneDeep(this.game)
      // this.selected = this.game.script?.tale
      this.selected = { type: 'game', obj: this.game }

      // Subscribe
      const sub = await q.subscribe()
      console.log("Tale subscription", sub)

      sub.on('update', async (gp) => {
        console.log("Update Game Parse", gp)
        // this.game = new Game(gp as GameParse)
        this.game = new Game(gp as GameParse)
        this.gameUnchanged = cloneDeep(this.game)

        const selectedPrev = this.selected
        this.selected = { type: 'game', obj: this.game }
        // Set selected to same object as before saving
        if (!(this.selected?.type === 'game')) {
          this.game.script?.tale?.rooms.forEach(r => {
            if (this.selected?.type === 'room') {
              if (r.id === (selectedPrev?.obj as Room).id) {
                this.selected = { type: 'room', obj: r }
              }
            }
            else if (this.selected?.type === 'challenge') {
              r.challenges.forEach(c => {
                if (c.id === (selectedPrev?.obj as Challenge).id) {
                  this.selected = { type: 'challenge', obj: c }
                }
              });
            }
          })
        }
        // if (!(selectedPrev instanceof Game)) {
        //   this.game.script?.tale?.rooms.forEach(r => {
        //     if (selectedPrev instanceof Room) {
        //       if (r.id === selectedPrev?.id) {
        //         this.selected = r
        //       }
        //     }
        //     else if (selectedPrev instanceof Challenge) {
        //       r.challenges.forEach(c => {
        //         if (c.id === selectedPrev?.id) {
        //           this.selected = c
        //         }
        //       });
        //     }
        //   })
        // }

        this.saving = false
      });

      sub.on('delete', async () => {
        this.initStore()
      });

    },
    select(pair: typeof this.selected) {
      this.selected = pair
    },
    async saveGame() {
      if (!this.game) { return }
      // if (this.tale) {
      //   this.game.name = this.tale?.name
      // }
      this.saving = true
      // const tale = await this.game.save()
      await this.game.save()
      // console.log("Saved game", this.game)
    }

  }
})
