import { useState } from 'react'
import { GithubIcon } from './Icons'
import { Brand, REPO_URL } from './Header'
import LegalDialog from './LegalDialog'
import ResourceDialog from './ResourceDialog'
import type { LegalKey } from '../data/legal'
import type { ResourceKey } from '../data/resources'

const currentYear = new Date().getFullYear()

type FooterLink = { label: string; href?: string; legal?: LegalKey; resource?: ResourceKey }

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Tools',
    links: [
      { label: 'Password generator', href: '#tools' },
      { label: 'Password checker', href: '#tools' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Password tips', resource: 'tips' },
      { label: 'FAQ', resource: 'faq' },
      { label: 'Source code', href: REPO_URL },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy policy', legal: 'privacy' },
      { label: 'Terms of use', legal: 'terms' },
    ],
  },
]

const linkClass = 'text-sm transition-colors hover:text-slate-100'

function Footer() {
  const [legal, setLegal] = useState<LegalKey | null>(null)
  const [resource, setResource] = useState<ResourceKey | null>(null)

  return (
    <footer className="mt-10 bg-slate-900 text-slate-400">
      <div className="mx-auto max-w-5xl px-4 pt-8 pb-5 sm:px-6">
        <div className="grid gap-8 border-b border-slate-800 pb-6 md:grid-cols-[1.4fr_2fr] md:gap-12">
          <div className="max-w-sm">
            <div className="mb-3">
              <Brand footer />
            </div>
            <p className="text-sm">
              Create strong, customizable passwords and see how well your
              existing ones hold up. Built to be simple, fast and private.
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-6 sm:grid-cols-3" aria-label="Footer">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="mb-2.5 text-xs font-semibold tracking-wider text-slate-100 uppercase">
                  {column.title}
                </h2>
                <ul className="grid gap-2">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.legal || link.resource ? (
                        <button
                          type="button"
                          className={`${linkClass} cursor-pointer text-left`}
                          onClick={() =>
                            link.legal ? setLegal(link.legal) : setResource(link.resource ?? null)
                          }
                        >
                          {link.label}
                        </button>
                      ) : (
                        <a className={linkClass} href={link.href}>
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-start gap-3 pt-4 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <p>&copy; {currentYear} PassForge. All rights reserved.</p>
          <p className="sm:flex-1 sm:text-center">
            Never reuse a password across sites &mdash; use a password manager.
          </p>
          <a
            className="grid size-9 place-items-center rounded-lg border border-slate-800 transition-colors hover:border-slate-400 hover:text-slate-100"
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="PassForge on GitHub"
          >
            <GithubIcon width={18} height={18} />
          </a>
        </div>
      </div>

      <LegalDialog doc={legal} onClose={() => setLegal(null)} onSwitch={setLegal} />
      <ResourceDialog doc={resource} onClose={() => setResource(null)} onSwitch={setResource} />
    </footer>
  )
}

export default Footer
