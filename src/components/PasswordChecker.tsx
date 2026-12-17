import { EyeIcon, ShieldCheckIcon } from './Icons'
import StrengthMeter from './StrengthMeter'
import './PasswordChecker.css'

const stats = [
  { label: 'Length', value: '—' },
  { label: 'Entropy', value: '—' },
  { label: 'Time to crack', value: '—' },
]

const requirements = [
  'At least 12 characters long',
  'Contains uppercase letters',
  'Contains lowercase letters',
  'Contains numbers',
  'Contains special characters',
  'Avoids common words and patterns',
]

function PasswordChecker() {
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
            type="password"
            placeholder="Type or paste a password"
            spellCheck={false}
            autoComplete="off"
          />
          <button type="button" className="icon-btn" aria-label="Show or hide password">
            <EyeIcon />
          </button>
        </div>
        <p className="field__hint">
          Your password is analysed in your browser and is never sent anywhere.
        </p>
      </div>

      {/* Result */}
      <div className="result">
        <StrengthMeter level={0} label="Enter a password" />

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
          {requirements.map((text) => (
            <li className="checklist__item" data-state="pending" key={text}>
              <span className="checklist__icon" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </div>

      <button type="button" className="btn btn--primary btn--block">
        <ShieldCheckIcon width={18} height={18} />
        Check password
      </button>
    </div>
  )
}

export default PasswordChecker
