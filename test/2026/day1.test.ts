import { describe, expect, it } from 'vitest'
import { part1, part2 } from '../../src/2026/day1'
import { example, realInput } from '../aoc'

describe('2026 - Day 1: Dusty Shed', () => {
  it('part 1 example', () => {
    const input = example(`
57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`)
    expect(part1(input)).toEqual(186276)
  })

  it('part 2 example', () => {
    const input = example(`
57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`)
    expect(part2(input)).toEqual(193050)
  })

  realInput(2026, 1, { part1, part2 })
})
