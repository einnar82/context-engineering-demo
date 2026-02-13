import { callClaude, extractText } from '../api/claude'
import { knowledgeBase } from '../config/knowledgeBase'

export default function useRagDemo({ question, setLoadingLeft, setLoadingRight, setResultLeft, setResultRight }) {
  async function run() {
    setLoadingLeft(true)
    setLoadingRight(true)
    const [leftRes, rightRes] = await Promise.allSettled([
      callClaude([{ role: 'user', content: question }]),
      callClaude([
        {
          role: 'user',
          content: `Use the following company policy document to answer the question.\n\n<document>\n${knowledgeBase}\n</document>\n\nQuestion: ${question}`,
        },
      ]),
    ])
    setLoadingLeft(false)
    setLoadingRight(false)
    setResultLeft(
      leftRes.status === 'fulfilled'
        ? { text: extractText(leftRes.value) }
        : { error: leftRes.reason?.message }
    )
    setResultRight(
      rightRes.status === 'fulfilled'
        ? { text: extractText(rightRes.value) }
        : { error: rightRes.reason?.message }
    )
  }

  return { run }
}
