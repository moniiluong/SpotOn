import styles from './About.module.css'

export default function About() {
  return (
    <section className={styles.section} id="about">
      <div className={styles.inner}>
        <div className={styles.media}>
          <img
            className={styles.photoLarge}
            src="/picture/picture 1.png"
            alt="Study spot 1"
          />
          <img
            className={styles.photoSmall}
            src="/picture/picture.jpg"
            alt="Study spot 2"
          />
          <img
            className={styles.photoWide}
            src="/picture/image 3.png"
            alt="Study spot 3"
          />
        </div>
        <div className={styles.content}>
          <div className={styles.eyebrow}>
            <span>What we do?</span>
            <span className={styles.arrow} aria-hidden="true" />
          </div>
          <h2>
            <strong>We Help Students</strong>
            <br />
            Find Space Faster
          </h2>
          <div className={styles.pills}>
            <span>Save time between classes</span>
            <span>See what is open right now</span>
          </div>
          <p>
            SpotOn was built with <strong>one simple goal:</strong> help students spend less
            time walking around campus looking for a seat and more time actually studying.
            Instead of guessing which library floor, lounge, or study room might be open,
            students can check live crowd reports and head straight to a spot that fits
            their needs.
          </p>
        </div>
      </div>
      <div className={styles.story}>
        <div className={styles.storyInner}>
          <div className={styles.eyebrowLight}>
            <span>Who we are?</span>
            <span className={styles.arrowLight} aria-hidden="true" />
          </div>
          <p>
            We are a team of three students studying Computer Science and Finance @ CWRU.
            Originally from Vietnam, we experienced firsthand how challenging it can be
            to adjust to a new campus and a new academic environment. When we kept running
            into the same problem of struggling to find open study spaces, we decided to
            build <span className={styles.brand}>SpotOn</span> to help other students avoid
            that frustration and feel more at home on campus.
          </p>
        </div>
      </div>
      <div className={styles.privacy}>
        <div className={styles.privacyInner}>
          <div className={styles.eyebrow}>
            <span>Privacy</span>
            <span className={styles.arrow} aria-hidden="true" />
          </div>
          <h3>Students should not have to trade privacy for convenience.</h3>
          <p>
            SpotOn is designed around voluntary study-spot check-ins, not continuous
            location tracking. The goal is to share whether a space feels open or crowded,
            without collecting a student’s movement history across campus.
          </p>
          <ul className={styles.privacyList}>
            <li>No continuous GPS or background location tracking.</li>
            <li>Check-ins are voluntary and tied to a study spot, not a travel history.</li>
            <li>Crowd reports are short-lived and only used to show current availability.</li>
            <li>The product promise is simple: useful campus info with minimal personal data.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
