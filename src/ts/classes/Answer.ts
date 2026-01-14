import type { Effect } from "./Effect"

export type Answer = {
  value: string
  caseSensitive: boolean
  effects: Effect[]
}

export class AnswerStatics {
  static create(): Answer {
    return {
      value: '',
      caseSensitive: false,
      effects: []
    }
  }

  static addEffect(answer: Answer, effect: Effect) {
    answer.effects.push(effect)
  }

  static exampleAnswers(answer: Answer) {
    const arr = answer.value.split(',')
    if (answer.caseSensitive) {
      const arrJoined: string[] = []
      arr.forEach(a => {
        arrJoined.push(a)
      })
      return arrJoined.join(', ')
    }
    else {
      const arrCases: string[] = []
      arr.forEach(a => {
        arrCases.push(a.toLowerCase())
        arrCases.push(a.toUpperCase())
      })
      return arrCases.join(', ') + ', ...'
    }
  }

}
