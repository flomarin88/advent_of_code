import { describe, expect, it } from 'vitest'
import { part1, part2 } from '../../src/2026/day2'
import { example, realInput } from '../aoc'

describe('2026 - Day 2: Fulminating Farmland', () => {
  it('part 1 example', () => {
    const input1 = example(`roygbv`)
    expect(part1(input1)).toEqual(11)

    const input2 = example(`vbgyor`)
    expect(part1(input2)).toEqual(30)

    const input3 = example(`vvvvvv`)
    expect(part1(input3)).toEqual(35)

    const input4 = example(`rvvvbg`)
    expect(part1(input4)).toEqual(33)
  })

  it('part 2 example', () => {
    const input1 = example(`vrvbvg`)
    expect(part2(input1)).toEqual(33)

    const input2 = example(`groovyyoyo`)
    expect(part2(input2)).toEqual(55)

    const input3 = example(`roygbvroygbvroygbv`)
    expect(part2(input3)).toEqual(103)
  })

  realInput(2026, 2, { part1, part2 })
})
