import { Link } from 'react-router-dom'
import styles from './navBar.module.css'

export default function NavBar() {
  function handlePurposeClick() {
    const section = document.getElementById('purpose')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
      return
    }

    window.location.hash = '/'
    setTimeout(() => {
      const target = document.getElementById('purpose')
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }, 0)
  }

  function handleAboutClick() {
    const section = document.getElementById('about')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
      return
    }

    window.location.hash = '/'
    setTimeout(() => {
      const target = document.getElementById('about')
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }, 0)
  }

  return (
    <nav className={styles.nav}>
      <div className={styles.brand}>
        <img src="/picture/spoton.png" alt="SpotOn" />
      </div>
      <div className={styles.links}>
        <Link className={styles.link} to="/">Home</Link>
        <button className={styles.link} type="button" onClick={handlePurposeClick}>
          Purpose
        </button>
        <button className={styles.link} type="button" onClick={handleAboutClick}>
          About Us
        </button>
      </div>
      <div className={styles.actions}>
        <div className={styles.avatar} aria-hidden="true">
          <span />
        </div>
        <Link className={styles.login} to="/login">Log In</Link>
      </div>
    </nav>
  )
}
