import type { RecordModel } from 'pocketbase'
import type { ID } from '../backend/backendGeneral'

// Fields
export type SessionPlayerFields = {
  session: ID;
  name: string;
}

// Database record
export type SessionPlayerRecord = RecordModel & SessionPlayerFields

// Class
export class SessionPlayer {
  record: SessionPlayerRecord

  constructor (record: SessionPlayerRecord) {
    this.record = record
  }
}
