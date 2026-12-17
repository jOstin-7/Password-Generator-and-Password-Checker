import { useRef, useState } from 'react'
import { EyeIcon, ShieldCheckIcon } from './Icons'
import StrengthMeter from './StrengthMeter'
import { analyzePassword } from '../lib/checkPassword'
import { usePasswordDictionary } from '../lib/usePasswordDictionary'
import './PasswordChecker.css'

function PasswordChecker() {
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const dictionary = usePasswordDictionary()
  const analysis = analyzePassword(password, dictionary ?? undefined)
  const hasInput = password.length > 0

  const stats = [
    { label: 'Length', value: hasInput ? String(analysis.length) : '—' },
    { label: 'Entropy', value: hasInput ? `${analysis.entropyBits} bits` : '—' },
    { label: 'Time to crack', value: hasInput ? analysis.crackTime : '—' },
  ]

  return (
    <div className="checker">
      {/* Input */}
      <div className="field">
        <label className="field__label" htmlFor="check-password">
          Enter a password to check
        </label>
        <div className="output">
          <input
            id="check-password"
            className="output__input checker__input"
            type={visible ? 'text' : 'password'}
            ref={inputRef}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
            }}
            placeholder="Type or paste a password"
            spellCheck={false}
            autoComplete="off"
          />
          <button type="button" className="icon-btn" aria-label="Show or hide password" aria-pressed={visible} onClick={() => setVisible((v) => !v)}>
            <EyeIcon />
          </button>
        </div>
        <p className="field__hint">
          Your password is analysed in your browser and is never sent anywhere.
          {!dictionary && ' Loading the common-password list…'}
        </p>
      </div>

      {/* Result */}
      <div className="result">
        <StrengthMeter level={analysis.level} label={analysis.label} />

        <dl className="stats">
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Requirements */}
      <div className="field">
        <h3 className="field__label">What makes a strong password</h3>
        <ul className="checklist">
          {analysis.requirements.map(({ text, met }) => (
            <li
              className="checklist__item"
              data-state={!hasInput ? 'pending' : met ? 'met' : 'unmet'}
              key={text}
            >
              <span className="checklist__icon" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </div>

      {hasInput && analysis.findings.length > 0 && (
        <div className="field">
          <h3 className="field__label">Warnings</h3>
          <ul className="checklist">
            {analysis.findings.map((text) => (
              <li className="checklist__item" data-state="unmet" key={text}>
                <span className="checklist__icon" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      )}

      <button type="button" className="btn btn--primary btn--block" onClick={() => inputRef.current?.focus()}>
        <ShieldCheckIcon width={18} height={18} />
        Check password
      </button>
    </div>
  )
}

export default PasswordChecker
