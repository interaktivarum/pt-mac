import type { RecordModel } from 'pocketbase'
import type { ID, Expand } from '../backend/backendGeneral'
import { User, type UserRecord } from './User'

// Perform backend actions
import useBackend from 'src/composables/useBackend'
import { Room, type RoomRecord } from './Room'
const pb = useBackend().pb.value

// Fields
export type TaleFields = {
  created_by: ID;
  name: string;
  text_lobby: string;
  text_intro: string;
  time: number;
  time_mode: 'no_time' | 'time_continue' | 'time_finish';
  image: string;
}

// Database record
export type TaleRecord = RecordModel & TaleFields & Expand<{'created_by': UserRecord, 'tales_rooms_via_tale': RoomRecord[]}>

// Class
export class Tale {
  record: TaleRecord
  user : User | undefined = undefined
  image = ''
  rooms : Room[] = []

  constructor (record: TaleRecord) {
    this.record = record
    this.image = pb.getFileUrl(this.record, this.record.image)
    this.unexpand()
  }

  unexpand () {
    if (!this.record.expand) { return }
    this.user = new User(this.record.expand.created_by)
    this.rooms = this.record.expand.tales_rooms_via_tale.map(roomRecord => new Room(roomRecord))
    delete this.record.expand
  }
}
