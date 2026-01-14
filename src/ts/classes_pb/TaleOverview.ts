import type { RecordModel } from 'pocketbase'
import type { ID, Expand } from '../backend/backendGeneral'
import { User, type UserRecord } from './User'

// Perform backend actions
import useBackend from 'src/composables/useBackend'
const pb = useBackend().pb.value

// Fields
export type TaleOverviewFields = {
  created_by: ID;
  name: string;
  text_lobby: string;
  image: string;
  n_finished: number;
  last_finish: number;
}

// Database record
export type TaleOverviewRecord = RecordModel & TaleOverviewFields & Expand<{'created_by': UserRecord}>

// Class
export class TaleOverview {
  record: TaleOverviewRecord
  user : User | undefined = undefined
  image = ''

  constructor (record: TaleOverviewRecord) {
    this.record = record
    this.image = pb.getFileUrl(this.record, this.record.image)
    this.unexpand()
  }

  unexpand () {
    if (!this.record.expand) { return }
    this.user = new User(this.record.expand.created_by)
    delete this.record.expand
  }
}
