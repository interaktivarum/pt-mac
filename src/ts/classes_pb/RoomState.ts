import type { Challenge } from './Challenge'
import { ChallengeState } from './ChallengeState'

// Class
export class RoomState {
  state = {
    open: false
  }

  challenges: ChallengeState[] = []

  constructor (challenges: Challenge[], state?: RoomState) {
    this.state = { ...this.state, ...state }
    challenges.sort((a, b) => a.record.order - b.record.order).forEach(() => {
      this.challenges.push(new ChallengeState())
    })
  }

  // static initChallenges (state: RoomState, challenges: Challenge[]) {
  //   challenges.sort((a, b) => a.record.order - b.record.order).forEach(() => {
  //     state.challenges.push(new ChallengeState())
  //   })
  // }
}
