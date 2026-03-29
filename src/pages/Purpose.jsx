import { useEffect, useRef, useState } from 'react'
import styles from './Purpose.module.css'

const LINES = [
  'walked from the 1st floor to the 5th floor of Fayette just to find an open study room?',
  'gone to KSL only to realize your usual study spot is already taken?',
  'wasted 20 minutes walking around campus looking for somewhere to sit and study?',
  'ended up studying in your room just to avoid the hassle of searching for a study spot?',
]

export default function Purpose({ onComplete }) {
  const sectionRef = useRef(null)
  const [visibleLines, setVisibleLines] = useState([])
  const [currentLine, setCurrentLine] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [fastForward, setFastForward] = useState(false)
  const finishedTyping = currentLine >= LINES.length && currentText === ''

  useEffect(() => {
    if (finishedTyping) {
      onComplete?.()
    }
  }, [finishedTyping, onComplete])

  useEffect(() => {
    function handleScroll() {
      const section = sectionRef.current

      if (!section || finishedTyping) {
        return
      }

      const rect = section.getBoundingClientRect()

      if (rect.top < -80) {
        setFastForward(true)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [finishedTyping])

  useEffect(() => {
    if (currentLine >= LINES.length) {
      return undefined
    }

    const line = LINES[currentLine]
    const typingDelay = fastForward ? 4 : 28
    const linePause = fastForward ? 60 : 350

    if (currentText.length < line.length) {
      const timeout = window.setTimeout(() => {
        setCurrentText(line.slice(0, currentText.length + 1))
      }, typingDelay)
      return () => window.clearTimeout(timeout)
    }

    const pause = window.setTimeout(() => {
      setVisibleLines((prev) => [...prev, line])
      setCurrentText('')
      setCurrentLine((prev) => prev + 1)
    }, linePause)

    return () => window.clearTimeout(pause)
  }, [currentLine, currentText, fastForward])

  return (
    <section ref={sectionRef} className={styles.section} id="purpose">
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
