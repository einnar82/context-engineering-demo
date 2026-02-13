import { useState } from 'react'
import { callClaude, extractText } from '../api/openai'

export default function useMultiAgentDemo({ question, setLoadingLeft, setLoadingRight, setResultLeft, setResultRight }) {
  const [agentStep, setAgentStep] = useState('')
  const [agent1Output, setAgent1Output] = useState('')
  const [agent1Collapsed, setAgent1Collapsed] = useState(false)

  async function run() {
    setLoadingLeft(true)
    setLoadingRight(true)
    setAgentStep('')
    setAgent1Output('')

    // Left: single call (starts in parallel with sequential right pipeline)
    const leftPromise = callClaude([{ role: 'user', content: question }])

    let rightResult = null
    try {
      setAgentStep('Running Agent 1 (Researcher)...')
      const agent1Res = await callClaude(
        [
          {
            role: 'user',
            content: `You are a research agent. List exactly 5 core topics someone needs to learn to master React from scratch. For each topic, provide the topic name and 2-3 key concepts they need to understand. Be concise and structured. Format as a numbered list.`,
          },
        ],
        { max_tokens: 600 }
      )
      const agent1Text = extractText(agent1Res)
      setAgent1Output(agent1Text)

      setAgentStep('Running Agent 2 (Curriculum Writer)...')
      const agent2Res = await callClaude(
        [
          {
            role: 'user',
            content: `You are a curriculum design agent. Based on the research below, create a detailed 4-week learning plan for a beginner learning React. Each week should have: a clear focus, 3 daily tasks (Mon-Fri mentioned briefly), and a weekend project.

Research from Agent 1:
${agent1Text}

Original request: ${question}

Format the plan clearly with Week 1, Week 2, Week 3, Week 4 headers.`,
          },
        ],
        { max_tokens: 900 }
      )
      rightResult = { text: extractText(agent2Res) }
    } catch (e) {
      rightResult = { error: e.message }
    }

    const leftRes = await leftPromise.catch((e) => ({ error: e.message }))
    setLoadingLeft(false)
    setLoadingRight(false)
    setAgentStep('')
    setResultLeft(leftRes.error ? { error: leftRes.error } : { text: extractText(leftRes) })
    setResultRight(rightResult)
  }

  function reset() {
    setAgentStep('')
    setAgent1Output('')
    setAgent1Collapsed(false)
  }

  return { run, reset, agentStep, agent1Output, agent1Collapsed, setAgent1Collapsed }
}
