import { Diagram, type DiagramId } from "@/components/diagrams";
import type { Block } from "@/data/lessons";

export function ChapterBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex flex-col gap-5">
      {blocks.map((block, index) => (
        <BlockView key={index} block={block} />
      ))}
    </div>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "h":
      return <h2 className="font-display text-2xl text-ink">{block.text}</h2>;
    case "p":
      return <p className="text-lg text-ink">{block.text}</p>;
    case "ul":
      return (
        <ul className="flex list-disc flex-col gap-2 pl-5 text-lg text-ink">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "formula":
      return (
        <figure className="border-y border-line py-4 text-center">
          <figcaption className="text-sm tracking-widest text-muted uppercase">{block.name}</figcaption>
          <p className="mt-2 font-display text-2xl text-ink">{block.expr}</p>
        </figure>
      );
    case "note":
      return (
        <aside className="border-l-2 border-pen pl-4">
          <p className="text-sm tracking-widest text-pen uppercase">Remember</p>
          <p className="mt-1 text-lg text-ink">{block.text}</p>
        </aside>
      );
    case "example":
      return (
        <section className="border border-line bg-sheet p-4">
          <p className="text-sm tracking-widest text-pen uppercase">{block.title}</p>
          <p className="mt-2 text-lg text-ink">{block.prompt}</p>
          <ol className="mt-3 flex list-decimal flex-col gap-2 pl-5 text-ink">
            {block.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      );
    case "diagram":
      return <Figure id={block.id} caption={block.caption} />;
  }
}

function Figure({ id, caption }: { id: DiagramId; caption: string }) {
  return (
    <figure className="border border-line bg-sheet p-3">
      <Diagram id={id} />
      <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}
