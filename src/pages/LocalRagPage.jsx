import { useState, useEffect } from "react";
import { Search, Database, Loader2, FileText, AlertCircle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import SourceChunkCard from "@/components/rag/SourceChunkCard";
import DocumentUpload from "@/components/rag/DocumentUpload";
import { queryRag, getDocuments, getStatus } from "@/api/ragApi";

export default function LocalRagPage() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState(null);
  const [sources, setSources] = useState([]);
  const [error, setError] = useState(null);

  const [status, setStatus] = useState(null);
  const [documents, setDocuments] = useState([]);

  useEffect(() => {
    refreshStatus();
    refreshDocuments();
  }, []);

  async function refreshStatus() {
    try {
      const s = await getStatus();
      setStatus(s);
    } catch {
      setStatus({ connected: false, error: "Cannot reach backend" });
    }
  }

  async function refreshDocuments() {
    try {
      const d = await getDocuments();
      setDocuments(d.documents || []);
    } catch {
      // silent
    }
  }

  async function handleQuery() {
    if (!question.trim()) return;
    setLoading(true);
    setAnswer(null);
    setSources([]);
    setError(null);

    try {
      const result = await queryRag(question);
      setAnswer(result.answer);
      setSources(result.sources || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex-1 flex flex-col px-6 py-5 max-w-7xl mx-auto w-full gap-4">
      {/* Status bar */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-foreground">Local RAG Pipeline</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            ChromaDB + OpenAI Embeddings + GPT-4o
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-muted-foreground" />
          {status?.connected ? (
            <Badge variant="outline" className="text-xs">
              Connected &middot; {status.documentCount} chunks
            </Badge>
          ) : (
            <Badge variant="destructive" className="text-xs">
              Disconnected
            </Badge>
          )}
        </div>
      </div>

      {status && !status.connected && (
        <Alert variant="destructive">
          <AlertCircle className="w-3.5 h-3.5" />
          <AlertDescription className="text-xs">
            Cannot connect to backend. Make sure ChromaDB is running
            (<code className="text-[11px]">docker compose up -d</code>) and the backend server is started
            (<code className="text-[11px]">cd server && npm run dev</code>).
          </AlertDescription>
        </Alert>
      )}

      {/* Query input */}
      <div className="flex gap-2">
        <Input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleQuery()}
          placeholder="Ask a question about your documents..."
          className="flex-1"
        />
        <Button onClick={handleQuery} disabled={loading || !question.trim()}>
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Search className="w-4 h-4" />
          )}
          <span>Search</span>
        </Button>
      </div>

      {/* Main content: Answer + Sidebar */}
      <div className="flex gap-4 flex-1 min-h-0" style={{ minHeight: "380px" }}>
        {/* Answer panel */}
        <Card className="flex-1 flex flex-col overflow-hidden min-h-0">
          <CardHeader className="px-4 py-3 border-b border-border space-y-0 shrink-0">
            <CardTitle className="text-sm font-medium text-foreground">Answer</CardTitle>
            <CardDescription className="text-xs mt-0.5">
              Generated from retrieved document chunks
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1 overflow-hidden p-0">
            <ScrollArea className="h-full">
              <div className="p-4 space-y-4 text-sm">
                {loading && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Searching documents & generating answer...</span>
                  </div>
                )}

                {!loading && !answer && !error && (
                  <p className="text-muted-foreground italic">
                    Ask a question to search your knowledge base.
                  </p>
                )}

                {error && (
                  <Alert variant="destructive">
                    <AlertDescription className="text-xs">
                      <span className="font-medium">Error: </span>{error}
                    </AlertDescription>
                  </Alert>
                )}

                {answer && (
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {answer}
                  </p>
                )}

                {sources.length > 0 && (
                  <>
                    <Separator />
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Retrieved Sources ({sources.length})
                    </p>
                    <div className="space-y-2">
                      {sources.map((s, i) => (
                        <SourceChunkCard
                          key={i}
                          source={s.source}
                          similarity={s.similarity}
                          text={s.text}
                          index={i}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Sidebar: Upload + Document list */}
        <div className="w-64 shrink-0 flex flex-col gap-3">
          <Card>
            <CardHeader className="px-3 py-2.5 border-b border-border space-y-0">
              <CardTitle className="text-xs font-medium text-foreground">Add Documents</CardTitle>
            </CardHeader>
            <CardContent className="p-3">
              <DocumentUpload onUploaded={() => { refreshDocuments(); refreshStatus(); }} />
            </CardContent>
          </Card>

          <Card className="flex-1 flex flex-col overflow-hidden min-h-0">
            <CardHeader className="px-3 py-2.5 border-b border-border space-y-0">
              <CardTitle className="text-xs font-medium text-foreground">
                Indexed Documents
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden p-0">
              <ScrollArea className="h-full">
                <div className="p-3 space-y-2">
                  {documents.length === 0 && (
                    <p className="text-xs text-muted-foreground italic">No documents yet.</p>
                  )}
                  {documents.map((doc, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 text-xs text-muted-foreground"
                    >
                      <FileText className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate flex-1">{doc.source}</span>
                      <Badge variant="secondary" className="text-[10px] py-0 h-4 shrink-0">
                        {doc.chunks} chunks
                      </Badge>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
