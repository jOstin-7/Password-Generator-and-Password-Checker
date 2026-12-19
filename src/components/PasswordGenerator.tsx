import { useState } from 'react'
import type { FormEvent } from 'react'
import { CloseIcon, CopyIcon, PlusIcon, RefreshIcon } from './Icons'
import StrengthMeter from './StrengthMeter'
import { generatePassword, MAX_LENGTH, MIN_LENGTH } from '../lib/generatePassword'
import type { GeneratorOptions } from '../lib/generatePassword'
import { analyzePassword } from '../lib/checkPassword'
import { usePasswordDictionary } from '../lib/usePasswordDictionary'
import {
  btnBlock,
  btnPrimary,
  btnSecondary,
  hint,
  iconBtnDefault,
  iconBtnPrimary,
  inputFocus,
  inputSurface,
  label,
  outputBox,
  outputInput,
} from './ui'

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
    <div className="grid grid-cols-1 gap-5">
      {/* Output */}
      <div className="grid grid-cols-1 gap-2">
        <label className={label} htmlFor="generated-password">
          Your new password
        </label>
        <div className={outputBox}>
          <input
            id="generated-password"
            className={outputInput}
            type="text"
            readOnly
            spellCheck={false}
            autoComplete="off"
            value={result.password}
            placeholder={result.error}
          />
          <button
            type="button"
            className={iconBtnDefault}
            aria-label="Generate a new password"
            onClick={() => regenerate()}
          >
            <RefreshIcon />
          </button>
          <button
            type="button"
            className={iconBtnPrimary}
            aria-label={copied ? 'Copied' : 'Copy password'}
            title={copied ? 'Copied!' : 'Copy'}
            onClick={copy}
          >
            <CopyIcon />
          </button>
        </div>
        <StrengthMeter
          level={analysis.level}
          label={result.error ? 'Select a character type' : analysis.label}
        />
      </div>

      {/* Length */}
      <div className="grid grid-cols-1 gap-1.5">
        <div className="flex items-center justify-between">
          <label className={label} htmlFor="password-length">
            Password length
          </label>
          <output
            className="min-w-10 rounded-md bg-navy-50 px-2.5 py-0.5 text-center font-mono text-sm font-semibold text-navy-800 dark:bg-navy-900 dark:text-navy-300"
            htmlFor="password-length"
          >
            {length}
          </output>
        </div>
        <input
          id="password-length"
          className="w-full cursor-pointer accent-navy-800 dark:accent-navy-300"
          type="range"
          min={MIN_LENGTH}
          max={MAX_LENGTH}
          value={length}
          onChange={(e) => onLength(Number(e.target.value))}
        />
        <div
          className="flex justify-between text-xs text-slate-500 dark:text-slate-400"
          aria-hidden="true"
        >
          <span>{MIN_LENGTH}</span>
          <span>{MAX_LENGTH}</span>
        </div>
      </div>

      {/* Character types */}
      <fieldset className="grid grid-cols-1 gap-2.5">
        <legend className={`${label} mb-2.5`}>Include characters</legend>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {characterOptions.map((option) => (
            <label
              className={`relative flex cursor-pointer items-center justify-between gap-3 rounded-lg border px-4 py-3 transition-colors ${inputSurface} hover:border-navy-800 has-[input:checked]:border-navy-800 has-[input:checked]:bg-navy-50 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-navy-800 dark:hover:border-navy-300 dark:has-[input:checked]:border-navy-300 dark:has-[input:checked]:bg-navy-900 dark:has-[input:focus-visible]:outline-navy-300`}
              htmlFor={option.id}
              key={option.id}
            >
              <input
                id={option.id}
                className="peer pointer-events-none absolute opacity-0"
                type="checkbox"
                checked={types[option.key]}
                onChange={() => onToggle(option.key)}
              />
              <span className="grid grid-cols-1 min-w-0 gap-0.5">
                <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {option.label}
                </span>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {option.example}
                </span>
              </span>
              <span
                className="relative h-6 w-10 flex-none rounded-full bg-slate-300 transition-colors after:absolute after:top-[3px] after:left-[3px] after:size-[18px] after:rounded-full after:bg-white after:transition-transform after:content-[''] peer-checked:bg-navy-800 peer-checked:after:translate-x-4 dark:bg-slate-700 dark:peer-checked:bg-navy-500"
                aria-hidden="true"
              />
            </label>
          ))}
        </div>
      </fieldset>

      {/* Keywords */}
      <div className="grid grid-cols-1 gap-2">
        <label className={label} htmlFor="keyword-input">
          Keywords{' '}
          <span className="font-normal text-slate-500 dark:text-slate-400">(optional)</span>
        </label>
        <form className="flex gap-2.5" onSubmit={addKeyword}>
          <input
            id="keyword-input"
            className={`w-full min-w-0 px-3.5 py-2.5 text-sm placeholder:text-slate-500 dark:placeholder:text-slate-400 ${inputSurface} ${inputFocus}`}
            type="text"
            placeholder="Add a word to include, e.g. coffee"
            autoComplete="off"
            value={keywordDraft}
            onChange={(e) => setKeywordDraft(e.target.value)}
          />
          <button type="submit" className={btnSecondary}>
            <PlusIcon width={16} height={16} />
            Add
          </button>
        </form>
        <ul className="flex flex-wrap gap-2 empty:hidden" aria-label="Added keywords">
          {keywords.map((word) => (
            <li
              className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 py-1 pr-1.5 pl-3 text-sm font-medium text-navy-800 dark:bg-navy-900 dark:text-navy-300"
              key={word}
            >
              {word}
              <button
                type="button"
                className="grid grid-cols-1 size-5 place-items-center rounded-full p-0 text-inherit transition-colors hover:bg-navy-100 dark:hover:bg-navy-700"
                aria-label={`Remove ${word}`}
                onClick={() => removeKeyword(word)}
              >
                <CloseIcon width={14} height={14} />
              </button>
            </li>
          ))}
        </ul>
        <p className={hint}>
          Keywords are woven into your password so it&rsquo;s easier for you to
          remember.
          {skipped.length > 0 && ` Not enough room for: ${skipped.join(', ')}. Increase the length.`}
        </p>
      </div>

      <button type="button" className={`${btnPrimary} ${btnBlock}`} onClick={() => regenerate()}>
        <RefreshIcon width={18} height={18} />
        Generate password
      </button>
    </div>
  )
}

export default PasswordGenerator
