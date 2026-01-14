import type { RecordModel } from 'pocketbase'
import type { ID, Expand } from '../backend/backendGeneral'

// Perform backend actions
import useBackend from 'src/composables/useBackend'
import { Challenge, type ChallengeRecord } from './Challenge'
import type { RoomState } from './RoomState'
const pb = useBackend().pb.value

// Fields
export type RoomFields = {
  tale: ID;
  name: string;
  image: string;
  text: string;
  // effects: {}
  state_init: RoomState
  order: number;
}

// Database record
export type RoomRecord = RecordModel & RoomFields & Expand<{ 'tales_challenges_via_room': ChallengeRecord[] }>

// Class
export class Room {
  record: RoomRecord
  image = ''
  challenges: Challenge[] = []

  constructor(record: RoomRecord) {
    this.record = record
    this.image = pb.getFileUrl(this.record, this.record.image)
    this.unexpand()
  }

  unexpand() {
    if (!this.record.expand) { return }
    this.challenges = this.record.expand.tales_challenges_via_room.map(challengeRecord => new Challenge(challengeRecord))
    delete this.record.expand
  }
}
