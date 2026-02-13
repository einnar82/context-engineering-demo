import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react'
import JsonDisplay from './JsonDisplay'

export default function ResultPanel({ title, subtitle, accent, loading, result, extra }) {
  const isLeft = accent === 'red'
  return (
    <div
      className={`flex-1 flex flex-col rounded-xl border ${
        isLeft ? 'border-red-800' : 'border-green-800'
      } bg-slate-800/60 overflow-hidden min-h-0`}
    >
      {/* Header */}
      <div
        className={`px-4 py-3 flex items-center gap-2 ${
          isLeft ? 'bg-red-900/40' : 'bg-green-900/40'
        }`}
      >
        {isLeft ? (
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
        ) : (
          <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
        )}
        <div>
          <p className={`text-sm font-semibold ${isLeft ? 'text-red-300' : 'text-green-300'}`}>
            {title}
          </p>
          {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
        {loading && (
          <div className="flex items-center gap-2 text-slate-400">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Calling Claude...</span>
          </div>
        )}

        {!loading && !result && (
          <p className="text-slate-500 italic">Run the demo to see results.</p>
        )}

        {result?.error && (
          <div className="rounded-lg bg-red-900/30 border border-red-700 p-3 text-red-300">
            <strong>Error:</strong> {result.error}
          </div>
        )}

        {result?.text && (
          <p className="text-slate-200 leading-relaxed whitespace-pre-wrap">{result.text}</p>
        )}

        {result?.json && <JsonDisplay data={result.json} />}

        {result?.parseError && (
          <div className="rounded bg-yellow-900/30 border border-yellow-700 p-2 text-yellow-300 text-xs">
            JSON parse failed: {result.parseError}
          </div>
        )}

        {extra}
      </div>
    </div>
  )
}
