import type { Answer } from '../aoc/input'

function count(input: string): Map<number, number> {
  const lines = input.split('\n')

  const occurrences = new Map<number, number>()

  lines.forEach(line => {
    const key = Number(line)
    const count = occurrences.get(key) || 0
    occurrences.set(key, count + 1)
  })

  return occurrences
}

function three(occurrences: Map<number, number>, direction: 'top' | 'flop'): number {
  return Array.from(occurrences).sort((a, b) => {
    if (direction === 'top') {
      return b[1] - a[1]
    } else {
      return a[1] - b[1]
    }
  })
  .slice(0, 3)
  .reduce((acc: number, entry) => {
    acc = acc * Number(entry[0])
    return acc
  }, 1)
}

export function part1(input: string): Answer {
  const occurrences = count(input)
  return three(occurrences, 'top')
}

export function part2(input: string): Answer {
  const occurrences = count(input)
  return three(occurrences, 'flop')
}
