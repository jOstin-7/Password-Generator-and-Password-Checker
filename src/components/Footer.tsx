import { GithubIcon, LockIcon } from './Icons'
import { REPO_URL } from './Header'
import './Footer.css'

const columns = [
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
      { label: 'Password tips', href: '#' },
      { label: 'FAQ', href: '#' },
      { label: 'Source code', href: REPO_URL },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy policy', href: '#' },
      { label: 'Terms of use', href: '#' },
    ],
  },
]

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__about">
            <a className="brand brand--footer" href="/" aria-label="PassForge home">
              <span className="brand__mark">
                <LockIcon width={18} height={18} />
              </span>
              <span className="brand__name">PassForge</span>
            </a>
            <p>
              Create strong, customizable passwords and see how well your
              existing ones hold up. Built to be simple, fast and private.
            </p>
          </div>

          <nav className="site-footer__nav" aria-label="Footer">
            {columns.map((column) => (
              <div className="footer-col" key={column.title}>
                <h2 className="footer-col__title">{column.title}</h2>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="site-footer__bottom">
          <p>&copy; {new Date().getFullYear()} PassForge. All rights reserved.</p>
          <p className="site-footer__note">
            Never reuse a password across sites &mdash; use a password manager.
          </p>
          <a
            className="site-footer__social"
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="PassForge on GitHub"
          >
            <GithubIcon width={18} height={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
