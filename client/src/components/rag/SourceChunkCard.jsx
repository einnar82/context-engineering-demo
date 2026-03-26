import { FileText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function SourceChunkCard({ source, similarity, text, index }) {
  const score = similarity != null ? Math.round(similarity * 100) : null;

  return (
    <Card className="bg-muted/50">
      <CardContent className="p-3 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground min-w-0">
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate font-medium">{source}</span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <Badge variant="outline" className="text-[10px] py-0 h-4">
              #{index + 1}
            </Badge>
            {score != null && (
              <Badge
                variant={score >= 70 ? "default" : "secondary"}
                className="text-[10px] py-0 h-4"
              >
                {score}% match
              </Badge>
            )}
          </div>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-4">
          {text}
        </p>
      </CardContent>
    </Card>
  );
}
