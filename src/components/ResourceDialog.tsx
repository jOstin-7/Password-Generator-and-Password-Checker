import { useEffect, useId, useRef } from 'react'
import { CloseIcon } from './Icons'
import { FAQ, TIPS } from '../data/resources'
import type { ResourceKey } from '../data/resources'
import { btnSecondary, iconBtnDefault } from './ui'

type Props = {
  /** Which document to show, or null when the modal is closed. */
  doc: ResourceKey | null
  onClose: () => void
  /** Lets the reader jump between Password tips and the FAQ without closing the modal. */
  onSwitch: (doc: ResourceKey) => void
}

const OTHER: Record<ResourceKey, ResourceKey> = { tips: 'faq', faq: 'tips' }
const TITLES: Record<ResourceKey, string> = { tips: TIPS.title, faq: FAQ.title }
const SWITCH_LABELS: Record<ResourceKey, string> = { tips: 'Password tips', faq: 'FAQ' }

/**
 * Modal for the Password tips and FAQ. Built on the native <dialog> element, so
 * focus is trapped, Escape closes it and the page behind is inert. The wording
 * lives in src/data/resources.ts.
 */
function ResourceDialog({ doc, onClose, onSwitch }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const open = doc !== null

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
      {doc && (
        <DialogBody key={doc} doc={doc} titleId={titleId} onClose={onClose} onSwitch={onSwitch} />
      )}
    </dialog>
  )
}

function DialogBody({
  doc,
  titleId,
  onClose,
  onSwitch,
}: {
  doc: ResourceKey
  titleId: string
  onClose: () => void
  onSwitch: (doc: ResourceKey) => void
}) {
  const content = doc === 'tips' ? TIPS : FAQ
  const other = OTHER[doc]

  return (
    <div className="flex h-[85vh] max-h-[40rem] flex-col">
      <header className="flex items-start justify-between gap-4 border-b border-slate-200 p-4 sm:p-5 dark:border-slate-800">
        <div>
          <h2 id={titleId} className="text-xl">
            {TITLES[doc]}
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{content.intro}</p>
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

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-5" tabIndex={0}>
        {doc === 'tips' ? <Tips /> : <Faq />}
      </div>

      <footer className="flex items-center justify-between gap-3 border-t border-slate-200 p-4 sm:px-5 dark:border-slate-800">
        <button type="button" className={btnSecondary} onClick={() => onSwitch(other)}>
          {SWITCH_LABELS[other]}
        </button>
        <button type="button" className={btnSecondary} onClick={onClose}>
          Close
        </button>
      </footer>
    </div>
  )
}

function Tips() {
  return (
    <>
      {TIPS.sections.map((section, i) => (
        <section key={section.heading} className={i === 0 ? '' : 'mt-5'}>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {section.heading}
          </h3>
          {'paragraphs' in section &&
            section.paragraphs?.map((text) => (
              <p key={text} className="mt-1.5 text-sm leading-relaxed">
                {text}
              </p>
            ))}
          {'bullets' in section && section.bullets && (
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed">
              {section.bullets.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </>
  )
}

function Faq() {
  return (
    <div className="divide-y divide-slate-200 dark:divide-slate-800">
      {FAQ.items.map((item) => (
        <details key={item.question} className="group py-3 first:pt-0">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-sm font-semibold text-slate-900 marker:hidden dark:text-slate-100 [&::-webkit-details-marker]:hidden">
            {item.question}
            <span
              aria-hidden="true"
              className="mt-0.5 flex-none text-slate-500 transition-transform group-open:rotate-45 dark:text-slate-400"
            >
              +
            </span>
          </summary>
          <div className="mt-2 space-y-2 text-sm leading-relaxed">
            {item.answer.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </details>
      ))}
    </div>
  )
}

export default ResourceDialog
