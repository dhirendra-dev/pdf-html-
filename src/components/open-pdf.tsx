import { useState } from "react";
import sampleUrl from "@/assets/units-and-measurements.pdf?url";
import { buttonVariants, Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useReader } from "@/store/reader";

function isPdf(bytes: Uint8Array, file: File) {
  const sniff = new TextDecoder("latin1").decode(bytes.subarray(0, 1024));
  if (sniff.includes("%PDF")) return true;
  const named = file.name.toLowerCase().endsWith(".pdf");
  const typed = file.type === "application/pdf" || file.type === "application/x-pdf";
  return named || typed;
}

export function OpenPdf({
  label,
  title,
  variant = "pen",
}: {
  label: string;
  title?: string;
  variant?: "pen" | "line";
}) {
  const openDoc = useReader((state) => state.openDoc);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      if (!isPdf(bytes, file)) {
        setError("That file is not a PDF. Pick a .pdf from your phone.");
        return;
      }
      openDoc({
        name: file.name || "textbook.pdf",
        title: title ?? (file.name || "Textbook").replace(/\.pdf$/i, ""),
        bytes,
      });
    } catch {
      setError("Could not read that file. Try choosing it again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div className={cn(buttonVariants({ variant }), "relative w-full sm:w-auto")}>
        <span>{busy ? "Opening…" : label}</span>
        <input
          type="file"
          accept=".pdf,application/pdf"
          aria-label={label}
          disabled={busy}
          className="absolute inset-0 z-10 size-full cursor-pointer opacity-0 text-base"
          onChange={(event) => {
            const input = event.currentTarget;
            const file = input.files?.[0];
            void onFile(file).finally(() => {
              input.value = "";
            });
          }}
        />
      </div>
      <p className="text-sm text-muted">Tap the button, then pick the .pdf saved on your phone.</p>
      {error ? <p className="text-sm text-pen">{error}</p> : null}
    </div>
  );
}

export function OpenSample({ label = "View a sample page" }: { label?: string }) {
  const openDoc = useReader((state) => state.openDoc);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function open() {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch(sampleUrl);
      if (!response.ok) throw new Error("missing");
      const bytes = new Uint8Array(await response.arrayBuffer());
      openDoc({
        name: "units-and-measurements.pdf",
        title: "Units and Measurements — sample",
        bytes,
      });
    } catch {
      setError("The sample page could not be opened.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <Button variant="line" className="w-full sm:w-auto" disabled={busy} onClick={() => void open()}>
        {busy ? "Opening…" : label}
      </Button>
      {error ? <p className="text-sm text-pen">{error}</p> : null}
    </div>
  );
}