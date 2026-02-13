# Context Engineering Demo

An interactive demo showing the power of context engineering in AI applications. Built for presentations and educational purposes.

---

## What This Demo Shows

8 side-by-side comparisons of **Without Context** vs **With Context Engineering** using the OpenAI API:

| Tab | What it demonstrates |
|---|---|
| **RAG** | AI answers with vs without a knowledge base |
| **Memory** | Stateless vs stateful conversation history |
| **Prompt Engineering** | Generic vs engineered system prompts |
| **Structured Outputs** | Plain text vs enforced JSON schema |
| **Tool Use** | LLM guessing vs calling a real function |
| **Chain of Thought** | Unstructured vs step-by-step reasoning |
| **Multi-Agent** | Single call vs a 2-agent research pipeline |
| **Context Window** | Full history vs compressed/summarized context |

---

## Quick Start

### Prerequisites
- Node.js 16+
- OpenAI API key ([get one here](https://platform.openai.com/api-keys))

### Installation

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## API Key Setup

Create a `.env` file in the project root:

```
VITE_OPENAI_API_KEY=sk-...your_key_here
```

> Never commit `.env` to Git.

---

## Tech Stack

- **React 18** + **Vite**
- **Tailwind CSS** + **shadcn/ui**
- **OpenAI API** — `gpt-5.2`

## Project Structure

```
src/
├── api/
│   └── openai.js          # OpenAI API client
├── components/            # Shared UI components
├── config/
│   ├── demoConfigs.jsx    # Tab definitions
│   ├── knowledgeBase.js   # Sample company policy doc (for RAG)
│   └── simulatedHistory.js
├── demos/                 # One hook per demo tab
├── App.jsx
└── main.jsx
```

---

## Troubleshooting

**"No API key found"** — Make sure `.env` exists with `VITE_OPENAI_API_KEY` set, then restart the dev server.

**App won't start**
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

**Slow responses** — API calls typically take 3–5 seconds. Both panels run in parallel where possible.
