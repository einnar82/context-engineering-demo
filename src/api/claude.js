const ANTHROPIC_API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY

export async function callClaude(messages, options = {}) {
  if (!ANTHROPIC_API_KEY) {
    throw new Error(
      'No API key found. Create a .env file with VITE_ANTHROPIC_API_KEY=your_key_here'
    )
  }
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-client-side-allow': 'true',
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-5-20250929',
      max_tokens: 1024,
      messages,
      ...options,
    }),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message || `API error ${res.status}`)
  }
  return res.json()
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
