import type { Answer } from '../aoc/input'

const indices = {
  r: 6,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
} as const

type Color = keyof typeof indices

function isColor(char: string): char is Color {
  return Object.hasOwn(indices, char)
}

function toColor(char: string): Color {
  if (!isColor(char)) throw new Error(`Unknown color: ${JSON.stringify(char)}`)
  return char
}

export function part1(input: string): Answer {
  const items = input.split('').map(toColor)

  let acc = 0
  let current: Color = 'r'
  items.forEach((item) => {
    acc += indices[item] - indices[current]
    if (indices[item] - indices[current] <= 0) {
      acc += 6
    }
    current = item
  })

  return acc
}

function frequencyToString(letter: string, freq: number): string {
  let result = ''
  for (let index = 0; index < freq; index++) {
    result = result.concat(letter)
  }
  return result
}

function rearrange(input: string): string {
  const items = input.split('')

  const occurences = items.reduce((acc: Map<string, number>, item) => {
    const occurrence = acc.get(item) ?? 0
    acc.set(item, occurrence + 1)
    return acc
  }, new Map())

  const sortedIndices = (Object.keys(indices) as Color[]).sort((a, b) => {
    return indices[b] - indices[a]
  })

  return sortedIndices.reduce((acc: string, index) => {
    return acc.concat(frequencyToString(index, occurences.get(index) ?? 0))
  }, '')
}

export function part2(input: string): Answer {
  return part1(rearrange(input))
}
