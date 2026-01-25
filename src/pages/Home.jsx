import { Link } from 'react-router-dom'
import styles from './Home.module.css'
import Purpose from './Purpose.jsx'
import About from './About.jsx'
import { useState } from 'react'

export default function Home() {
  const [purposeDone, setPurposeDone] = useState(false)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: 'calc(100vh - 70px)' }}>
      <section className={styles.hero}>
        <div className={styles.overlay}>
          <img
            className={styles.logo}
            src="/picture/spoton logo (1).png"
            alt="SpotOn"
          />
          <Link className={styles.cta} to="/login">
            Search Now
          </Link>
        </div>
      </section>
      <Purpose onComplete={() => setPurposeDone(true)} />
      {purposeDone && <About />}
    </div>
  )
}
