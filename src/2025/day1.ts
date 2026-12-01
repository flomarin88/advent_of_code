import type { Answer } from '../aoc/input'

export function part1(input: string): Answer {
  const lines = input.split('\n')
  let cursor = 50
  let result = 0
  lines.forEach(line => {
    const direction = line[0]
    if (direction === 'R') {
     cursor = right(cursor, Number(line.slice(1)))
    } else {
      cursor = left(cursor, Number(line.slice(1)))
    }
    if (cursor === 0) {
      result += 1
    }
  })
  return result
}

function right(start: number, offset: number): number {
  return (start + offset) % 100
}

function left(start: number, offset: number): number {
  return (((start - offset) % 100) + 100) % 100
}

export function part2(input: string): Answer {
  return undefined
}
