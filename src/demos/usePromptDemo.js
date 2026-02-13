import { callOpenAI, extractText } from '../api/openai'

const SYSTEM_PROMPT = `You are an experienced Computer Science teacher specializing in making complex topics accessible to Filipino engineering students aged 18-22.

Your teaching style:
- Use local Filipino analogies (like jeepney, sari-sari store, etc.) when helpful
- Keep explanations under 200 words
- Use simple language, avoid heavy jargon
- Always end with a "Key Takeaway" section
- Format: short intro, 2-3 bullet points, Key Takeaway

Your audience has basic programming knowledge but no advanced CS background.`

export default function usePromptDemo({ question, setLoadingLeft, setLoadingRight, setResultLeft, setResultRight }) {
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
    setResultRight(
      rightRes.status === 'fulfilled'
        ? { text: extractText(rightRes.value) }
        : { error: rightRes.reason?.message }
    )
  }

  return { run }
}
