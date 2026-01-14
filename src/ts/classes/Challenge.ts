import { v4 as uuid } from 'uuid';
import { ChallengeContentStatics, type ChallengeContent, type ChallengeType } from './ChallengeContent';

export type Challenge = {
  id: string
  name: string
  text: string
  prompt: string
  content: ChallengeContent
}

export class ChallengeStatics {

  static createChallenge(): Challenge {
    return {
      id: uuid(),
      name: 'Min nya utmaning',
      text: '',
      prompt: '',
      content: ChallengeContentStatics.createBase()
    }
  }

  static setContent(challenge: Challenge, type: ChallengeType) {
    challenge.content = ChallengeContentStatics.create(type)
  }

}
