import type { Answer } from '../aoc/input'

type Frequencies = Map<number, number>
type Order = 'most' | 'least'

function frequencies(input: string): Frequencies {
  const freq: Frequencies = new Map()
  for (const line of input.split('\n')) {
    const value = Number(line)
    freq.set(value, (freq.get(value) ?? 0) + 1)
  }
  return freq
}

function productOfThree(freq: Frequencies, order: Order): number {
  const sign = order === 'most' ? -1 : 1
  return [...freq]
    .sort(([, a], [, b]) => sign * (a - b))
    .slice(0, 3)
    .reduce((product, [value]) => product * value, 1)
}

export function part1(input: string): Answer {
  return productOfThree(frequencies(input), 'most')
}

export function part2(input: string): Answer {
  return productOfThree(frequencies(input), 'least')
}
