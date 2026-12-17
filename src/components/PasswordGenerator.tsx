import { CloseIcon, CopyIcon, PlusIcon, RefreshIcon } from './Icons'
import StrengthMeter from './StrengthMeter'
import './PasswordGenerator.css'

const characterOptions = [
  { id: 'opt-upper', label: 'Uppercase letters', example: 'A–Z', checked: true },
  { id: 'opt-lower', label: 'Lowercase letters', example: 'a–z', checked: true },
  { id: 'opt-numbers', label: 'Numbers', example: '0–9', checked: true },
  { id: 'opt-special', label: 'Special characters', example: '!@#$%', checked: true },
]

// Placeholder content – replaced by real state once the logic is added.
const sampleKeywords = ['sunrise', 'tokyo']

function PasswordGenerator() {
  return (
    <div className="generator">
      {/* Output */}
      <div className="field">
        <label className="field__label" htmlFor="generated-password">
          Your new password
        </label>
        <div className="output">
          <input
            id="generated-password"
            className="output__input"
            type="text"
            readOnly
            spellCheck={false}
            autoComplete="off"
            value="Tq7#mVx2!kR9pLz4"
          />
          <button type="button" className="icon-btn" aria-label="Generate a new password">
            <RefreshIcon />
          </button>
          <button type="button" className="icon-btn icon-btn--primary" aria-label="Copy password">
            <CopyIcon />
          </button>
        </div>
        <StrengthMeter level={4} label="Very strong" />
      </div>

      {/* Length */}
      <div className="field">
        <div className="field__row">
          <label className="field__label" htmlFor="password-length">
            Password length
          </label>
          <output className="length-value" htmlFor="password-length">
            16
          </output>
        </div>
        <input
          id="password-length"
          className="range"
          type="range"
          min={8}
          max={64}
          defaultValue={16}
        />
        <div className="range__scale" aria-hidden="true">
          <span>8</span>
          <span>64</span>
        </div>
      </div>

      {/* Character types */}
      <fieldset className="fieldset">
        <legend className="field__label">Include characters</legend>
        <div className="options">
          {characterOptions.map((option) => (
            <label className="option" htmlFor={option.id} key={option.id}>
              <input
                id={option.id}
                className="option__input"
                type="checkbox"
                defaultChecked={option.checked}
              />
              <span className="option__text">
                <span className="option__title">{option.label}</span>
                <span className="option__example">{option.example}</span>
              </span>
              <span className="switch" aria-hidden="true" />
            </label>
          ))}
        </div>
      </fieldset>

      {/* Keywords */}
      <div className="field">
        <label className="field__label" htmlFor="keyword-input">
          Keywords <span className="field__optional">(optional)</span>
        </label>
        <div className="keyword-input">
          <input
            id="keyword-input"
            className="text-input"
            type="text"
            placeholder="Add a word to include, e.g. coffee"
            autoComplete="off"
          />
          <button type="button" className="btn btn--secondary">
            <PlusIcon width={16} height={16} />
            Add
          </button>
        </div>
        <ul className="chips" aria-label="Added keywords">
          {sampleKeywords.map((word) => (
            <li className="chip" key={word}>
              {word}
              <button type="button" className="chip__remove" aria-label={`Remove ${word}`}>
                <CloseIcon width={14} height={14} />
              </button>
            </li>
          ))}
        </ul>
        <p className="field__hint">
          Keywords are woven into your password so it&rsquo;s easier for you to
          remember.
        </p>
      </div>

      <button type="button" className="btn btn--primary btn--block">
        <RefreshIcon width={18} height={18} />
        Generate password
      </button>
    </div>
  )
}

export default PasswordGenerator
