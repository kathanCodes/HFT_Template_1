import { useCallback, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV } from '../content'
import useDialog from '../hooks/useDialog'
import './Navigation.css'

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const close = useCallback(() => setIsOpen(false), [])
  const dialogRef = useDialog(isOpen, close)

  return (
    <>
      <button
        type="button"
        className="nav-trigger"
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls="site-menu"
      >
        <Menu size={32} aria-hidden="true" />
      </button>

      <div
        className={`nav-overlay ${isOpen ? 'active' : ''}`}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!isOpen}
        ref={dialogRef}
      >
        <button type="button" className="nav-trigger nav-close" onClick={close} aria-label="Close menu" data-autofocus>
          <X size={32} aria-hidden="true" />
        </button>
        <nav className="nav-menu" aria-label="Primary">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="nav-link" onClick={close}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  )
}

export default Navigation
