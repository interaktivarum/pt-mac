import type { RecordModel } from 'pocketbase'
// import { ID, Expand } from '../backend/backendGeneral'

// Perform backend actions
import useBackend from 'src/composables/useBackend'
const pb = useBackend().pb.value

// Fields
export type TemplateFields = {
  name: string;
}

// Database record
// export type TemplateRecord = RecordModel & TemplateFields & Expand<{'id_column_name': OtherRecord}>
export type TemplateRecord = RecordModel & TemplateFields

// Class
export class Template {
  record: TemplateRecord
  image = ''

  constructor (record: TemplateRecord) {
    this.record = record
    this.image = pb.getFileUrl(this.record, this.record.image)
  }

  // async init () { }
}
