import { nextTick } from 'vue'
import { defineStore } from 'pinia'
import backend from 'src/ts/backend/backendApp'
import type { ID } from 'src/ts/backend/backendGeneral'
import { Session, type SessionRecord } from 'src/ts/classes_pb/Session'
import { SessionState } from 'src/ts/classes_pb/SessionState'
// import { Tale } from 'src/ts/classes/Tale'
import { SessionStory } from 'src/ts/classes_pb/SessionStory'
import { SessionStoryEvent } from 'src/ts/classes_pb/SessionStoryEvent'
import { SessionPlayer, type SessionPlayerFields } from 'src/ts/classes_pb/SessionPlayer'

const dirty = {
  state: false,
  story: false
}
type dirtyFields = 'state' | 'story'

export const useSessionStore = defineStore('session', {
  state: () => ({
    session: undefined as Session | undefined,
    player: undefined as SessionPlayer | undefined
  }),
  getters: {
    sessionState: (state) => { return state.session?.record.state },
    sessionStory: (state) => { return state.session?.record.story }
  },
  actions: {
    async initStore () {
      await this.loadFromStorage()
    },
    async loadFromStorage () {
      const id = localStorage.getItem('sessionPlayerID') as ID || undefined
      console.log('Load sessionPlayerID from storage', id)
      if (!id) { return }
      const res = await backend.getSessionPlayer(id)
      if (!res) {
        localStorage.removeItem('sessionPlayerID')
        return
      }
      this.player = new SessionPlayer(res)

      await this.loadSession(res.session)
    },
    async loadSession (id : ID) {
      const record = await backend.getSession(id)
      console.log(record)
      if (!record) { return }
      this.session = await new Session(record)
      // if (!this.sessionState?.state.initiated) {
      //   this.initState()
      // }
      if (!this.sessionState) {
        this.initSessionState()
      }
      if (!this.sessionStory) {
        this.initSessionStory()
      }
    },
    initSession () {
      this.initSessionState()
      this.initSessionStory()
    },
    initSessionState () {
      if (!this.session?.tale) { return }
      this.session.record.state = new SessionState(this.session.tale)
      this.setDirty('state')
    },
    initSessionStory () {
      if (!this.session) { return }
      this.session.record.story = new SessionStory()
      this.setDirty('story')
    },
    async createSessionPlayer (session: SessionRecord, player: SessionPlayerFields) {
      const id = localStorage.getItem('sessionPlayerID') || undefined
      // let playerRecord = id ? await backend.getSessionPlayer(id) : undefined
      // if (!playerRecord) {
      //   console.log('Creating player', player.name, id)
      //   playerRecord = await backend.createSessionPlayer(session.id, player, id)
      // }
      const res = await backend.createSessionPlayer(session.id, player, id)
      this.player = res ? new SessionPlayer(res) : undefined
      if (!res) { return }

      console.log('Store sessionPlayerID in storage', res.id)
      localStorage.setItem('sessionPlayerID', res.id)
    },
    joinSession () {
      if (!this.session || !this.sessionStory || !this.player) { return }
      SessionStory.addEvent(this.sessionStory, new SessionStoryEvent({ action: 'joinedSession', player: this.player.record.id, text: 'Hej hej' }))
      this.setDirty('story')
    },
    async leaveSession () {
      if (!this.player) { return }
      await backend.deleteSessionPlayer(this.player?.record.id)
      this.session = undefined
      this.player = undefined
      localStorage.removeItem('sessionPlayerID')
    },
    startSession () {
      // Update state
      if (!this.sessionState) { return }
      this.sessionState.state.started = Date.now()
      this.setDirty('state')

      // Update story
      if (!this.session || !this.sessionStory || !this.player) { return }
      SessionStory.addEvent(this.sessionStory, new SessionStoryEvent({ action: 'startedSession', player: this.player.record.id, text: '' }))
      this.setDirty('story')
    },
    setDirty (field: dirtyFields) {
      if (!Object.values(dirty).includes(true)) { // if NO fields are dirty prior to setting this field
        nextTick(() => {
          this.doUpdateSession()
        })
      }
      dirty[field] = true
    },
    doUpdateSession () {
      if (!this.session) { return undefined }
      console.log('Do update session', dirty)
      const data = {
        state: dirty.state ? this.sessionState : undefined,
        story: dirty.story ? this.sessionStory : undefined
      }
      backend.updateSession(this.session as Session, data)
      dirty.state = false
      dirty.story = false
    }

  }
})
