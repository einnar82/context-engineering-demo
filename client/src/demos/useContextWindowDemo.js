import { useState } from 'react'
import { callOpenAI, extractText, countTokensApprox } from '../api/openai'
import { simulatedHistory } from '../config/simulatedHistory'

export default function useContextWindowDemo({ question, setLoadingLeft, setLoadingRight, setResultLeft, setResultRight }) {
  const [contextSummary, setContextSummary] = useState('')
  const [tokenCountWithout, setTokenCountWithout] = useState(0)
  const [tokenCountWith, setTokenCountWith] = useState(0)

  async function run() {
    setLoadingLeft(true)
    setLoadingRight(true)
    setContextSummary('')

    const fullMessages = [...simulatedHistory, { role: 'user', content: question }]
    setTokenCountWithout(countTokensApprox(fullMessages))

    // Right: summarize history first, then query with compressed context
    let rightResult = null
    try {
      const summaryRes = await callOpenAI(
        [
          {
            role: 'user',
            content: `Summarize the following conversation in 1-2 sentences, capturing only the essential points:\n\n${simulatedHistory
              .map((m) => `${m.role.toUpperCase()}: ${m.content}`)
              .join('\n\n')}`,
          },
        ],
        { max_tokens: 150 }
      )
      const summary = extractText(summaryRes)
      setContextSummary(summary)

      const compressedMessages = [
        { role: 'user', content: `[Conversation summary: ${summary}]` },
        { role: 'assistant', content: 'Understood. I have the context from our previous discussion.' },
        { role: 'user', content: question },
      ]
      setTokenCountWith(countTokensApprox(compressedMessages))

      const finalRes = await callOpenAI(compressedMessages)
      rightResult = { text: extractText(finalRes) }
    } catch (e) {
      rightResult = { error: e.message }
    }

    // Left: full history, no compression
    let leftResult = null
    try {
      const leftRes = await callOpenAI(fullMessages)
      leftResult = { text: extractText(leftRes) }
    } catch (e) {
      leftResult = { error: e.message }
    }

    setLoadingLeft(false)
    setLoadingRight(false)
    setResultLeft(leftResult)
    setResultRight(rightResult)
  }

  function reset() {
    setContextSummary('')
    setTokenCountWithout(0)
    setTokenCountWith(0)
  }

  return { run, reset, contextSummary, tokenCountWithout, tokenCountWith }
}
