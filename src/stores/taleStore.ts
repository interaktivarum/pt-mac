import { defineStore } from 'pinia'
import backend from 'src/ts/backend/backendApp'
import type { ID } from 'src/ts/backend/backendGeneral'
import { TaleOverview } from 'src/ts/classes_pb/TaleOverview'

export const useTaleStore = defineStore('tale', {
  state: () => ({
    talesOverview: undefined as TaleOverview[] | undefined
  }),
  getters: {
    getTaleOverview: (state) => {
      return (id: ID) => { return state.talesOverview?.find(t => t.record.id === id) }
    }
  },
  actions: {
    async initStore() {
      await this.loadTalesOverview()
    },
    async loadTalesOverview() {
      const res = await backend.getTalesOverview()
      this.talesOverview = res?.map((overview) => new TaleOverview(overview))
    }

  }
})
