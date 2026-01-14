import type { RecordModel } from 'pocketbase'
import type { ID } from '../backend/backendGeneral'

// Perform backend actions
import useBackend from 'src/composables/useBackend'
const pb = useBackend().pb.value

// Fields
export type ChallengeFields = {
  room: ID;
  name: string;
  image: string;
  text: string;
  type: 'password' | 'quiz' | 'item'
  answers: string[]
  // effects: {}
  // state_init: {}
  order: number;
}

// Database record
export type ChallengeRecord = RecordModel & ChallengeFields

// Class
export class Challenge {
  record: ChallengeRecord
  image = ''

  constructor (record: ChallengeRecord) {
    this.record = record
    this.image = pb.getFileUrl(this.record, this.record.image)
  }
}
