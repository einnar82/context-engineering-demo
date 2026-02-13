export default function JsonDisplay({ data }) {
  return (
    <div className="rounded-lg bg-slate-900 border border-slate-600 overflow-hidden">
      <div className="px-3 py-1 bg-slate-700 text-xs text-green-400 font-mono">
        application/json
      </div>
      <pre className="p-3 text-xs text-green-300 font-mono overflow-x-auto leading-relaxed">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  )
}
