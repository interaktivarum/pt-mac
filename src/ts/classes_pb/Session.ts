import type { RecordModel } from 'pocketbase'
// import backend from '../backend/backendApp'
import type { ID, Expand } from '../backend/backendGeneral'
import { Tale, type TaleRecord } from './Tale'
import type { SessionState } from './SessionState'
import type { SessionStory } from './SessionStory'

// Fields
export type SessionFields = {
  tale: ID,
  slug: string
  state?: SessionState
  story?: SessionStory
}

// Database record
export type SessionRecord = RecordModel & SessionFields & Expand<{'tale': TaleRecord}>
// export type SessionRecord = RecordModel & SessionFields

// Class
export class Session {
  record: SessionRecord
  tale: Tale | undefined = undefined

  constructor (record: SessionRecord) {
    this.record = record
    this.unexpand()
  }

  private unexpand () {
    if (!this.record.expand) { return }
    this.tale = new Tale(this.record.expand.tale)
    delete this.record.expand
  }

  // stateFromTale () {
  // }
}
