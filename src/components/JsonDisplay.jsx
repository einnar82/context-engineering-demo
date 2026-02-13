import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function JsonDisplay({ data }) {
  return (
    <Card className="overflow-hidden">
      <div className="px-3 py-1.5 border-b border-border flex items-center gap-2 bg-muted">
        <Badge variant="outline" className="text-[10px] py-0 h-4 font-mono text-emerald-400 border-emerald-400/30">
          application/json
        </Badge>
      </div>
      <CardContent className="p-0">
        <pre className="p-3 text-xs text-emerald-300 font-mono overflow-x-auto leading-relaxed">
          {JSON.stringify(data, null, 2)}
        </pre>
      </CardContent>
    </Card>
  )
}
