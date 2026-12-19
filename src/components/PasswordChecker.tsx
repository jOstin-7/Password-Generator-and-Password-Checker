import { useRef, useState } from 'react'
import { EyeIcon, ListIcon, ShieldCheckIcon } from './Icons'
import CommonPasswordsDialog from './CommonPasswordsDialog'
import StrengthMeter from './StrengthMeter'
import { analyzePassword } from '../lib/checkPassword'
import { usePasswordDictionary } from '../lib/usePasswordDictionary'
import {
  btnBlock,
  btnPrimary,
  btnSecondary,
  hint,
  iconBtnDefault,
  label,
  outputBox,
  outputInput,
} from './ui'

// data-state drives the colors: pending | met | unmet
const checkItem = 'group flex items-center gap-2.5 text-sm'
const checkDot =
  "relative size-5 flex-none rounded-full border-2 border-slate-300 transition-colors group-data-[state=met]:border-emerald-600 group-data-[state=met]:bg-emerald-600 group-data-[state=unmet]:border-red-600 group-data-[state=met]:after:absolute group-data-[state=met]:after:top-[3px] group-data-[state=met]:after:left-[6px] group-data-[state=met]:after:h-2 group-data-[state=met]:after:w-1 group-data-[state=met]:after:rotate-45 group-data-[state=met]:after:border-r-2 group-data-[state=met]:after:border-b-2 group-data-[state=met]:after:border-white group-data-[state=met]:after:content-[''] dark:border-slate-700 dark:group-data-[state=met]:border-emerald-500 dark:group-data-[state=met]:bg-emerald-500 dark:group-data-[state=unmet]:border-red-400"

function PasswordChecker() {
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const [showCommon, setShowCommon] = useState(false)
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
    <div className="grid grid-cols-1 gap-5">
      {/* Input */}
      <div className="grid grid-cols-1 gap-2">
        <label className={label} htmlFor="check-password">
          Enter a password to check
        </label>
        <div className={outputBox}>
          <input
            id="check-password"
            className={outputInput}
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
          <button
            type="button"
            className={iconBtnDefault}
            aria-label="Show or hide password"
            aria-pressed={visible}
            onClick={() => setVisible((v) => !v)}
          >
            <EyeIcon />
          </button>
        </div>
        <p className={hint}>
          Your password is analysed in your browser and is never sent anywhere.
          {!dictionary && ' Loading the common-password list…'}
        </p>
      </div>

      {/* Result */}
      <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
        <StrengthMeter level={analysis.level} label={analysis.label} />

        <dl className="m-0 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              className="rounded-lg border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900"
              key={stat.label}
            >
              <dt className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
                {stat.label}
              </dt>
              <dd className="mt-1 font-mono text-lg font-semibold text-slate-900 dark:text-slate-100">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Requirements */}
      <div className="grid grid-cols-1 gap-2.5">
        <h3 className={label}>What makes a strong password</h3>
        <ul className="grid grid-cols-1 gap-x-5 gap-y-2.5 sm:grid-cols-2">
          {analysis.requirements.map(({ text, met }) => (
            <li
              className={checkItem}
              data-state={!hasInput ? 'pending' : met ? 'met' : 'unmet'}
              key={text}
            >
              <span className={checkDot} aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </div>

      {hasInput && analysis.findings.length > 0 && (
        <div className="grid grid-cols-1 gap-2.5">
          <h3 className={label}>Warnings</h3>
          <ul className="grid grid-cols-1 gap-x-5 gap-y-2.5 sm:grid-cols-2">
            {analysis.findings.map((text) => (
              <li className={checkItem} data-state="unmet" key={text}>
                <span className={checkDot} aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        type="button"
        className={`${btnSecondary} ${btnBlock}`}
        onClick={() => setShowCommon(true)}
      >
        <ListIcon width={18} height={18} />
        View most common passwords
      </button>

      <button
        type="button"
        className={`${btnPrimary} ${btnBlock}`}
        onClick={() => inputRef.current?.focus()}
      >
        <ShieldCheckIcon width={18} height={18} />
        Check password
      </button>

      <CommonPasswordsDialog open={showCommon} onClose={() => setShowCommon(false)} />
    </div>
  )
}

export default PasswordChecker
