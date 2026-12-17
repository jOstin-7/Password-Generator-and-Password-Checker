// Password strength analysis used by both the generator and the checker.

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
}

const COMMON = [
  'password', 'passw0rd', 'qwerty', 'letmein', 'welcome', 'admin', 'login',
  'iloveyou', 'monkey', 'dragon', 'football', 'abc123', '123456', '111111',
  'master', 'sunshine', 'princess',
]

function hasPattern(pw: string): boolean {
  const lower = pw.toLowerCase()
  if (COMMON.some((w) => lower.includes(w))) return true
  if (/(.)\1{2,}/.test(pw)) return true // aaa, 111
  // sequences such as abc / 123 / cba / 321
  for (let i = 0; i < pw.length - 2; i++) {
    const a = pw.charCodeAt(i)
    const b = pw.charCodeAt(i + 1)
    const c = pw.charCodeAt(i + 2)
    if ((b - a === 1 && c - b === 1) || (a - b === 1 && b - c === 1)) return true
  }
  return false
}

function poolSize(pw: string): number {
  let size = 0
  if (/[a-z]/.test(pw)) size += 26
  if (/[A-Z]/.test(pw)) size += 26
  if (/[0-9]/.test(pw)) size += 10
  if (/[^a-zA-Z0-9]/.test(pw)) size += 30
  return size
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

export function analyzePassword(pw: string): PasswordAnalysis {
  const requirements: Requirement[] = [
    { text: 'At least 12 characters long', met: pw.length >= 12 },
    { text: 'Contains uppercase letters', met: /[A-Z]/.test(pw) },
    { text: 'Contains lowercase letters', met: /[a-z]/.test(pw) },
    { text: 'Contains numbers', met: /[0-9]/.test(pw) },
    { text: 'Contains special characters', met: /[^a-zA-Z0-9]/.test(pw) },
    { text: 'Avoids common words and patterns', met: pw.length > 0 && !hasPattern(pw) },
  ]

  if (!pw) {
    return { length: 0, entropyBits: 0, crackTime: '—', level: 0, label: 'Enter a password', requirements }
  }

  let entropy = pw.length * Math.log2(poolSize(pw) || 1)
  if (hasPattern(pw)) entropy *= 0.6 // penalise predictable passwords

  // Assume 10 billion guesses per second (offline attack, fast hardware).
  const seconds = 2 ** entropy / 2 / 1e10
  const crackTime = formatTime(seconds)

  let level: StrengthLevel
  let label: string
  if (entropy < 40) [level, label] = [1, 'Weak']
  else if (entropy < 60) [level, label] = [2, 'Fair']
  else if (entropy < 80) [level, label] = [3, 'Strong']
  else [level, label] = [4, 'Very strong']

  return {
    length: pw.length,
    entropyBits: Math.round(entropy),
    crackTime,
    level,
    label,
    requirements,
  }
}
