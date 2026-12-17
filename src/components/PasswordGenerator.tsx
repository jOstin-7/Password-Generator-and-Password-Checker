import { useState } from 'react'
import type { FormEvent } from 'react'
import { CloseIcon, CopyIcon, PlusIcon, RefreshIcon } from './Icons'
import StrengthMeter from './StrengthMeter'
import { generatePassword, MAX_LENGTH, MIN_LENGTH } from '../lib/generatePassword'
import type { GeneratorOptions } from '../lib/generatePassword'
import { analyzePassword } from '../lib/checkPassword'
import { usePasswordDictionary } from '../lib/usePasswordDictionary'
import './PasswordGenerator.css'

type CharKey = 'uppercase' | 'lowercase' | 'numbers' | 'symbols'

const characterOptions: { id: string; key: CharKey; label: string; example: string }[] = [
  { id: 'opt-upper', key: 'uppercase', label: 'Uppercase letters', example: 'A–Z' },
  { id: 'opt-lower', key: 'lowercase', label: 'Lowercase letters', example: 'a–z' },
  { id: 'opt-numbers', key: 'numbers', label: 'Numbers', example: '0–9' },
  { id: 'opt-special', key: 'symbols', label: 'Special characters', example: '!@#$%' },
]

const DEFAULT_LENGTH = 16

function build(options: GeneratorOptions): { password: string; error: string } {
  try {
    return { password: generatePassword(options), error: '' }
  } catch (e) {
    return { password: '', error: e instanceof Error ? e.message : 'Could not generate.' }
  }
}

function PasswordGenerator() {
  const [length, setLength] = useState(DEFAULT_LENGTH)
  const [types, setTypes] = useState<Record<CharKey, boolean>>({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  })
  const [keywords, setKeywords] = useState<string[]>([])
  const [keywordDraft, setKeywordDraft] = useState('')
  const [copied, setCopied] = useState(false)
  const [result, setResult] = useState(() =>
    build({ length: DEFAULT_LENGTH, uppercase: true, lowercase: true, numbers: true, symbols: true }),
  )

  const regenerate = (next?: Partial<GeneratorOptions>) => {
    setResult(build({ length, ...types, keywords, ...next }))
    setCopied(false)
  }

  const onLength = (value: number) => {
    setLength(value)
    regenerate({ length: value })
  }

  const onToggle = (key: CharKey) => {
    const next = { ...types, [key]: !types[key] }
    setTypes(next)
    regenerate(next)
  }

  const addKeyword = (e?: FormEvent) => {
    e?.preventDefault()
    const word = keywordDraft.replace(/\s+/g, '')
    if (!word || keywords.some((k) => k.toLowerCase() === word.toLowerCase())) {
      setKeywordDraft('')
      return
    }
    const next = [...keywords, word]
    setKeywords(next)
    setKeywordDraft('')
    regenerate({ keywords: next })
  }

  const removeKeyword = (word: string) => {
    const next = keywords.filter((k) => k !== word)
    setKeywords(next)
    regenerate({ keywords: next })
  }

  const copy = async () => {
    if (!result.password) return
    try {
      await navigator.clipboard.writeText(result.password)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }

  const dictionary = usePasswordDictionary()
  const analysis = analyzePassword(result.password, dictionary ?? undefined)
  const usedKeywords = keywords.filter((k) => result.password.toLowerCase().includes(k.toLowerCase()))
  const skipped = keywords.filter((k) => !usedKeywords.includes(k))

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
            value={result.password}
            placeholder={result.error}
          />
          <button type="button" className="icon-btn" aria-label="Generate a new password" onClick={() => regenerate()}>
            <RefreshIcon />
          </button>
          <button type="button" className="icon-btn icon-btn--primary" aria-label={copied ? 'Copied' : 'Copy password'} title={copied ? 'Copied!' : 'Copy'} onClick={copy}>
            <CopyIcon />
          </button>
        </div>
        <StrengthMeter level={analysis.level} label={result.error ? 'Select a character type' : analysis.label} />
      </div>

      {/* Length */}
      <div className="field">
        <div className="field__row">
          <label className="field__label" htmlFor="password-length">
            Password length
          </label>
          <output className="length-value" htmlFor="password-length">
            {length}
          </output>
        </div>
        <input
          id="password-length"
          className="range"
          type="range"
          min={MIN_LENGTH}
          max={MAX_LENGTH}
          value={length}
          onChange={(e) => onLength(Number(e.target.value))}
        />
        <div className="range__scale" aria-hidden="true">
          <span>{MIN_LENGTH}</span>
          <span>{MAX_LENGTH}</span>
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
                checked={types[option.key]}
                onChange={() => onToggle(option.key)}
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
        <form className="keyword-input" onSubmit={addKeyword}>
          <input
            id="keyword-input"
            className="text-input"
            type="text"
            placeholder="Add a word to include, e.g. coffee"
            autoComplete="off"
            value={keywordDraft}
            onChange={(e) => setKeywordDraft(e.target.value)}
          />
          <button type="submit" className="btn btn--secondary">
            <PlusIcon width={16} height={16} />
            Add
          </button>
        </form>
        <ul className="chips" aria-label="Added keywords">
          {keywords.map((word) => (
            <li className="chip" key={word}>
              {word}
              <button type="button" className="chip__remove" aria-label={`Remove ${word}`} onClick={() => removeKeyword(word)}>
                <CloseIcon width={14} height={14} />
              </button>
            </li>
          ))}
        </ul>
        <p className="field__hint">
          Keywords are woven into your password so it&rsquo;s easier for you to
          remember.
          {skipped.length > 0 && ` Not enough room for: ${skipped.join(', ')}. Increase the length.`}
        </p>
      </div>

      <button type="button" className="btn btn--primary btn--block" onClick={() => regenerate()}>
        <RefreshIcon width={18} height={18} />
        Generate password
      </button>
    </div>
  )
}

export default PasswordGenerator
