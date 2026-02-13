import { useState } from 'react'
import { Play, Loader2, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react'

import { demoConfigs } from './config/demoConfigs'
import { simulatedHistory } from './config/simulatedHistory'

import ResultPanel from './components/ResultPanel'
import JsonDisplay from './components/JsonDisplay'
import TokenComparisonBar from './components/TokenComparisonBar'
import MemoryHistoryPanel from './components/MemoryHistoryPanel'

import useRagDemo from './demos/useRagDemo'
import useMemoryDemo from './demos/useMemoryDemo'
import usePromptDemo from './demos/usePromptDemo'
import useStructuredDemo from './demos/useStructuredDemo'
import useToolsDemo from './demos/useToolsDemo'
import useCotDemo from './demos/useCotDemo'
import useMultiAgentDemo from './demos/useMultiAgentDemo'
import useContextWindowDemo from './demos/useContextWindowDemo'

const ANTHROPIC_API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY

export default function App() {
  const [activeDemo, setActiveDemo] = useState('rag')
  const [question, setQuestion] = useState(demoConfigs.rag.question)

  const [loadingLeft, setLoadingLeft] = useState(false)
  const [loadingRight, setLoadingRight] = useState(false)
  const [resultLeft, setResultLeft] = useState(null)
  const [resultRight, setResultRight] = useState(null)

  const shared = { question, setLoadingLeft, setLoadingRight, setResultLeft, setResultRight }

  const ragDemo = useRagDemo(shared)
  const memoryDemo = useMemoryDemo(shared)
  const promptDemo = usePromptDemo(shared)
  const structuredDemo = useStructuredDemo(shared)
  const toolsDemo = useToolsDemo(shared)
  const cotDemo = useCotDemo(shared)
  const multiAgentDemo = useMultiAgentDemo(shared)
  const contextDemo = useContextWindowDemo(shared)

  const demos = {
    rag: ragDemo,
    memory: memoryDemo,
    prompt: promptDemo,
    structured: structuredDemo,
    tools: toolsDemo,
    cot: cotDemo,
    multiagent: multiAgentDemo,
    context: contextDemo,
  }

  function switchDemo(key) {
    setActiveDemo(key)
    setQuestion(demoConfigs[key].question)
    setResultLeft(null)
    setResultRight(null)
    Object.entries(demos).forEach(([k, demo]) => {
      if (k !== 'memory') demo.reset?.()
    })
  }

  function runDemo() {
    if (!question.trim()) return
    setResultLeft(null)
    setResultRight(null)
    demos[activeDemo]?.run()
  }

  const cfg = demoConfigs[activeDemo]
  const isLoading = loadingLeft || loadingRight

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-700 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-cyan-400">Context Engineering Demo</h1>
            <p className="text-slate-400 text-sm mt-0.5">
              Same model. Different context. Dramatically different results.
            </p>
          </div>
          {!ANTHROPIC_API_KEY && (
            <div className="flex items-center gap-2 text-xs bg-red-900/40 border border-red-700 rounded-lg px-3 py-2 text-red-300">
              <AlertCircle className="w-4 h-4" />
              No API key — set VITE_ANTHROPIC_API_KEY in .env
            </div>
          )}
        </div>
      </header>

      {/* Tab Nav */}
      <nav className="border-b border-slate-700 px-6 overflow-x-auto">
        <div className="max-w-7xl mx-auto flex gap-1 py-2 min-w-max">
          {Object.entries(demoConfigs).map(([key, val]) => (
            <button
              key={key}
              onClick={() => switchDemo(key)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeDemo === key
                  ? `${val.color} text-white shadow-lg`
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
              }`}
            >
              {val.icon}
              <span>{val.title}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col px-6 py-5 max-w-7xl mx-auto w-full gap-4">
        {/* Demo title */}
        <div>
          <h2 className={`text-xl font-bold ${cfg.textColor}`}>{cfg.fullTitle}</h2>
          <p className="text-slate-400 text-sm mt-1">
            Demo {Object.keys(demoConfigs).indexOf(activeDemo) + 1} of 8 —{' '}
            <span className="text-slate-300">See how context engineering changes everything</span>
          </p>
        </div>

        {/* Question Input */}
        <div className="flex gap-3">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && runDemo()}
            placeholder="Enter your question..."
            className="flex-1 bg-slate-800 border border-slate-600 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50"
          />
          <button
            onClick={runDemo}
            disabled={isLoading || !question.trim()}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all ${
              isLoading
                ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                : `${cfg.color} text-white hover:opacity-90 active:scale-95`
            }`}
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            {multiAgentDemo.agentStep || 'Run Demo'}
          </button>
        </div>

        {/* Side-by-side panels */}
        <div className="flex gap-4 flex-1 min-h-0" style={{ minHeight: '380px' }}>
          <ResultPanel
            title="Without Context Engineering"
            subtitle={cfg.explainWithout}
            accent="red"
            loading={loadingLeft}
            result={resultLeft}
          />
          <ResultPanel
            title="With Context Engineering"
            subtitle={cfg.explainWith}
            accent="green"
            loading={loadingRight}
            result={resultRight}
            extra={<DemoExtras activeDemo={activeDemo} toolsDemo={toolsDemo} multiAgentDemo={multiAgentDemo} contextDemo={contextDemo} />}
          />
        </div>

        {/* Memory history */}
        {activeDemo === 'memory' && <MemoryHistoryPanel history={memoryDemo.displayHistory} />}

        {/* Context Window: history preview + token bar */}
        {activeDemo === 'context' && contextDemo.tokenCountWithout > 0 && (
          <div className="rounded-xl border border-slate-700 bg-slate-800/40 p-4">
            <p className="text-sm font-semibold text-slate-300 mb-2">
              Simulated History Passed (Without Compression)
            </p>
            <div className="space-y-1 max-h-32 overflow-y-auto mb-3">
              {simulatedHistory.map((m, i) => (
                <div key={i} className="text-xs text-slate-400">
                  <span className={`font-semibold mr-1 ${m.role === 'user' ? 'text-blue-400' : 'text-green-400'}`}>
                    {m.role.toUpperCase()}:
                  </span>
                  {m.content.substring(0, 100)}{m.content.length > 100 ? '...' : ''}
                </div>
              ))}
            </div>
            <TokenComparisonBar
              without={contextDemo.tokenCountWithout}
              with={contextDemo.tokenCountWith}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700 px-6 py-3 text-center text-xs text-slate-500">
        Context Engineering Demo · Built with React 18 + Claude claude-sonnet-4-5-20250929 · For educational use
      </footer>
    </div>
  )
}

// ── Demo-specific extras rendered inside the right panel ─────────────────────
function DemoExtras({ activeDemo, toolsDemo, multiAgentDemo, contextDemo }) {
  if (activeDemo === 'tools' && toolsDemo.toolCallJson) {
    return (
      <div className="space-y-2">
        <p className="text-xs font-semibold text-orange-400">Tool Called:</p>
        <JsonDisplay data={toolsDemo.toolCallJson} />
        {toolsDemo.toolResult && (
          <>
            <p className="text-xs font-semibold text-orange-400">Executed Result:</p>
            <JsonDisplay data={toolsDemo.toolResult} />
          </>
        )}
      </div>
    )
  }

  if (activeDemo === 'multiagent' && multiAgentDemo.agent1Output) {
    return (
      <div className="border border-indigo-700 rounded-lg overflow-hidden">
        <button
          onClick={() => multiAgentDemo.setAgent1Collapsed((v) => !v)}
          className="w-full flex items-center justify-between px-3 py-2 bg-indigo-900/40 text-xs font-semibold text-indigo-300 hover:bg-indigo-900/60"
        >
          <span>Agent 1 Research Output</span>
          {multiAgentDemo.agent1Collapsed
            ? <ChevronDown className="w-3 h-3" />
            : <ChevronUp className="w-3 h-3" />}
        </button>
        {!multiAgentDemo.agent1Collapsed && (
          <div className="p-3 text-xs text-slate-300 whitespace-pre-wrap">
            {multiAgentDemo.agent1Output}
          </div>
        )}
      </div>
    )
  }

  if (activeDemo === 'context' && contextDemo.contextSummary) {
    return (
      <div className="space-y-2">
        <p className="text-xs font-semibold text-teal-400">Summary Used:</p>
        <div className="bg-slate-900 border border-slate-600 rounded-lg p-3 text-xs text-slate-300 italic">
          "{contextDemo.contextSummary}"
        </div>
        <TokenComparisonBar
          without={contextDemo.tokenCountWithout}
          with={contextDemo.tokenCountWith}
        />
      </div>
    )
  }

  return null
}
