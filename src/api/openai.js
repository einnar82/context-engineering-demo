const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY

// Convert Anthropic-style tool definition to OpenAI function tool format
function convertToolDefinition(tool) {
  return {
    type: 'function',
    function: {
      name: tool.name,
      description: tool.description,
      parameters: tool.input_schema,
    },
  }
}

// Convert Anthropic-style messages array (+ optional system prompt) to OpenAI messages
function convertMessages(messages, systemPrompt) {
  const result = []

  if (systemPrompt) {
    result.push({ role: 'system', content: systemPrompt })
  }

  for (const m of messages) {
    if (typeof m.content === 'string') {
      result.push({ role: m.role, content: m.content })
    } else if (Array.isArray(m.content)) {
      const toolResultBlocks = m.content.filter((b) => b.type === 'tool_result')
      const toolUseBlocks = m.content.filter((b) => b.type === 'tool_use')
      const textBlocks = m.content.filter((b) => b.type === 'text')

      if (toolResultBlocks.length > 0) {
        // Anthropic tool_result → OpenAI tool messages
        for (const tr of toolResultBlocks) {
          result.push({
            role: 'tool',
            tool_call_id: tr.tool_use_id,
            content: typeof tr.content === 'string' ? tr.content : JSON.stringify(tr.content),
          })
        }
      } else if (toolUseBlocks.length > 0) {
        // Anthropic assistant tool_use blocks → OpenAI assistant message with tool_calls
        result.push({
          role: 'assistant',
          content: textBlocks.length > 0 ? textBlocks.map((b) => b.text).join('\n') : null,
          tool_calls: toolUseBlocks.map((b) => ({
            id: b.id,
            type: 'function',
            function: { name: b.name, arguments: JSON.stringify(b.input) },
          })),
        })
      } else if (textBlocks.length > 0) {
        result.push({ role: m.role, content: textBlocks.map((b) => b.text).join('\n') })
      }
    }
  }

  return result
}

// Normalize OpenAI response to Anthropic-style shape so all demo hooks stay unchanged
function normalizeResponse(data) {
  const message = data.choices?.[0]?.message
  if (!message) return { content: [] }

  const content = []

  if (message.content) {
    content.push({ type: 'text', text: message.content })
  }

  if (message.tool_calls) {
    for (const tc of message.tool_calls) {
      content.push({
        type: 'tool_use',
        id: tc.id,
        name: tc.function.name,
        input: JSON.parse(tc.function.arguments),
      })
    }
  }

  return { content }
}

export async function callOpenAI(messages, options = {}) {
  if (!OPENAI_API_KEY) {
    throw new Error(
      'No API key found. Create a .env file with VITE_OPENAI_API_KEY=your_key_here'
    )
  }

  const { system, tools, tool_choice, max_tokens } = options

  const body = {
    model: 'gpt-5.2',
    max_completion_tokens: max_tokens ?? 1024,
    messages: convertMessages(messages, system),
  }

  if (tools) {
    body.tools = tools.map(convertToolDefinition)
  }

  if (tool_choice) {
    // Convert Anthropic { type: 'auto' } → OpenAI 'auto'
    body.tool_choice =
      typeof tool_choice === 'object' && tool_choice.type ? tool_choice.type : tool_choice
  }

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${OPENAI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message || `API error ${res.status}`)
  }

  return normalizeResponse(await res.json())
}

export function extractText(data) {
  return data?.content?.find((b) => b.type === 'text')?.text ?? ''
}

export function countTokensApprox(messages) {
  return messages.reduce(
    (sum, m) => sum + Math.ceil((m.content?.length ?? 0) / 4),
    0
  )
}
