import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Background from './components/Background'
import PasswordGenerator from './components/PasswordGenerator'
import PasswordChecker from './components/PasswordChecker'
import { KeyIcon, LockIcon, ShieldCheckIcon } from './components/Icons'

type View = 'generator' | 'checker'

const tabs = [
  { id: 'generator', label: 'Generator', Icon: KeyIcon },
  { id: 'checker', label: 'Checker', Icon: ShieldCheckIcon },
] as const

const assurances = [
  { Icon: LockIcon, title: 'Private by design', text: 'Everything runs locally in your browser.' },
  { Icon: KeyIcon, title: 'Fully customizable', text: 'Choose length, character types and keywords.' },
  { Icon: ShieldCheckIcon, title: 'Instant feedback', text: 'See how strong any password really is.' },
]

const cardHead = 'mb-4 border-b border-slate-200 pb-4 dark:border-slate-800'

function App() {
  // Only the view toggle is wired up; the generator and checker are design-only for now.
  const [view, setView] = useState<View>('generator')

  return (
    <>
      <Background />
      <Header />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-8 sm:px-6 sm:pt-10">
        <section className="mx-auto mb-6 max-w-3xl text-center">
          <p className="mb-3 inline-block rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold tracking-wider text-navy-800 uppercase dark:bg-navy-900 dark:text-navy-300">
            Password toolkit
          </p>
          <h1 className="text-3xl leading-tight tracking-tight text-balance sm:text-4xl md:text-5xl">
            Create strong passwords.
            <br />
            Check the ones you already use.
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-base sm:text-lg">
            Generate secure, customizable passwords in a click, or test the
            strength of an existing one &mdash; all without leaving your browser.
          </p>
        </section>

        <section
          className="mx-auto max-w-2xl scroll-mt-20"
          id="tools"
          aria-label="Password tools"
        >
          <div
            className="mb-3 grid grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900"
            role="tablist"
            aria-label="Choose a tool"
          >
            {tabs.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-selected={view === id}
                aria-controls={`panel-${id}`}
                className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                  view === id
                    ? 'bg-navy-800 text-white dark:bg-navy-600'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'
                }`}
                onClick={() => setView(id)}
              >
                <Icon width={18} height={18} />
                {label}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div
              role="tabpanel"
              id="panel-generator"
              aria-labelledby="tab-generator"
              hidden={view !== 'generator'}
            >
              <header className={cardHead}>
                <h2 className="text-xl">Password generator</h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Build a random password that matches your requirements.
                </p>
              </header>
              <PasswordGenerator />
            </div>

            <div
              role="tabpanel"
              id="panel-checker"
              aria-labelledby="tab-checker"
              hidden={view !== 'checker'}
            >
              <header className={cardHead}>
                <h2 className="text-xl">Password checker</h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Find out how resilient your password is against attacks.
                </p>
              </header>
              <PasswordChecker />
            </div>
          </div>
        </section>

        <ul className="mx-auto mt-8 grid grid-cols-1 max-w-4xl gap-4 sm:grid-cols-3">
          {assurances.map(({ Icon, title, text }) => (
            <li className="flex items-start gap-3" key={title}>
              <span className="grid grid-cols-1 size-10 flex-none place-items-center rounded-lg bg-navy-100 text-navy-800 dark:bg-navy-900 dark:text-navy-300">
                <Icon width={20} height={20} />
              </span>
              <div>
                <h3 className="text-base">{title}</h3>
                <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </main>

      <Footer />
    </>
  )
}

export default App
