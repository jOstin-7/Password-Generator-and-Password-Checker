import { useEffect, useState } from 'react'
import { MonitorIcon, MoonIcon, SunIcon } from './Icons'

type Theme = 'system' | 'light' | 'dark'

const STORAGE_KEY = 'passforge-theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'

const options = [
  { value: 'system', label: 'System', Icon: MonitorIcon },
  { value: 'light', label: 'Light', Icon: SunIcon },
  { value: 'dark', label: 'Dark', Icon: MoonIcon },
] as const

function readStoredTheme(): Theme {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'light' || saved === 'dark' ? saved : 'system'
  } catch {
    return 'system'
  }
}

function applyTheme(theme: Theme) {
  const dark = theme === 'dark' || (theme === 'system' && window.matchMedia(DARK_QUERY).matches)
  document.documentElement.classList.toggle('dark', dark)
}

function ThemeToggle() {
  // "system" (the default) follows the device setting, including live changes.
  const [theme, setTheme] = useState<Theme>(readStoredTheme)

  useEffect(() => {
    applyTheme(theme)
    if (theme !== 'system') return
    const media = window.matchMedia(DARK_QUERY)
    const onChange = () => applyTheme('system')
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [theme])

  const choose = (next: Theme) => {
    setTheme(next)
    try {
      if (next === 'system') localStorage.removeItem(STORAGE_KEY)
      else localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage unavailable (private mode, etc.): the choice still applies for this visit.
    }
  }

  return (
    <div
      className="inline-flex rounded-lg border border-slate-300 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900"
      role="radiogroup"
      aria-label="Color theme"
    >
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={theme === value}
          aria-label={label}
          title={label}
          className={`grid size-8 place-items-center rounded-md transition-colors ${
            theme === value
              ? 'bg-navy-800 text-white dark:bg-navy-600'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'
          }`}
          onClick={() => choose(value)}
        >
          <Icon width={16} height={16} />
        </button>
      ))}
    </div>
  )
}

export default ThemeToggle
