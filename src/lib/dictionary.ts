// Lazy loader for the NCSC most-used-passwords list.
// Maps each (lowercase) password to its popularity rank (1 = most common).

export type PasswordDictionary = ReadonlyMap<string, number>

let cache: Promise<PasswordDictionary> | null = null

export function loadDictionary(): Promise<PasswordDictionary> {
  cache ??= import('../data/commonPasswords').then(({ COMMON_PASSWORDS_RAW }) => {
    const map = new Map<string, number>()
    COMMON_PASSWORDS_RAW.split('\n').forEach((word, index) => {
      if (word && !map.has(word)) map.set(word, index + 1)
    })
    return map
  })
  return cache
}
