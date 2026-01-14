import Parse from 'parse'
import { ParseObjectExtended } from 'src/composables/useBackend'
import { type Tale, TaleStatics } from './Tale'

export type ScriptAttributes = {
  version: string,
  tale: Tale
  // parse?: ScriptParse
}

export class Script implements ScriptAttributes {
  version: string
  tale: Tale
  parse: ScriptParse

  constructor(parse?: ScriptParse) {
    // Attributes (non-Parse objects)
    if (parse) {
      this.version = parse.attributes.version
      this.tale = parse.attributes.tale
      this.parse = parse
    }
    else {
      this.version = '0.1'
      this.tale = TaleStatics.createTale()
      this.parse = new ScriptParse({ version: this.version, tale: this.tale })
    }
  }

}

export type ScriptParseAttributes = ScriptAttributes & {
}

export class ScriptParse extends ParseObjectExtended<ScriptParseAttributes> {

  constructor(attr: ScriptParseAttributes) {
    super('Script', attr);
  }

  static async queryById(id: string) {
    return new Parse.Query<ScriptParse>('Script').
      equalTo('objectId', id)
  }

}

console.log("Register Script subclass")
Parse.Object.registerSubclass('Script', ScriptParse);

