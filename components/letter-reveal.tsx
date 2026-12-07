import type { CSSProperties } from "react"

export function LetterReveal({ text, delay = 0, stagger = 30 }: { text: string; delay?: number; stagger?: number }) {
  let position = 0

  return (
    <span className="letter-reveal">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, wordIndex) => {
          const letters = Array.from(word).map((letter, letterIndex) => (
            <span
              key={letterIndex}
              className="hero-letter"
              style={{ "--letter-delay": `${delay + position++ * stagger}ms` } as CSSProperties}
            >{letter}</span>
          ))
          position++
          return <span key={wordIndex}>{wordIndex > 0 && " "}<span className="letter-word">{letters}</span></span>
        })}
      </span>
    </span>
  )
}
