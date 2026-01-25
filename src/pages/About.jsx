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
            <strong>We Recommend</strong>
            <br />
            The Best Study Spots
          </h2>
          <div className={styles.pills}>
            <span>Based on preference</span>
            <span>Based on availability</span>
          </div>
          <p>
            SpotOn was built with <strong>one simple goal:</strong> to make campus life work
            better for students. We believe that finding a place to focus shouldn’t take
            time away from learning. Our project is about reducing friction in everyday
            student routines and helping people spend their energy where it matters most.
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
    </section>
  )
}
