import type { Tale } from './Tale'
import { TaleState } from './TaleState'

// Class
export class SessionState {
  state = {
    initiated: false,
    started: 0
  }

  // tale = new TaleState()
  tale : TaleState

  constructor (tale: Tale) {
    this.tale = new TaleState(tale.rooms)
    // TaleState.initRooms(this.tale, tale.rooms)
  }
}
