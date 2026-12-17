import { useEffect, useState } from 'react'
import { loadDictionary } from './dictionary'
import type { PasswordDictionary } from './dictionary'

/** Returns the common-password dictionary once loaded, or null while loading. */
export function usePasswordDictionary(): PasswordDictionary | null {
  const [dictionary, setDictionary] = useState<PasswordDictionary | null>(null)

  useEffect(() => {
    let active = true
    loadDictionary().then((d) => {
      if (active) setDictionary(d)
    })
    return () => {
      active = false
    }
  }, [])

  return dictionary
}
