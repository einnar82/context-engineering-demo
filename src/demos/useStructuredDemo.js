import { callOpenAI, extractText } from '../api/openai'

const SYSTEM_PROMPT = `You must respond ONLY with valid JSON matching this exact schema. No markdown, no explanation, no code fences — just the raw JSON object:
{
  "languages": [
    {
      "rank": 1,
      "name": "string",
      "reason": "string (1 sentence)",
      "difficulty": "Easy | Medium | Hard",
      "best_for": "string (1 sentence)"
    }
  ]
}`

export default function useStructuredDemo({ question, setLoadingLeft, setLoadingRight, setResultLeft, setResultRight }) {
  async function run() {
    setLoadingLeft(true)
    setLoadingRight(true)
    const [leftRes, rightRes] = await Promise.allSettled([
      callOpenAI([{ role: 'user', content: question }]),
      callOpenAI([{ role: 'user', content: question }], { system: SYSTEM_PROMPT }),
    ])
    setLoadingLeft(false)
    setLoadingRight(false)

    setResultLeft(
      leftRes.status === 'fulfilled'
        ? { text: extractText(leftRes.value) }
        : { error: leftRes.reason?.message }
    )

    if (rightRes.status === 'fulfilled') {
      const raw = extractText(rightRes.value)
      try {
        const cleaned = raw.replace(/```json?\n?/g, '').replace(/```/g, '').trim()
        setResultRight({ json: JSON.parse(cleaned) })
      } catch (e) {
        setResultRight({ text: raw, parseError: e.message })
      }
    } else {
      setResultRight({ error: rightRes.reason?.message })
    }
  }

  return { run }
}
