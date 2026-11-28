import { useEffect, useRef, useState } from "react";
import { Minus, Plus, Search, X } from "lucide-react";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import type { PDFDocumentProxy, RenderTask, TextLayer } from "pdfjs-dist";
import { Button } from "@/components/ui/button";
import { useReader, type OpenDocument } from "@/store/reader";

const ZOOMS = [1, 1.25, 1.5, 2];

export function PdfStage() {
  const doc = useReader((state) => state.doc);
  const closeDoc = useReader((state) => state.closeDoc);
  if (!doc) return null;
  return <Stage key={doc.id} doc={doc} onClose={closeDoc} />;
}

function Stage({ doc, onClose }: { doc: OpenDocument; onClose: () => void }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState("Reading the PDF…");
  const [sizes, setSizes] = useState<{ w: number; h: number }[] | null>(null);
  const [frameWidth, setFrameWidth] = useState(0);
  const [zoomIndex, setZoomIndex] = useState(0);
  const [current, setCurrent] = useState(1);
  const [guard, setGuard] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if ((event.ctrlKey || event.metaKey) && (event.key === "s" || event.key === "p")) {
        event.preventDefault();
        setGuard("View only. Downloading and printing are turned off.");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (!guard) return;
    const id = window.setTimeout(() => setGuard(null), 2600);
    return () => window.clearTimeout(id);
  }, [guard]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const measure = () => setFrameWidth(el.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [pdf]);

  useEffect(() => {
    let cancelled = false;
    let loadingTask: { destroy: () => Promise<void>; promise: Promise<PDFDocumentProxy> } | null = null;
    setPdf(null);
    setSizes(null);
    setError(null);
    setStatus("Converting the PDF into HTML pages…");

    void (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
        loadingTask = pdfjs.getDocument({ data: doc.bytes.slice() });
        const next = await loadingTask.promise;
        if (cancelled) return;
        setPdf(next);
        setStatus(`Preparing ${next.numPages} ${next.numPages === 1 ? "page" : "pages"}…`);
        const nextSizes: { w: number; h: number }[] = [];
        for (let index = 1; index <= next.numPages; index += 1) {
          const page = await next.getPage(index);
          const viewport = page.getViewport({ scale: 1 });
          nextSizes.push({ w: viewport.width, h: viewport.height });
          page.cleanup();
          if (cancelled) return;
          if (index % 20 === 0) setStatus(`Preparing page ${index} of ${next.numPages}…`);
        }
        if (!cancelled) {
          setSizes(nextSizes);
          setStatus("");
        }
      } catch (cause) {
        if (cancelled) return;
        const name = cause instanceof Error ? cause.name : "";
        if (name === "PasswordException") {
          setError("This PDF is locked with a password. Sutra only opens unprotected files.");
        } else if (name === "InvalidPDFException") {
          setError("That file could not be read as a PDF.");
        } else {
          setError("The PDF could not be converted. Try another file.");
        }
        setStatus("");
      }
    })();

    return () => {
      cancelled = true;
      void loadingTask?.destroy();
    };
  }, [doc]);

  const zoom = ZOOMS[zoomIndex] ?? 1;
  const column = frameWidth > 32 ? Math.min(frameWidth, 860) - 24 : 0;
  const cssWidth = column > 0 ? column * zoom : 0;

  return (
    <div
      className="fixed inset-0 z-40 flex flex-col bg-paper text-ink"
      onContextMenu={(event) => event.preventDefault()}
    >
      <header className="flex min-h-14 items-center gap-1 border-b border-line bg-paper px-2">
        <Button variant="ghost" size="icon" aria-label="Close the reader" onClick={onClose}>
          <X aria-hidden="true" />
        </Button>
        <p className="min-w-0 flex-1 truncate text-sm">{doc.title}</p>
        {pdf ? (
          <p className="shrink-0 text-sm tabular-nums text-muted">
            {current}/{pdf.numPages}
          </p>
        ) : null}
        <Button
          variant="ghost"
          size="icon"
          aria-label="Zoom out"
          disabled={zoomIndex === 0}
          onClick={() => setZoomIndex((value) => Math.max(0, value - 1))}
        >
          <Minus aria-hidden="true" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Zoom in"
          disabled={zoomIndex === ZOOMS.length - 1}
          onClick={() => setZoomIndex((value) => Math.min(ZOOMS.length - 1, value + 1))}
        >
          <Plus aria-hidden="true" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Search in this PDF"
          aria-pressed={searchOpen}
          onClick={() => setSearchOpen((value) => !value)}
        >
          <Search aria-hidden="true" />
        </Button>
      </header>
      <p className="border-b border-line px-4 py-2 text-sm text-muted">
        View only. Pages stay on screen, diagrams included. Download is off.
      </p>
      {guard ? (
        <p className="bg-pen-soft px-4 py-2 text-sm text-ink" role="status">
          {guard}
        </p>
      ) : null}
      {searchOpen && pdf ? <PdfSearch pdf={pdf} /> : null}
      <div ref={scrollerRef} className="min-h-0 flex-1 overflow-auto">
        {error ? (
          <p className="mx-auto max-w-md px-5 py-10 text-lg text-ink">{error}</p>
        ) : null}
        {!error && status ? (
          <p className="px-5 py-10 text-lg text-ink" role="status">
            {status}
          </p>
        ) : null}
        {pdf && sizes && cssWidth > 0 ? (
          <div className="flex flex-col items-center gap-4 px-3 py-4">
            {sizes.map((size, index) => (
              <PdfPage
                key={`${doc.id}-${index}`}
                pdf={pdf}
                pageNumber={index + 1}
                cssWidth={cssWidth}
                aspect={size.h / size.w}
                onVisible={setCurrent}
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function PdfPage({
  pdf,
  pageNumber,
  cssWidth,
  aspect,
  onVisible,
}: {
  pdf: PDFDocumentProxy;
  pageNumber: number;
  cssWidth: number;
  aspect: number;
  onVisible: (page: number) => void;
}) {
  const holderRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const height = cssWidth * aspect;

  useEffect(() => {
    const element = holderRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting);
        if (entry.isIntersecting && entry.intersectionRatio > 0.45) onVisible(pageNumber);
      },
      { rootMargin: "500px 0px", threshold: [0, 0.5] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [onVisible, pageNumber]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    const textLayerDiv = textRef.current;
    if (!canvas || !textLayerDiv) return;

    let cancelled = false;
    let task: RenderTask | null = null;
    let layer: TextLayer | null = null;

    void (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        const page = await pdf.getPage(pageNumber);
        if (cancelled) return;
        const base = page.getViewport({ scale: 1 });
        const cssScale = cssWidth / base.width;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: cssScale * dpr });
        const cssViewport = page.getViewport({ scale: cssScale });
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${cssViewport.width}px`;
        canvas.style.height = `${cssViewport.height}px`;
        task = page.render({ canvas, viewport });
        try {
          await task.promise;
        } catch (cause) {
          if (cancelled || (cause instanceof Error && cause.name === "RenderingCancelledException")) return;
          return;
        }
        if (cancelled) return;
        textLayerDiv.replaceChildren();
        textLayerDiv.style.setProperty("--scale-factor", String(cssViewport.scale));
        const content = await page.getTextContent();
        if (cancelled) return;
        layer = new pdfjs.TextLayer({
          textContentSource: content,
          container: textLayerDiv,
          viewport: cssViewport,
        });
        await layer.render();
      } catch {
        /* a cancelled page or a text-layer miss still leaves the drawing */
      }
    })();

    return () => {
      cancelled = true;
      task?.cancel();
      layer?.cancel();
    };
  }, [active, cssWidth, pageNumber, pdf]);

  return (
    <article
      ref={holderRef}
      id={`pdf-page-${pageNumber}`}
      className="pdf-sheet relative scroll-mt-16 border border-line bg-sheet"
      style={{ width: cssWidth, height, ["--scale-factor" as string]: 1 }}
      aria-label={`Page ${pageNumber}`}
    >
      {active ? (
        <>
          <canvas ref={canvasRef} className="absolute top-0 left-0" />
          <div ref={textRef} className="textLayer" />
        </>
      ) : null}
    </article>
  );
}

function PdfSearch({ pdf }: { pdf: PDFDocumentProxy }) {
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<{ page: number; snippet: string }[]>([]);
  const [note, setNote] = useState("");

  useEffect(() => {
    const needle = query.trim().toLowerCase();
    if (needle.length < 2) {
      setHits([]);
      setNote(needle.length === 0 ? "" : "Type at least two letters.");
      return;
    }
    let cancelled = false;
    setNote("Searching…");
    void (async () => {
      const found: { page: number; snippet: string }[] = [];
      for (let index = 1; index <= pdf.numPages; index += 1) {
        if (cancelled) return;
        const page = await pdf.getPage(index);
        const content = await page.getTextContent();
        const text = content.items.map((item) => ("str" in item ? item.str : "")).join(" ");
        const at = text.toLowerCase().indexOf(needle);
        if (at >= 0) {
          const start = Math.max(0, at - 36);
          found.push({ page: index, snippet: text.slice(start, at + needle.length + 48).trim() });
        }
        page.cleanup();
        if (found.length >= 24) break;
      }
      if (cancelled) return;
      setHits(found);
      setNote(found.length === 0 ? "No match in this PDF." : `${found.length} place${found.length === 1 ? "" : "s"}`);
    })();
    return () => {
      cancelled = true;
    };
  }, [pdf, query]);

  return (
    <div className="border-b border-line bg-sheet px-3 py-3">
      <label className="sr-only" htmlFor="pdf-search">
        Search words in this PDF
      </label>
      <input
        id="pdf-search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search words"
        className="min-h-11 w-full border border-line bg-paper px-3 text-ink"
      />
      {note ? <p className="mt-2 text-sm text-muted">{note}</p> : null}
      {hits.length > 0 ? (
        <ul className="mt-2 flex max-h-40 flex-col gap-1 overflow-auto">
          {hits.map((hit) => (
            <li key={`${hit.page}-${hit.snippet}`}>
              <button
                type="button"
                className="w-full px-2 py-2 text-left text-sm hover:bg-paper-deep"
                onClick={() => {
                  document.getElementById(`pdf-page-${hit.page}`)?.scrollIntoView({
                    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                    block: "start",
                  });
                }}
              >
                <span className="text-pen">Page {hit.page}. </span>
                {hit.snippet}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
