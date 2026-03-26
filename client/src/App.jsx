import { useState } from 'react'
import { Play, Loader2, AlertCircle, Brain, ChevronDown, ChevronUp, Database } from 'lucide-react'

import { demoConfigs } from './config/demoConfigs'
import { simulatedHistory } from './config/simulatedHistory'

import ResultPanel from './components/ResultPanel'
import JsonDisplay from './components/JsonDisplay'
import TokenComparisonBar from './components/TokenComparisonBar'
import MemoryHistoryPanel from './components/MemoryHistoryPanel'
import LocalRagPage from './pages/LocalRagPage'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription } from '@/components/ui/alert'

import useRagDemo from './demos/useRagDemo'
import useMemoryDemo from './demos/useMemoryDemo'
import usePromptDemo from './demos/usePromptDemo'
import useStructuredDemo from './demos/useStructuredDemo'
import useToolsDemo from './demos/useToolsDemo'
import useCotDemo from './demos/useCotDemo'
import useMultiAgentDemo from './demos/useMultiAgentDemo'
import useContextWindowDemo from './demos/useContextWindowDemo'

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY

export default function App() {
  const [currentPage, setCurrentPage] = useState('demos')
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
  const demoIndex = Object.keys(demoConfigs).indexOf(activeDemo) + 1

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">

      {/* ── Header ── */}
      <header className="border-b border-border px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Brain className="w-5 h-5 text-primary" />
            <div>
              <h1 className="text-xl font-semibold tracking-tight text-foreground">
                Context Engineering Demo
              </h1>
              <p className="text-muted-foreground text-sm mt-0.5">
                Same model · Different context · Dramatically different results
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <Button
              variant={currentPage === 'demos' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setCurrentPage('demos')}
            >
              <Brain className="w-3.5 h-3.5 mr-1" />
              Demos
            </Button>
            <Button
              variant={currentPage === 'local-rag' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setCurrentPage('local-rag')}
            >
              <Database className="w-3.5 h-3.5 mr-1" />
              Local RAG
            </Button>
          </div>
          {!OPENAI_API_KEY && currentPage === 'demos' && (
            <Alert variant="destructive" className="max-w-xs py-2">
              <AlertCircle className="w-3.5 h-3.5" />
              <AlertDescription className="text-xs">
                Set VITE_OPENAI_API_KEY in .env
              </AlertDescription>
            </Alert>
          )}
        </div>
      </header>

      {currentPage === 'demos' && (
        <>
          {/* ── Tab Nav ── */}
          <div className="border-b border-border px-6 overflow-x-auto">
            <div className="max-w-7xl mx-auto">
              <Tabs value={activeDemo} onValueChange={switchDemo}>
                <TabsList className="h-auto gap-0.5 bg-transparent p-0 pt-2 pb-0 flex flex-wrap justify-start">
                  {Object.entries(demoConfigs).map(([key, val]) => (
                    <TabsTrigger
                      key={key}
                      value={key}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-t-md rounded-b-none text-sm border-b-2 border-transparent mb-[-1px] data-[state=active]:border-foreground data-[state=active]:text-foreground data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:text-foreground"
                    >
                      {val.icon}
                      {val.title}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>
          </div>

          {/* ── Main ── */}
          <main className="flex-1 flex flex-col px-6 py-5 max-w-7xl mx-auto w-full gap-4">

            {/* Demo title */}
            <div className="flex items-baseline gap-3">
              <h2 className="text-base font-semibold text-foreground">{cfg.fullTitle}</h2>
              <span className="text-xs text-muted-foreground">
                {demoIndex} / {Object.keys(demoConfigs).length}
              </span>
            </div>

            {/* Question Input */}
            <div className="flex gap-2">
              <Input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && runDemo()}
                placeholder="Enter your question..."
                className="flex-1"
              />
              <Button
                onClick={runDemo}
                disabled={isLoading || !question.trim()}
                variant={isLoading ? "outline" : "default"}
              >
                {isLoading
                  ? <Loader2 className="w-4 h-4 animate-spin" />
                  : <Play className="w-4 h-4" />}
                <span>{multiAgentDemo.agentStep || 'Run Demo'}</span>
              </Button>
            </div>

            {/* Side-by-side panels */}
            <div className="flex gap-3 flex-1 min-h-0" style={{ minHeight: '380px' }}>
              <ResultPanel
                title="Without Context"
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
                extra={
                  <DemoExtras
                    activeDemo={activeDemo}
                    toolsDemo={toolsDemo}
                    multiAgentDemo={multiAgentDemo}
                    contextDemo={contextDemo}
                  />
                }
              />
            </div>

            {/* Memory history */}
            {activeDemo === 'memory' && (
              <MemoryHistoryPanel history={memoryDemo.displayHistory} />
            )}

            {/* Context Window: history preview + token bar */}
            {activeDemo === 'context' && contextDemo.tokenCountWithout > 0 && (
              <div className="rounded-lg border border-border bg-card p-4">
                <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
                  Full history passed without compression
                </p>
                <div className="space-y-1 max-h-32 overflow-y-auto mb-3">
                  {simulatedHistory.map((m, i) => (
                    <div key={i} className="text-xs text-muted-foreground">
                      <span className={`font-medium mr-1 ${m.role === 'user' ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {m.role.toUpperCase()}:
                      </span>
                      {m.content.substring(0, 100)}{m.content.length > 100 ? '…' : ''}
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
        </>
      )}

      {currentPage === 'local-rag' && <LocalRagPage />}

      {/* ── Footer ── */}
      <footer className="border-t border-border px-6 py-3 text-center text-xs text-muted-foreground">
        Context Engineering Demo · React 18 · gpt-4o
      </footer>
    </div>
  )
}

// ── Demo-specific extras for the right panel ──────────────────────────────────
function DemoExtras({ activeDemo, toolsDemo, multiAgentDemo, contextDemo }) {
  if (activeDemo === 'tools' && toolsDemo.toolCallJson) {
    return (
      <div className="space-y-2 pt-1">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Tool Called</p>
        <JsonDisplay data={toolsDemo.toolCallJson} />
        {toolsDemo.toolResult && (
          <>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Executed Result</p>
            <JsonDisplay data={toolsDemo.toolResult} />
          </>
        )}
      </div>
    )
  }

  if (activeDemo === 'multiagent' && multiAgentDemo.agent1Output) {
    return (
      <div className="border border-border rounded-lg overflow-hidden mt-1">
        <button
          onClick={() => multiAgentDemo.setAgent1Collapsed((v) => !v)}
          className="w-full flex items-center justify-between px-3 py-2 bg-muted text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <span>Agent 1 Research Output</span>
          {multiAgentDemo.agent1Collapsed
            ? <ChevronDown className="w-3 h-3" />
            : <ChevronUp className="w-3 h-3" />}
        </button>
        {!multiAgentDemo.agent1Collapsed && (
          <div className="p-3 text-xs text-muted-foreground whitespace-pre-wrap bg-card">
            {multiAgentDemo.agent1Output}
          </div>
        )}
      </div>
    )
  }

  if (activeDemo === 'context' && contextDemo.contextSummary) {
    return (
      <div className="space-y-2 pt-1">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Summary Used</p>
        <div className="bg-background border border-border rounded-lg p-3 text-xs text-muted-foreground italic">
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
