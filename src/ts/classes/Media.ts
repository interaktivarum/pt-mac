import Parse from 'parse'
import { ParseObjectExtended } from 'src/composables/useBackend'

export type MediaAttributes = {
  name: string,
  file: Parse.File
}

export class Media implements MediaAttributes {
  name: string
  file: Parse.File
  parse: MediaParse

  constructor(parseOrFile?: MediaParse | File) {
    // Attributes (non-Parse objects)
    if (parseOrFile instanceof MediaParse) {
      this.name = parseOrFile.attributes.name
      this.file = parseOrFile.attributes.file
      this.parse = parseOrFile
    }
    else {
      this.name = 'Min nya fil'
      this.file = new Parse.File(this.name, parseOrFile as File)
      this.parse = new MediaParse({ name: this.name, file: this.file })
    }
  }

  async save() {

    // Save parse children

    // Save self
    this.parse.set('name', this.name)
    // this.parse.set('file', this.file)
    await this.parse.save()
  }

}

export type MediaParseAttributes = MediaAttributes & {
}

export class MediaParse extends ParseObjectExtended<MediaParseAttributes> {

  constructor(attr: MediaParseAttributes) {
    super('Media', attr);
  }

  static async queryById(id: string) {
    return new Parse.Query<MediaParse>('Media').
      equalTo('objectId', id)
  }

}

console.log("Register Media subclass")
Parse.Object.registerSubclass('Media', MediaParse);

