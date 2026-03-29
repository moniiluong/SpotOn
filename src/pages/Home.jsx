import { Link } from 'react-router-dom'
import styles from './Home.module.css'
import Purpose from './Purpose.jsx'
import About from './About.jsx'
import { useState } from 'react'

export default function Home() {
  const [purposeDone, setPurposeDone] = useState(false)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: 'calc(100vh - 70px)' }}>
      <section className={styles.hero} id="home">
        <div className={styles.overlay}>
          <img
            className={styles.logo}
            src="/picture/spoton logo (1).png"
            alt="SpotOn"
          />
          <p className={styles.valueProp}>
            Find an open study spot faster with quick, anonymous check-ins from students on campus.
          </p>
          <div className={styles.actions}>
            <Link className={styles.cta} to="/login">
              Search Now
            </Link>
          </div>
          <div className={styles.marquee} aria-label="Team members">
            <div className={styles.marqueeTrack}>
              <span>Harvey Nghiem</span>
              <span>Monica Luong</span>
              <span>Mai Tran</span>
              <span aria-hidden="true">Harvey Nghiem</span>
              <span aria-hidden="true">Monica Luong</span>
              <span aria-hidden="true">Mai Tran</span>
              <span aria-hidden="true">Harvey Nghiem</span>
              <span aria-hidden="true">Monica Luong</span>
              <span aria-hidden="true">Mai Tran</span>
              <span aria-hidden="true">Harvey Nghiem</span>
              <span aria-hidden="true">Monica Luong</span>
              <span aria-hidden="true">Mai Tran</span>
              <span aria-hidden="true">Harvey Nghiem</span>
              <span aria-hidden="true">Monica Luong</span>
              <span aria-hidden="true">Mai Tran</span>
            </div>
          </div>
        </div>
      </section>
      <Purpose onComplete={() => setPurposeDone(true)} />
      {purposeDone && <About />}
    </div>
  )
}
