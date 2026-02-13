import { useState } from 'react'
import { callClaude, extractText } from '../api/claude'

const COMPOUND_INTEREST_TOOL = {
  name: 'calculate_compound_interest',
  description:
    'Calculates compound interest given principal, annual rate, years, and compounding frequency.',
  input_schema: {
    type: 'object',
    properties: {
      principal: { type: 'number', description: 'Initial principal amount' },
      annual_rate: {
        type: 'number',
        description: 'Annual interest rate as a decimal (e.g., 0.08 for 8%)',
      },
      years: { type: 'number', description: 'Number of years' },
      n: {
        type: 'number',
        description: 'Compounding frequency per year (12 = monthly)',
      },
    },
    required: ['principal', 'annual_rate', 'years', 'n'],
  },
}

function executeCompoundInterest({ principal, annual_rate, years, n }) {
  const result = principal * Math.pow(1 + annual_rate / n, n * years)
  const interest = result - principal
  return {
    final_amount: parseFloat(result.toFixed(2)),
    total_interest: parseFloat(interest.toFixed(2)),
    principal,
    rate_percent: (annual_rate * 100).toFixed(1),
    years,
    compounding: n === 12 ? 'Monthly' : `${n}x/year`,
  }
}

export default function useToolsDemo({ question, setLoadingLeft, setLoadingRight, setResultLeft, setResultRight }) {
  const [toolCallJson, setToolCallJson] = useState(null)
  const [toolResult, setToolResult] = useState(null)

  async function run() {
    setLoadingLeft(true)
    setLoadingRight(true)
    setToolCallJson(null)
    setToolResult(null)

    // Left: direct question, no tools (starts in parallel)
    const leftPromise = callClaude([{ role: 'user', content: question }])

    // Right: 2-step tool use
    let rightResult = null
    try {
      const step1 = await callClaude(
        [{ role: 'user', content: question }],
        { tools: [COMPOUND_INTEREST_TOOL], tool_choice: { type: 'auto' } }
      )

      const toolUseBlock = step1.content?.find((b) => b.type === 'tool_use')
      if (toolUseBlock) {
        setToolCallJson(toolUseBlock)
        const execResult = executeCompoundInterest(toolUseBlock.input)
        setToolResult(execResult)

        const step2 = await callClaude([
          { role: 'user', content: question },
          { role: 'assistant', content: step1.content },
          {
            role: 'user',
            content: [
              {
                type: 'tool_result',
                tool_use_id: toolUseBlock.id,
                content: JSON.stringify(execResult),
              },
            ],
          },
        ])
        rightResult = { text: extractText(step2) }
      } else {
        rightResult = { text: extractText(step1) }
      }
    } catch (e) {
      rightResult = { error: e.message }
    }

    const leftRes = await leftPromise.catch((e) => ({ error: e.message }))
    setLoadingLeft(false)
    setLoadingRight(false)
    setResultLeft(leftRes.error ? { error: leftRes.error } : { text: extractText(leftRes) })
    setResultRight(rightResult)
  }

  function reset() {
    setToolCallJson(null)
    setToolResult(null)
  }

  return { run, reset, toolCallJson, toolResult }
}
