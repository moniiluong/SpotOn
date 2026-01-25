import { useEffect, useState } from 'react'
import styles from './Purpose.module.css'

const LINES = [
  'walked from the 1st floor to the 5th floor of Fayette just to find an open study room?',
  'gone to KSL only to realize your usual study spot is already taken?',
  'wasted 20 minutes walking around campus looking for somewhere to sit and study?',
  'ended up studying in your room just to avoid the hassle of searching for a study spot?',
]

export default function Purpose({ onComplete }) {
  const [visibleLines, setVisibleLines] = useState([])
  const [currentLine, setCurrentLine] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const finishedTyping = currentLine >= LINES.length && currentText === ''

  useEffect(() => {
    if (finishedTyping) {
      onComplete?.()
    }
  }, [finishedTyping, onComplete])

  useEffect(() => {
    if (currentLine >= LINES.length) {
      return undefined
    }

    const line = LINES[currentLine]

    if (currentText.length < line.length) {
      const timeout = window.setTimeout(() => {
        setCurrentText(line.slice(0, currentText.length + 1))
      }, 28)
      return () => window.clearTimeout(timeout)
    }

    const pause = window.setTimeout(() => {
      setVisibleLines((prev) => [...prev, line])
      setCurrentText('')
      setCurrentLine((prev) => prev + 1)
    }, 350)

    return () => window.clearTimeout(pause)
  }, [currentLine, currentText])

  return (
    <section className={styles.section} id="purpose">
      <div className={styles.inner}>
        <h2 className={styles.title}>Have you ever...</h2>
        {visibleLines.map((line) => (
          <p key={line} className={styles.typed}>
            {line}
          </p>
        ))}
        {currentLine < LINES.length && (
          <p className={styles.typed}>
            {currentText}
            <span className={styles.cursor} aria-hidden="true" />
          </p>
        )}
        {finishedTyping && (
          <div className={styles.whyBlock}>
            <h3>That's why we make</h3>
            <img src="/picture/spoton.png" alt="SpotOn" />
          </div>
        )}
      </div>
    </section>
  )
}
