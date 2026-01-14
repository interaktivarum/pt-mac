import type { SessionStoryEvent } from './SessionStoryEvent'

// Class
export class SessionStory {
  events: SessionStoryEvent[] = []

  // constructor () {
  // }

  static addEvent(story: SessionStory, event: SessionStoryEvent) {
    story.events.push(event)
  }
}
