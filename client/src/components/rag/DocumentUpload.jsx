import { useState, useRef } from "react";
import { Upload, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { uploadDocument } from "@/api/ragApi";

export default function DocumentUpload({ onUploaded }) {
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState(null);
  const fileRef = useRef(null);

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setMessage(null);
    try {
      const result = await uploadDocument(file);
      setMessage(result.message);
      onUploaded?.();
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className="space-y-2">
      <input
        ref={fileRef}
        type="file"
        accept=".txt,.pdf"
        onChange={handleFile}
        className="hidden"
        id="rag-upload"
      />
      <Button
        variant="outline"
        size="sm"
        disabled={uploading}
        onClick={() => fileRef.current?.click()}
        className="w-full"
      >
        {uploading ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin mr-1.5" />
        ) : (
          <Upload className="w-3.5 h-3.5 mr-1.5" />
        )}
        {uploading ? "Uploading..." : "Upload Document (.txt, .pdf)"}
      </Button>
      {message && (
        <div className="flex items-start gap-1.5 text-xs text-muted-foreground">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-primary" />
          <span>{message}</span>
        </div>
      )}
    </div>
  );
}
