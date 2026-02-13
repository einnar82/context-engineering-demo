export default function TokenComparisonBar({ without, with: withCount }) {
  const max = Math.max(without, withCount, 1)
  const saved = without > 0 ? Math.round(((without - withCount) / without) * 100) : 0
  return (
    <div className="rounded-lg bg-slate-900 border border-slate-600 p-3 space-y-2 text-xs">
      <p className="text-slate-400 font-semibold">Token Comparison</p>
      <div>
        <div className="flex justify-between mb-1">
          <span className="text-red-400">Without compression</span>
          <span className="text-red-400 font-mono">~{without} tokens</span>
        </div>
        <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-red-500 rounded-full"
            style={{ width: `${(without / max) * 100}%` }}
          />
        </div>
      </div>
      <div>
        <div className="flex justify-between mb-1">
          <span className="text-green-400">With compression</span>
          <span className="text-green-400 font-mono">~{withCount} tokens</span>
        </div>
        <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500 rounded-full"
            style={{ width: `${(withCount / max) * 100}%` }}
          />
        </div>
      </div>
      {saved > 0 && (
        <p className="text-center text-teal-400 font-bold pt-1">
          {saved}% tokens saved
        </p>
      )}
    </div>
  )
}
