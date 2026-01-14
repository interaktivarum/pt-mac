import { v4 as uuid } from 'uuid';
import { type Challenge, ChallengeStatics } from './Challenge';

export type Room = {
  id: string
  name: string
  text: string
  state: RoomState,
  challenges: Challenge[]
}

export type RoomState = {
  visible: boolean
  open: boolean
}

export class RoomStatics {

  static createRoom(): Room {
    return {
      id: uuid(),
      name: 'Mitt nya rum',
      text: '',
      state: { visible: true, open: false },
      challenges: []
    }
  }

  static addChallenge(room: Room) {
    const c = ChallengeStatics.createChallenge()
    room.challenges.push(c)
    return c
  }

}
