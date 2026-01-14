export type EffectType = '' | 'next_challenge' | 'message' | 'open_room'
export type EffectContent = EffectEmpty | EffectNextChallenge | EffectMessage | EffectOpenRoom

export type EffectT<T = EffectContent> = {
  content: T
}

export type Effect = EffectT<EffectContent>

export type EffectBase = {
  type: EffectType
}

export type EffectEmpty = EffectBase & {
  type: ''
}

export type EffectNextChallenge = EffectBase & {
  type: 'next_challenge'
}

export type EffectMessage = EffectBase & {
  type: 'message',
  params: { message: string }
}

export type EffectOpenRoom = EffectBase & {
  type: 'open_room',
  params: { idRoom: string }
}

export class EffectStatics {

  static create(type: EffectType): Effect {
    return { content: this.createContent(type) }
  }

  static createContent(type: EffectType) {
    if (type === 'next_challenge') {
      const effect: EffectNextChallenge = { type }
      return effect
    }
    else if (type === 'open_room') {
      const effect: EffectOpenRoom = { type, params: { idRoom: '' } }
      return effect
    }
    else if (type === 'message') {
      const effect: EffectMessage = { type, params: { message: '' } }
      return effect
    }
    else {
      const effect: EffectEmpty = { type }
      return effect
    }
  }

}
