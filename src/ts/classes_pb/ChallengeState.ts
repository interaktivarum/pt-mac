// Class
export class ChallengeState {
  state = {
    finished: false
  }

  constructor (state?: ChallengeState) {
    this.state = { ...this.state, ...state }
  }
}
