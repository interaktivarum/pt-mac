import type { Room } from './Room'
import { RoomState } from './RoomState'

// Class
export class TaleState {
  state = {}
  rooms: RoomState[] = []

  constructor (rooms: Room[], state?: TaleState) {
    this.state = { ...this.state, ...state }
    rooms.sort((a, b) => a.record.order - b.record.order).forEach((r) => {
      this.rooms.push(new RoomState(r.challenges, r.record.state_init as RoomState))
      // RoomState.initChallenges(this.rooms[i - 1], r.challenges)
    })
  }

  // static initRooms (state: TaleState, rooms: Room[]) {
  //   rooms.sort((a, b) => a.record.order - b.record.order).forEach((r) => {
  //     const i = state.rooms.push(new RoomState(r.record.state_init as RoomState))
  //     RoomState.initChallenges(state.rooms[i - 1], r.challenges)
  //   })
  // }
}
