import { useState, useRef } from 'react'
import { callClaude, extractText } from '../api/openai'

export default function useMemoryDemo({ question, setLoadingLeft, setLoadingRight, setResultLeft, setResultRight }) {
  const historyRef = useRef([])
  const [displayHistory, setDisplayHistory] = useState([])

  async function run() {
    setLoadingLeft(true)
    setLoadingRight(true)

    const currentHistory = historyRef.current
    const withHistory = [...currentHistory, { role: 'user', content: question }]

    const [leftRes, rightRes] = await Promise.allSettled([
      callClaude([{ role: 'user', content: question }]),
      callClaude(withHistory),
    ])

    setLoadingLeft(false)
    setLoadingRight(false)

    const rightText =
      rightRes.status === 'fulfilled' ? extractText(rightRes.value) : null

    setResultLeft(
      leftRes.status === 'fulfilled'
        ? { text: extractText(leftRes.value) }
        : { error: leftRes.reason?.message }
    )
    setResultRight(
      rightRes.status === 'fulfilled'
        ? { text: rightText }
        : { error: rightRes.reason?.message }
    )

    if (rightText) {
      const newHistory = [
        ...currentHistory,
        { role: 'user', content: question },
        { role: 'assistant', content: rightText },
      ]
      historyRef.current = newHistory
      setDisplayHistory(newHistory)
    }
  }

  // Memory history is intentionally NOT cleared on demo switch
  function reset() {}

  return { run, reset, displayHistory }
}
