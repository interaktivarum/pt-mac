import type { Challenge } from './Challenge'
import { type Room, RoomStatics } from './Room'

export type Tale = {
  // name: string = "Mitt nya spel"
  text_lobby: string
  rooms: Room[]
}

export class TaleStatics {
  static createTale(): Tale {
    return {
      text_lobby: '',
      rooms: []
    }
  }

  static addRoom(tale: Tale) {
    const r = RoomStatics.createRoom()
    tale.rooms.push(r)
    return r
  }

  static getRoomById(tale: Tale, id: string) {
    return tale.rooms.find(r => r.id === id)
  }

  static getRoomByChallenge(tale: Tale, challenge: Challenge) {
    return tale.rooms.find(r => r.challenges.includes(challenge))
  }

}
