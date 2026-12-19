import { useDeferredValue, useEffect, useId, useMemo, useRef, useState } from 'react'
import { CloseIcon, SearchIcon } from './Icons'
import { usePasswordDictionary } from '../lib/usePasswordDictionary'
import { btnSecondary, iconBtnDefault, inputFocus, inputSurface } from './ui'

const PAGE_SIZE = 50

type Props = {
  open: boolean
  onClose: () => void
}

/**
 * Modal browser for the NCSC "most used passwords" list the checker compares
 * against. The list has ~98k entries, so it is searchable and paged instead of
 * rendered in one go. It is the same local data the checker already uses; nothing
 * is requested from a server.
 */
function CommonPasswordsDialog({ open, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  // Keep the page behind the modal from scrolling.
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className="m-auto w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 text-slate-600 backdrop:bg-slate-950/60 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
      onClose={onClose}
      onClick={(e) => {
        // A click on the backdrop lands on the <dialog> itself.
        if (e.target === e.currentTarget) onClose()
      }}
    >
      {open && <DialogBody titleId={titleId} onClose={onClose} />}
    </dialog>
  )
}

function DialogBody({ titleId, onClose }: { titleId: string; onClose: () => void }) {
  const dictionary = usePasswordDictionary()
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(0)
  const deferredQuery = useDeferredValue(query)

  // Map iteration order is insertion order, which is rank order.
  const entries = useMemo(
    () => (dictionary ? Array.from(dictionary) : ([] as [string, number][])),
    [dictionary],
  )

  const needle = deferredQuery.trim().toLowerCase()
  const matches = useMemo(
    () => (needle ? entries.filter(([word]) => word.includes(needle)) : entries),
    [entries, needle],
  )

  const pageCount = Math.max(1, Math.ceil(matches.length / PAGE_SIZE))
  const current = Math.min(page, pageCount - 1)
  const start = current * PAGE_SIZE
  const rows = matches.slice(start, start + PAGE_SIZE)
  const fmt = (n: number) => n.toLocaleString()

  return (
    <div className="flex h-[85vh] max-h-[40rem] flex-col">
      <header className="flex items-start justify-between gap-4 border-b border-slate-200 p-4 sm:p-5 dark:border-slate-800">
        <div>
          <h2 id={titleId} className="text-xl">
            Most common passwords
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            From the NCSC &ldquo;most used passwords&rdquo; list, most common first. If
            yours is here, change it. The list comes from real breaches, so it includes
            some crude entries.
          </p>
        </div>
        <button
          type="button"
          className={iconBtnDefault}
          aria-label="Close"
          onClick={onClose}
        >
          <CloseIcon />
        </button>
      </header>

      <div className="border-b border-slate-200 p-4 sm:px-5 dark:border-slate-800">
        <label className="sr-only" htmlFor="common-search">
          Search the list
        </label>
        <div className="relative">
          <SearchIcon
            width={16}
            height={16}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-500 dark:text-slate-400"
          />
          <input
            id="common-search"
            className={`w-full py-2.5 pr-3.5 pl-10 text-sm placeholder:text-slate-500 dark:placeholder:text-slate-400 ${inputSurface} ${inputFocus}`}
            type="search"
            placeholder="Search the list, e.g. qwerty"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setPage(0)
            }}
          />
        </div>
        <p
          className="mt-2 text-xs text-slate-500 dark:text-slate-400"
          role="status"
          aria-live="polite"
        >
          {!dictionary
            ? 'Loading the list…'
            : matches.length === 0
              ? 'No matches'
              : `Showing ${fmt(start + 1)}–${fmt(start + rows.length)} of ${fmt(matches.length)}${needle ? ' matches' : ' passwords'}`}
        </p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-2 sm:px-5">
        {rows.length > 0 ? (
          <ul className="sm:columns-2 sm:gap-x-8" aria-label="Common passwords">
            {rows.map(([word, rank]) => (
              <li
                key={word}
                className="flex break-inside-avoid items-baseline gap-3 border-b border-slate-200 py-1.5 text-sm dark:border-slate-800"
              >
                <span className="w-14 flex-none text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  #{fmt(rank)}
                </span>
                <span className="min-w-0 font-mono break-all text-slate-900 dark:text-slate-100">
                  {word}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
            {dictionary ? 'No passwords match your search.' : 'Loading the list…'}
          </p>
        )}
      </div>

      <footer className="flex items-center justify-between gap-3 border-t border-slate-200 p-4 sm:px-5 dark:border-slate-800">
        <button
          type="button"
          className={btnSecondary}
          disabled={current === 0}
          onClick={() => setPage(current - 1)}
        >
          Previous
        </button>
        <span className="text-sm text-slate-500 tabular-nums dark:text-slate-400">
          Page {fmt(current + 1)} of {fmt(pageCount)}
        </span>
        <button
          type="button"
          className={btnSecondary}
          disabled={current >= pageCount - 1}
          onClick={() => setPage(current + 1)}
        >
          Next
        </button>
      </footer>
    </div>
  )
}

export default CommonPasswordsDialog
