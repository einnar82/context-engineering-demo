import { Minus, CheckCircle2, Loader2 } from 'lucide-react'
import JsonDisplay from './JsonDisplay'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Alert, AlertDescription } from '@/components/ui/alert'

export default function ResultPanel({ title, subtitle, accent, loading, result, extra }) {
  const isLeft = accent === 'red'
  return (
    <Card className="flex-1 flex flex-col overflow-hidden min-h-0">

      {/* Header */}
      <CardHeader className="px-4 py-3 border-b border-border space-y-0 shrink-0">
        <div className="flex items-start gap-2.5">
          {isLeft
            ? <Minus className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
            : <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          }
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <CardTitle className="text-sm font-medium text-foreground">
                {title}
              </CardTitle>
              <Badge
                variant={isLeft ? "secondary" : "outline"}
                className="text-[10px] py-0 h-4"
              >
                {isLeft ? "baseline" : "engineered"}
              </Badge>
            </div>
            {subtitle && (
              <CardDescription className="text-xs mt-0.5">{subtitle}</CardDescription>
            )}
          </div>
        </div>
      </CardHeader>

      {/* Body */}
      <CardContent className="flex-1 overflow-hidden p-0">
        <ScrollArea className="h-full">
          <div className="p-4 space-y-3 text-sm">
            {loading && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Calling OpenAI...</span>
              </div>
            )}

            {!loading && !result && (
              <p className="text-muted-foreground italic">Run the demo to see results.</p>
            )}

            {result?.error && (
              <Alert variant="destructive">
                <AlertDescription className="text-xs">
                  <span className="font-medium">Error: </span>{result.error}
                </AlertDescription>
              </Alert>
            )}

            {result?.text && (
              <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{result.text}</p>
            )}

            {result?.json && <JsonDisplay data={result.json} />}

            {result?.parseError && (
              <div className="rounded-md bg-muted border border-border px-3 py-2 text-muted-foreground text-xs">
                JSON parse failed: {result.parseError}
              </div>
            )}

            {extra}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
