import type { Answer } from '../aoc/input'

/** Les couleurs dans l'ordre du cycle : après `v`, on revient à `r`. */
const COLORS = ['r', 'o', 'y', 'g', 'b', 'v'] as const
type Color = (typeof COLORS)[number]

const START: Color = 'r'

/** Ordre de la partie 2 : `r` d'abord, puis le cycle parcouru à l'envers (v, b, g, y, o). */
const REARRANGED_ORDER: readonly Color[] = [START, ...COLORS.slice(1).reverse()]

function isColor(char: string): char is Color {
  return (COLORS as readonly string[]).includes(char)
}

function parse(input: string): Color[] {
  return [...input].map((char) => {
    if (!isColor(char)) {
      throw new Error(`Unknown color: ${JSON.stringify(char)}`)
    }
    return char
  })
}

/** Nombre de pas pour aller de `from` à `to` en avançant dans le cycle : de 1 à 6 (même couleur = un tour complet). */
function step(from: Color, to: Color): number {
  const n = COLORS.length
  return ((COLORS.indexOf(to) - COLORS.indexOf(from) + n - 1) % n) + 1
}

function cost(colors: readonly Color[]): number {
  let total = 0
  let current = START
  for (const next of colors) {
    total += step(current, next)
    current = next
  }
  return total
}

function rearrange(colors: readonly Color[]): Color[] {
  const rank = (color: Color) => REARRANGED_ORDER.indexOf(color)
  return [...colors].sort((a, b) => rank(a) - rank(b))
}

export function part1(input: string): Answer {
  return cost(parse(input))
}

export function part2(input: string): Answer {
  return cost(rearrange(parse(input)))
}
