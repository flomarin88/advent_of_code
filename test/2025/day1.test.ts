import { describe, expect, it } from 'vitest'
import { part1, part2 } from '../../src/2025/day1'
import { example, realInput } from '../aoc'

describe('2025 - Day 1: Secret Entrance', () => {
  it('part 1 example', () => {
    const input = example(`
L68
L30
R48
L5
R60
L55
L1
L99
R14
L82
`)
    expect(part1(input)).toEqual(3)
  })

  it('part 2 example', () => {
    const input = example(`
L68
L30
R48
L5
R60
L55
L1
L99
R14
L82
`)
    expect(part2(input)).toEqual(6)
  })

  realInput(2025, 1, { part1, part2 })
})
