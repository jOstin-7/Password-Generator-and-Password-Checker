import { GithubIcon, LockIcon } from './Icons'
import ThemeToggle from './ThemeToggle'

export const REPO_URL =
  'https://github.com/jOstin-7/Password-Generator-and-Password-Checker'

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a
      className={`inline-flex items-center gap-2.5 ${footer ? 'text-slate-100' : 'text-slate-900 dark:text-slate-100'}`}
      href="/"
      aria-label="PassForge home"
    >
      <span className={`grid size-8 place-items-center rounded-lg text-white ${footer ? 'bg-navy-600' : 'bg-navy-800 dark:bg-navy-600'}`}>
        <LockIcon width={18} height={18} />
      </span>
      <span className="text-lg font-bold tracking-tight">PassForge</span>
    </a>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <Brand />

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 sm:inline-flex dark:bg-emerald-950 dark:text-emerald-400">
            <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
            Free &amp; private
          </span>
          <ThemeToggle />
          <a
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-900 transition-colors hover:border-navy-800 hover:text-navy-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-navy-300 dark:hover:text-navy-300"
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub repository"
          >
            <GithubIcon width={18} height={18} />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </div>
    </header>
  )
}

export default Header
