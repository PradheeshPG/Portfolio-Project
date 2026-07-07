import { useEffect, useState } from 'react'

export function useTypewriter(
  words: string[],
  typeSpeed = 70,
  deleteSpeed = 38,
  holdTime = 1700,
) {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[index % words.length]
    let timer: number | undefined

    if (!deleting && text === word) {
      timer = window.setTimeout(() => setDeleting(true), holdTime)
    } else if (deleting && text === '') {
      setDeleting(false)
      setIndex((i) => (i + 1) % words.length)
    } else {
      timer = window.setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? deleteSpeed : typeSpeed,
      )
    }

    return () => {
      if (timer !== undefined) window.clearTimeout(timer)
    }
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, holdTime])

  return text
}
