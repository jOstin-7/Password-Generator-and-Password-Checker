import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import PasswordGenerator from './components/PasswordGenerator'
import PasswordChecker from './components/PasswordChecker'
import { KeyIcon, LockIcon, ShieldCheckIcon } from './components/Icons'
import './App.css'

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

function App() {
  // Only the view toggle is wired up; the generator and checker are design-only for now.
  const [view, setView] = useState<View>('generator')

  return (
    <>
      <Header />

      <main className="main">
        <section className="intro">
          <p className="intro__eyebrow">Password toolkit</p>
          <h1>
            Create strong passwords.
            <br />
            Check the ones you already use.
          </h1>
          <p className="intro__lead">
            Generate secure, customizable passwords in a click, or test the
            strength of an existing one &mdash; all without leaving your browser.
          </p>
        </section>

        <section className="tool" id="tools" aria-label="Password tools">
          <div className="tool__switch" role="tablist" aria-label="Choose a tool">
            {tabs.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-selected={view === id}
                aria-controls={`panel-${id}`}
                className={`tool__tab${view === id ? ' is-active' : ''}`}
                onClick={() => setView(id)}
              >
                <Icon width={18} height={18} />
                {label}
              </button>
            ))}
          </div>

          <div className="card">
            <div
              role="tabpanel"
              id="panel-generator"
              aria-labelledby="tab-generator"
              hidden={view !== 'generator'}
            >
              <header className="card__head">
                <h2>Password generator</h2>
                <p>Build a random password that matches your requirements.</p>
              </header>
              <PasswordGenerator />
            </div>

            <div
              role="tabpanel"
              id="panel-checker"
              aria-labelledby="tab-checker"
              hidden={view !== 'checker'}
            >
              <header className="card__head">
                <h2>Password checker</h2>
                <p>Find out how resilient your password is against attacks.</p>
              </header>
              <PasswordChecker />
            </div>
          </div>
        </section>

        <ul className="assurances">
          {assurances.map(({ Icon, title, text }) => (
            <li className="assurance" key={title}>
              <span className="assurance__icon">
                <Icon width={20} height={20} />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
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
