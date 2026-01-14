import type { RecordModel } from 'pocketbase'
// import { ID, Expand } from '../backend/backendGeneral'

// Perform backend actions
// import useBackend from 'src/composables/useBackend'
// const pb = useBackend().pb.value

// Fields
export type AppDataFields = {
  title: string;
}

// Database record
export type AppDataRecord = RecordModel & AppDataFields

// Class
export class AppData {
  record: AppDataRecord
  // image = ''

  constructor (record: AppDataRecord) {
    this.record = record
    // this.image = pb.getFileUrl(this.record, this.record.image)
  }
}
