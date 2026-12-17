// Password strength analysis.
//
// Entropy is estimated by finding the cheapest way to "explain" the password
// as a sequence of tokens (dynamic programming):
//   - words from the NCSC most-used-passwords list (cost ~ log2(rank))
//   - repeats (aaa), sequences (abc, 321), keyboard walks (qwerty), years
//   - single random characters (cost ~ log2(character pool))
// Leetspeak (p@ssw0rd) and capitalisation are recognised, with a small extra cost.

import type { PasswordDictionary } from './dictionary'

export type StrengthLevel = 0 | 1 | 2 | 3 | 4

export interface Requirement {
  text: string
  met: boolean
}

export interface PasswordAnalysis {
  length: number
  entropyBits: number
  crackTime: string
  level: StrengthLevel
  label: string
  requirements: Requirement[]
  /** Human-readable warnings, e.g. "Found in the most-used passwords list (#4)". */
  findings: string[]
}

type TokenKind = 'common' | 'word' | 'repeat' | 'sequence' | 'keyboard' | 'year'

interface Token {
  kind: TokenKind
  bits: number
  text: string
  rank?: number
}

const MIN_WORD_LENGTH = 4
const MAX_TOKEN_LENGTH = 24
const GUESSES_PER_SECOND = 1e10 // offline attack on fast hardware

// Used only while the full dictionary is still loading.
const FALLBACK_COMMON = [
  '123456', 'password', 'qwerty', '111111', 'iloveyou', 'admin', 'welcome', 'letmein',
]

const KEYBOARD_ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm', '1234567890', 'qazwsxedc']
const KEYBOARD_RUNS = [...KEYBOARD_ROWS, ...KEYBOARD_ROWS.map((r) => [...r].reverse().join(''))]

const LEET: Record<string, string> = {
  '@': 'a', '4': 'a', '8': 'b', '3': 'e', '6': 'g', '9': 'g', '0': 'o',
  '$': 's', '5': 's', '7': 't', '+': 't', '2': 'z', '!': 'i', '|': 'l',
}

/** Two de-leeted variants because "1" may stand for "l" or "i". */
function deleet(s: string): string[] {
  if (![...s].some((c) => c in LEET || c === '1')) return []
  const base = [...s].map((c) => LEET[c] ?? c).join('')
  const asL = base.replaceAll('1', 'l')
  const asI = base.replaceAll('1', 'i')
  return asL === asI ? [asL] : [asL, asI]
}

function caseBits(s: string, lower: string): number {
  if (s === lower) return 0
  const capitalised = s[0] !== s[0].toLowerCase() && s.slice(1) === lower.slice(1)
  if (capitalised || s === s.toUpperCase()) return 1
  return Math.min(s.length, 6)
}

function poolSize(pw: string): number {
  let size = 0
  if (/[a-z]/.test(pw)) size += 26
  if (/[A-Z]/.test(pw)) size += 26
  if (/[0-9]/.test(pw)) size += 10
  if (/[^a-zA-Z0-9]/.test(pw)) size += 33
  return size
}

function isRepeat(s: string): boolean {
  return s.length >= 3 && [...s].every((c) => c === s[0])
}

function isSequence(s: string): boolean {
  if (s.length < 3 || !/^[a-z0-9]+$/i.test(s)) return false
  const lower = s.toLowerCase()
  const step = lower.charCodeAt(1) - lower.charCodeAt(0)
  if (Math.abs(step) !== 1) return false
  for (let i = 1; i < lower.length; i++) {
    if (lower.charCodeAt(i) - lower.charCodeAt(i - 1) !== step) return false
  }
  return true
}

function isKeyboardWalk(s: string): boolean {
  if (s.length < MIN_WORD_LENGTH) return false
  const lower = s.toLowerCase()
  return KEYBOARD_RUNS.some((row) => row.includes(lower))
}

/** Cheapest explanation of `s` as a single token, or null if none beats random. */
function bestToken(s: string, whole: boolean, dict?: PasswordDictionary): Token | null {
  const options: Token[] = []
  const lower = s.toLowerCase()

  // Dictionary words (leetspeak and capitalisation allowed).
  if (s.length >= MIN_WORD_LENGTH || whole) {
    const candidates = [lower, ...deleet(lower)]
    candidates.forEach((candidate, index) => {
      const rank = dict
        ? dict.get(candidate)
        : FALLBACK_COMMON.includes(candidate)
          ? FALLBACK_COMMON.indexOf(candidate) + 1
          : undefined
      if (rank === undefined) return
      const bits = Math.log2(rank + 1) + caseBits(s, lower) + (index > 0 ? 2 : 0)
      options.push({ kind: whole ? 'common' : 'word', bits, text: s, rank })
    })
  }

  if (isRepeat(s)) {
    options.push({ kind: 'repeat', bits: Math.log2(95) + Math.log2(s.length), text: s })
  }
  if (isSequence(s)) {
    options.push({ kind: 'sequence', bits: Math.log2(36) + 1 + Math.log2(s.length), text: s })
  }
  if (isKeyboardWalk(s)) {
    options.push({ kind: 'keyboard', bits: Math.log2(30) + 1 + Math.log2(s.length), text: s })
  }
  if (/^(19|20)\d\d$/.test(s)) {
    options.push({ kind: 'year', bits: Math.log2(130), text: s })
  }

  if (options.length === 0) return null
  return options.reduce((a, b) => (b.bits < a.bits ? b : a))
}

/** Estimate entropy by finding the cheapest token decomposition. */
function estimate(pw: string, dict?: PasswordDictionary): { bits: number; tokens: Token[] } {
  const n = pw.length
  const charBits = Math.log2(Math.max(poolSize(pw), 10))

  const cost: number[] = new Array(n + 1).fill(Infinity)
  const back: { from: number; token: Token | null }[] = new Array(n + 1)
  cost[0] = 0

  for (let j = 1; j <= n; j++) {
    cost[j] = cost[j - 1] + charBits
    back[j] = { from: j - 1, token: null }

    for (let i = Math.max(0, j - MAX_TOKEN_LENGTH); i < j - 1; i++) {
      const token = bestToken(pw.slice(i, j), i === 0 && j === n, dict)
      if (token && cost[i] + token.bits < cost[j]) {
        cost[j] = cost[i] + token.bits
        back[j] = { from: i, token }
      }
    }
  }

  const tokens: Token[] = []
  for (let j = n; j > 0; j = back[j].from) {
    const { token } = back[j]
    if (token) tokens.unshift(token)
  }
  return { bits: cost[n], tokens }
}

function formatTime(seconds: number): string {
  if (seconds < 1) return 'Instantly'
  const units: [string, number][] = [
    ['year', 31_557_600],
    ['day', 86_400],
    ['hour', 3_600],
    ['minute', 60],
    ['second', 1],
  ]
  if (seconds >= 31_557_600 * 1e9) return 'Billions of years+'
  for (const [name, size] of units) {
    if (seconds >= size) {
      const n = Math.floor(seconds / size)
      return `${n.toLocaleString()} ${name}${n === 1 ? '' : 's'}`
    }
  }
  return 'Instantly'
}

/** Is this token a real weakness (not just a short coincidental match)? */
function isWeakToken(t: Token): boolean {
  if (t.kind === 'common') return true
  if (t.kind === 'word') return t.text.length >= 6 || (t.rank ?? Infinity) <= 5000
  return true // repeats, sequences, keyboard walks, years
}

function describe(t: Token): string {
  switch (t.kind) {
    case 'common':
      return `This is one of the most-used passwords (#${t.rank!.toLocaleString()} on the NCSC list).`
    case 'word':
      return `Contains a very common password or word: "${t.text}".`
    case 'repeat':
      return `Repeated characters are easy to guess: "${t.text}".`
    case 'sequence':
      return `Sequences are easy to guess: "${t.text}".`
    case 'keyboard':
      return `Keyboard patterns are easy to guess: "${t.text}".`
    case 'year':
      return `Years are easy to guess: "${t.text}".`
  }
}

export function analyzePassword(pw: string, dict?: PasswordDictionary): PasswordAnalysis {
  const { tokens, bits } = pw ? estimate(pw, dict) : { tokens: [] as Token[], bits: 0 }
  const weakTokens = tokens.filter(isWeakToken)

  const requirements: Requirement[] = [
    { text: 'At least 12 characters long', met: pw.length >= 12 },
    { text: 'Contains uppercase letters', met: /[A-Z]/.test(pw) },
    { text: 'Contains lowercase letters', met: /[a-z]/.test(pw) },
    { text: 'Contains numbers', met: /[0-9]/.test(pw) },
    { text: 'Contains special characters', met: /[^a-zA-Z0-9]/.test(pw) },
    { text: 'Avoids common words and patterns', met: pw.length > 0 && weakTokens.length === 0 },
  ]

  if (!pw) {
    return {
      length: 0, entropyBits: 0, crackTime: '—', level: 0,
      label: 'Enter a password', requirements, findings: [],
    }
  }

  const isCommon = tokens.some((t) => t.kind === 'common')

  let level: StrengthLevel
  let label: string
  if (isCommon || bits < 28) [level, label] = [1, 'Very weak']
  else if (bits < 40) [level, label] = [1, 'Weak']
  else if (bits < 60) [level, label] = [2, 'Fair']
  else if (bits < 80) [level, label] = [3, 'Strong']
  else [level, label] = [4, 'Very strong']
  if (pw.length < 8 && level > 1) [level, label] = [1, 'Weak']

  // On average an attacker finds the password after trying half the space.
  const seconds = 2 ** Math.max(bits - 1, 0) / GUESSES_PER_SECOND

  const findings = weakTokens.map(describe)
  if (pw.length < 8) findings.push('Shorter than 8 characters.')

  return {
    length: pw.length,
    entropyBits: Math.round(bits),
    crackTime: formatTime(seconds),
    level,
    label,
    requirements,
    findings,
  }
}
