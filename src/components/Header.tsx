import { GithubIcon, LockIcon } from './Icons'
import './Header.css'

export const REPO_URL =
  'https://github.com/jOstin-7/Password-Generator-and-Password-Checker'

function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="brand" href="/" aria-label="PassForge home">
          <span className="brand__mark">
            <LockIcon width={18} height={18} />
          </span>
          <span className="brand__name">PassForge</span>
        </a>

        <div className="site-header__actions">
          <span className="badge">
            <span className="badge__dot" aria-hidden="true" />
            Free &amp; private
          </span>
          <a
            className="header-link"
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
          >
            <GithubIcon width={18} height={18} />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </header>
  )
}

export default Header
