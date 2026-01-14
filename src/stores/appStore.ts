import { defineStore } from 'pinia'
import backend from 'src/ts/backend/backendApp'
import { AppData } from 'src/ts/classes_pb/AppData'

export const useAppStore = defineStore('app', {
  state: () => ({
    appData: undefined as AppData | undefined
  }),
  getters: {
  },
  actions: {
    async initStore() {
      await this.initAppData()
    },
    async initAppData() {
      const res = await backend.getAppData()
      this.appData = res ? new AppData(res) : undefined
    }
  }
})
