import type { ID } from '../backend/backendGeneral'

// Class
export class SessionStoryEvent {
  action : 'joinedSession' | 'startedSession' | 'enteredRoom' | 'guessedPassword' | 'usedItem' | 'openedRoom'
  player : ID
  text : string

  constructor (event: SessionStoryEvent) {
    this.action = event.action
    this.player = event.player
    this.text = event.text
  }
}
