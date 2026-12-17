// Password generator logic: lowercase, uppercase, numbers, special characters,
// optional keywords (kept intact) and a fixed total length.

export interface GeneratorOptions {
  length: number
  lowercase: boolean
  uppercase: boolean
  numbers: boolean
  symbols: boolean
  keywords?: string[]
}

const SETS = {
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  numbers: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.<>?/~',
}

export const MIN_LENGTH = 8
export const MAX_LENGTH = 64

/** Secure random integer in [0, max) without modulo bias. */
function randomInt(max: number): number {
  const buf = new Uint32Array(1)
  const limit = Math.floor(0x100000000 / max) * max
  do {
    crypto.getRandomValues(buf)
  } while (buf[0] >= limit)
  return buf[0] % max
}

const pick = (chars: string) => chars[randomInt(chars.length)]

function shuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomInt(i + 1)
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/** Random capitalisation for a keyword when both cases are enabled. */
function styleKeyword(word: string, o: GeneratorOptions): string {
  if (!(o.lowercase && o.uppercase)) {
    if (o.uppercase && !o.lowercase) return word.toUpperCase()
    if (o.lowercase && !o.uppercase) return word.toLowerCase()
    return word
  }
  return [...word].map((c) => (randomInt(2) ? c.toUpperCase() : c.toLowerCase())).join('')
}

export function generatePassword(opts: GeneratorOptions): string {
  const { length } = opts

  const pools = (['lowercase', 'uppercase', 'numbers', 'symbols'] as const)
    .filter((k) => opts[k])
    .map((k) => SETS[k])

  if (pools.length === 0) throw new Error('Select at least one character type.')
  if (!Number.isInteger(length) || length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(`Length must be between ${MIN_LENGTH} and ${MAX_LENGTH}.`)
  }

  // Keep only keywords that fit, leaving one slot per selected character type.
  let room = length - pools.length
  const keywords: string[] = []
  for (const raw of opts.keywords ?? []) {
    const word = raw.replace(/\s+/g, '')
    if (word && word.length <= room) {
      keywords.push(styleKeyword(word, opts))
      room -= word.length
    }
  }
  const keywordLength = keywords.reduce((n, w) => n + w.length, 0)

  // Random filler: one guaranteed char from every pool, then fill from all pools.
  const all = pools.join('')
  const filler: string[] = pools.map(pick)
  while (filler.length < length - keywordLength) filler.push(pick(all))
  shuffle(filler)

  // Splice each keyword into the filler as an unbroken block.
  for (const word of keywords) {
    filler.splice(randomInt(filler.length + 1), 0, word)
  }
  return filler.join('')
}
