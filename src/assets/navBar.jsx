import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import styles from './navBar.module.css'

export default function NavBar() {
  const [activeSection, setActiveSection] = useState('home')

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

  function handleHomeClick() {
    const section = document.getElementById('home')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
      return
    }

    window.location.hash = '/'
    setTimeout(() => {
      const target = document.getElementById('home')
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

  useEffect(() => {
    const ids = ['home', 'purpose', 'about']

    function updateActive() {
      const scrollPosition = window.scrollY + 140
      let current = 'home'

      ids.forEach((id) => {
        const section = document.getElementById(id)
        if (!section) {
          return
        }

        const top = section.getBoundingClientRect().top + window.scrollY
        if (scrollPosition >= top) {
          current = id
        }
      })

      setActiveSection(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)

    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  return (
    <nav className={styles.nav}>
      <div className={styles.brand}>
        <img src="/picture/spoton.png" alt="SpotOn" />
      </div>
      <div className={styles.links}>
        <button
          className={`${styles.link} ${activeSection === 'home' ? styles.active : ''}`}
          type="button"
          onClick={handleHomeClick}
        >
          Home
        </button>
        <button
          className={`${styles.link} ${activeSection === 'purpose' ? styles.active : ''}`}
          type="button"
          onClick={handlePurposeClick}
        >
          Purpose
        </button>
        <button
          className={`${styles.link} ${activeSection === 'about' ? styles.active : ''}`}
          type="button"
          onClick={handleAboutClick}
        >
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
