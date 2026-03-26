import { Progress } from '@/components/ui/progress'

export default function TokenComparisonBar({ without, with: withCount }) {
  const max = Math.max(without, withCount, 1)
  const saved = without > 0 ? Math.round(((without - withCount) / without) * 100) : 0
  return (
    <div className="rounded-lg bg-background border border-border p-3 space-y-3 text-xs">
      <p className="text-muted-foreground font-semibold">Token Comparison</p>
      <div className="space-y-1.5">
        <div className="flex justify-between">
          <span className="text-red-400">Without compression</span>
          <span className="text-red-400 font-mono">~{without} tokens</span>
        </div>
        <Progress
          value={(without / max) * 100}
          className="h-3"
          indicatorClassName="bg-red-500"
        />
      </div>
      <div className="space-y-1.5">
        <div className="flex justify-between">
          <span className="text-emerald-400">With compression</span>
          <span className="text-emerald-400 font-mono">~{withCount} tokens</span>
        </div>
        <Progress
          value={(withCount / max) * 100}
          className="h-3"
          indicatorClassName="bg-emerald-500"
        />
      </div>
      {saved > 0 && (
        <p className="text-center text-teal-400 font-bold pt-1">
          {saved}% tokens saved
        </p>
      )}
    </div>
  )
}
