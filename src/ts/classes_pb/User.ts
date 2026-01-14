import type { RecordModel } from 'pocketbase'
// import { ID, Expand } from '../backend/backendGeneral'

// Perform backend actions
import useBackend from 'src/composables/useBackend'
const pb = useBackend().pb.value

// Fields
export type UserFields = {
  email: string;
  firstName: string;
  lastName: string;
  image: string;
}

// Database record
export type UserRecord = RecordModel & UserFields

// Class
export class User {
  record: UserRecord
  image = ''

  constructor (record: UserRecord) {
    this.record = record
    this.image = pb.getFileUrl(this.record, this.record.image)
  }
}
