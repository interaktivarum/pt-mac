import Parse from 'parse'
import { ParseObjectExtended } from 'src/composables/useBackend'
import { Script, type ScriptParse } from './Script'
import { Media, type MediaParse } from './Media'

export type GameAttributes = {
  published: boolean
  name: string
  media?: Media | MediaParse,
  text_overview: string
  script: Script | ScriptParse
}

export class Game implements GameAttributes {
  published: boolean
  name: string
  media?: Media
  text_overview: string
  script: Script
  parse: GameParse

  constructor(parse?: GameParse) {
    // Attributes (non-Parse objects)
    if (parse) {
      this.published = parse.attributes.published
      this.name = parse.attributes.name
      this.media = new Media(parse.attributes.media)
      this.text_overview = parse.attributes.text_overview
      this.script = new Script(parse.attributes.script)
      this.parse = parse
    }
    else {
      this.published = false
      this.name = 'Mitt nya spel'
      // this.media = new Media()
      this.text_overview = ''
      this.script = new Script()
      this.parse = new GameParse({ published: this.published, name: this.name, text_overview: this.text_overview, script: this.script.parse })
    }
  }

  setMedia(file: File) {
    this.media = new Media(file)
    this.parse.set('media', this.media.parse)
  }

  async save() {

    // Save parse children
    // await this.script?.save()

    // Save self
    this.parse.set('name', this.name)
    this.parse.set('published', this.published)
    // await this.parse.save(null, { cascadeSave: false })
    await this.parse.save()
  }

  async delete() {
    await this.script.parse.destroy()
    await this.parse.destroy()
  }
}

type GameParseAttributes = GameAttributes & {
  media?: MediaParse
  script: ScriptParse
}

export class GameParse extends ParseObjectExtended<GameParseAttributes> {

  constructor(attr: GameParseAttributes) {
    super('Game', attr);
  }

  static async queryAll() {
    return new Parse.Query<GameParse>('Game')
      .includeAll()
  }

  static async queryById(id: string) {
    return new Parse.Query<GameParse>('Game').
      equalTo('objectId', id)
      .includeAll()
  }

}

console.log("Register Game subclass")
Parse.Object.registerSubclass('Game', GameParse);

