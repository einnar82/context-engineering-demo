import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'

export default function MemoryHistoryPanel({ history }) {
  if (!history.length) return null
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <p className="text-sm font-semibold text-foreground">Conversation History</p>
          <Badge variant="secondary">{history.length} messages</Badge>
        </div>
        <ScrollArea className="h-48">
          <div className="space-y-2 pr-3">
            {history.map((m, i) => (
              <div
                key={i}
                className={`flex gap-2 text-xs ${
                  m.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-xs rounded-lg px-3 py-2 ${
                    m.role === 'user'
                      ? 'bg-primary/20 text-foreground'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  <Badge
                    variant={m.role === 'user' ? 'outline' : 'secondary'}
                    className="text-[10px] py-0 h-4 mb-1"
                  >
                    {m.role}
                  </Badge>
                  <p>{m.content}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
