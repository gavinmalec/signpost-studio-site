import type { ReactNode } from "react";
import { imageUrl, type PtBlock, type PtSpan, type PtTextBlock } from "@/lib/sanity";

/** Small renderer for Sanity rich text: headings, paragraphs, quotes, lists, bold, italic and links. */
export function PortableText({ value }: { value: PtBlock[] }) {
  const out: ReactNode[] = [];
  let list: { type: "bullet" | "number"; items: PtTextBlock[] } | null = null;

  const flush = () => {
    if (!list) return;
    const Tag = list.type === "number" ? "ol" : "ul";
    out.push(
      <Tag
        key={`list-${out.length}`}
        className={
          list.type === "number"
            ? "my-6 list-decimal space-y-2 pl-6"
            : "my-6 list-disc space-y-2 pl-6"
        }
      >
        {list.items.map((item, i) => (
          <li key={item._key ?? i} className="pl-1 marker:text-signal-text">
            <Spans block={item} />
          </li>
        ))}
      </Tag>,
    );
    list = null;
  };

  value.forEach((block, i) => {
    if (block._type === "image") {
      flush();
      if (!block.url) return;
      out.push(
        <figure key={block._key ?? i} className="my-10">
          <img
            src={imageUrl(block.url, 1400)}
            srcSet={`${imageUrl(block.url, 700)} 700w, ${imageUrl(block.url, 1400)} 1400w`}
            sizes="(min-width: 768px) 704px, 100vw"
            alt={block.alt || block.caption || ""}
            width={block.width}
            height={block.height}
            loading="lazy"
            className="w-full rounded-2xl object-cover"
          />
          {block.caption && (
            <figcaption className="mt-2 text-xs text-muted-foreground">{block.caption}</figcaption>
          )}
        </figure>,
      );
      return;
    }
    if (block._type !== "block") return;
    if (block.listItem) {
      if (list && list.type !== block.listItem) flush();
      if (!list) list = { type: block.listItem, items: [] };
      list.items.push(block);
      return;
    }
    flush();
    const key = block._key ?? i;
    const content = <Spans block={block} />;
    switch (block.style) {
      case "h2":
        out.push(
          <h2 key={key} className="mt-12 text-3xl leading-tight text-foreground">
            {content}
          </h2>,
        );
        break;
      case "h3":
        out.push(
          <h3 key={key} className="mt-8 text-xl text-foreground">
            {content}
          </h3>,
        );
        break;
      case "blockquote":
        out.push(
          <blockquote
            key={key}
            className="my-8 border-l-4 border-highlight pl-5 text-lg italic text-foreground"
          >
            {content}
          </blockquote>,
        );
        break;
      default:
        out.push(
          <p key={key} className="my-5">
            {content}
          </p>,
        );
    }
  });
  flush();
  return <>{out}</>;
}

function Spans({ block }: { block: PtTextBlock }) {
  return (
    <>
      {block.children.map((span, i) => (
        <Span key={span._key ?? i} span={span} markDefs={block.markDefs ?? []} />
      ))}
    </>
  );
}

function Span({
  span,
  markDefs,
}: {
  span: PtSpan;
  markDefs: NonNullable<PtTextBlock["markDefs"]>;
}) {
  let node: ReactNode = span.text;
  for (const mark of span.marks ?? []) {
    if (mark === "strong") node = <strong className="font-semibold text-foreground">{node}</strong>;
    else if (mark === "em") node = <em>{node}</em>;
    else {
      const def = markDefs.find((d) => d._key === mark);
      if (def?._type === "link" && def.href) {
        const external = /^https?:\/\//.test(def.href);
        node = (
          <a
            href={def.href}
            className="font-medium text-signal-text underline decoration-highlight decoration-2 underline-offset-4 hover:text-foreground"
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {node}
          </a>
        );
      }
    }
  }
  return <>{node}</>;
}
