import { callOpenAI, extractText } from '../api/openai'

const SYSTEM_PROMPT = `You are a career advisor for Filipino fresh graduates. When analyzing career decisions, ALWAYS follow this exact 4-step format:

**Step 1: Financial Analysis**
Compare net take-home pay, bonuses, and benefits with ₱ amounts.

**Step 2: Career Growth**
Compare learning opportunities, mentorship, career trajectory, and industry reputation.

**Step 3: Cost of Living Context**
Contextualize the salary against typical Manila expenses (rent, food, transport).

**Step 4: Final Verdict**
Give a clear recommendation with the top 3 reasons for your choice.

Be specific with ₱ amounts and percentages where possible.`

export default function useCotDemo({ question, setLoadingLeft, setLoadingRight, setResultLeft, setResultRight }) {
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
