import type { Answer } from "./Answer"

export type ChallengeType = '' | 'password' | 'quiz' | 'item'
export type ChallengeContent = ChallengeContentBase | ChallengeContentPassword | ChallengeContentQuiz | ChallengeContentItem

export type ChallengeContentBase = {
  type: ChallengeType
}

export class ChallengeContentStatics {

  static create(type: ChallengeType) {
    if (type === 'password') {
      return this.createPassword()
    }
    else if (type === 'quiz') {
      return this.createQuiz()
    }
    else if (type === 'item') {
      return this.createItem()
    }
    return this.createBase()
  }

  static createBase(): ChallengeContentBase {
    return { type: '' }
  }

  static createPassword(): ChallengeContentPassword {
    return { type: 'password', answers: [] }
  }

  static createQuiz(): ChallengeContentQuiz {
    return { type: 'quiz', answers: [] }
  }

  static createItem(): ChallengeContentItem {
    return { type: 'item', answers: [] }
  }
}

export type ChallengeContentPassword = ChallengeContentBase & {
  answers: Answer[]
}

export type ChallengeContentQuiz = ChallengeContentBase & {
  answers: Answer[]
}

export type ChallengeContentItem = ChallengeContentBase & {
  answers: Answer[]
}
