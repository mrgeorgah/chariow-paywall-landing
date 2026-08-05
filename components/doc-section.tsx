import type { DocSection, DocTable } from "@/content/doc-data";

/** Gras **mot** */
function InlineStrong({ children }: { children: string }) {
  const parts = children.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\*\*([^*]+)\*\*$/);
        if (m) {
          return (
            <strong key={i} className="font-semibold text-zinc-950">
              {m[1]}
            </strong>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

/** Gras + `code inline` dans les paragraphes */
function InlineRich({ children }: { children: string }) {
  const segments = children.split(/(`[^`]+`)/g);
  return (
    <>
      {segments.map((seg, i) => {
        if (seg.startsWith("`") && seg.endsWith("`") && seg.length > 2) {
          const code = seg.slice(1, -1);
          return (
            <code
              key={i}
              className="rounded-md bg-zinc-100 px-1.5 py-0.5 text-[0.92em] font-mono text-zinc-900"
            >
              {code}
            </code>
          );
        }
        return <InlineStrong key={i}>{seg}</InlineStrong>;
      })}
    </>
  );
}

function looksLikeCodeCell(cell: string) {
  return (
    cell.startsWith("[") ||
    cell.startsWith("{") ||
    cell.startsWith("/") ||
    cell.startsWith("cwp_") ||
    cell.startsWith("successful.") ||
    cell.startsWith("license.") ||
    cell.startsWith("sk_")
  );
}

function DocTableBlock({
  table,
  sectionId,
  index,
}: {
  table: DocTable;
  sectionId: string;
  index: number;
}) {
  return (
    <div className="mt-6">
      {table.caption && (
        <p className="mb-2 text-sm font-medium text-zinc-700">{table.caption}</p>
      )}
      <div className="overflow-x-auto rounded-xl border border-zinc-200/90">
        <table className="w-full min-w-[min(100%,520px)] text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-200 bg-zinc-50">
              {table.headers.map((h) => (
                <th
                  key={`${sectionId}-th-${index}-${h}`}
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-zinc-600"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, ri) => (
              <tr
                key={`${sectionId}-row-${index}-${ri}`}
                className="border-b border-zinc-100 odd:bg-white even:bg-zinc-50/50 last:border-0"
              >
                {row.map((cell, ci) => (
                  <td key={ci} className="px-4 py-3 text-zinc-700">
                    {looksLikeCodeCell(cell) ? (
                      <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs font-mono text-zinc-800">
                        {cell}
                      </code>
                    ) : (
                      <InlineRich>{cell}</InlineRich>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DocNote({ children }: { children: string }) {
  return (
    <aside
      className="mt-4 flex gap-3 rounded-xl border border-zinc-200 bg-zinc-50/90 px-4 py-3 text-sm leading-relaxed text-zinc-800"
      role="note"
    >
      <span
        className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-zinc-300 bg-white text-xs font-semibold text-zinc-600"
        aria-hidden
      >
        i
      </span>
      <p className="min-w-0 flex-1">
        <InlineRich>{children}</InlineRich>
      </p>
    </aside>
  );
}

export function DocBlock({ section }: { section: DocSection }) {
  const tables: DocTable[] = [
    ...(section.table ? [section.table] : []),
    ...(section.tables ?? []),
  ];
  const noteAtBottom = section.notePosition === "bottom";

  return (
    <section id={section.id} className="scroll-mt-24 py-6 sm:scroll-mt-28 sm:py-8 first:pt-0">
      <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-card ring-1 ring-zinc-100/80 sm:p-8">
        <h2 className="ds-heading-block">{section.title}</h2>
        {section.lead && (
          <p className="mt-4 text-ds-prose leading-relaxed text-zinc-600">
            <InlineRich>{section.lead}</InlineRich>
          </p>
        )}
        {section.note && !noteAtBottom && <DocNote>{section.note}</DocNote>}
        {section.steps && (
          <ol className="mt-6 list-none space-y-8 p-0">
            {section.steps.map((s) => (
              <li key={s.n} className="flex gap-4 sm:gap-5">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-300 bg-zinc-50 text-sm font-semibold tabular-nums text-zinc-800"
                  aria-hidden
                >
                  {s.n}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-heading text-base font-semibold text-zinc-950">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                    <InlineRich>{s.text}</InlineRich>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        )}
        {tables.map((table, index) => (
          <DocTableBlock
            key={`${section.id}-table-${index}`}
            table={table}
            sectionId={section.id}
            index={index}
          />
        ))}
        {section.paragraphs?.map((p, i) => (
          <p
            key={i}
            className="mt-4 text-ds-prose leading-relaxed text-zinc-600"
          >
            <InlineRich>{p}</InlineRich>
          </p>
        ))}
        {section.bullets && (
          <ul className="mt-4 space-y-2.5 text-ds-prose leading-relaxed text-zinc-600">
            {section.bullets.map((b, i) => (
              <li key={`${section.id}-bullet-${i}`} className="flex gap-3">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400"
                  aria-hidden
                />
                <span>
                  <InlineRich>{b}</InlineRich>
                </span>
              </li>
            ))}
          </ul>
        )}
        {section.codeExamples && section.codeExamples.length > 0 && (
          <div className="mt-6 space-y-4">
            {section.codeExamples.map((ex, i) => (
              <div key={`${section.id}-code-${i}`}>
                {ex.title && (
                  <p className="text-sm font-medium text-zinc-700">{ex.title}</p>
                )}
                <pre className="mt-2 overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-left text-sm leading-relaxed text-zinc-100">
                  <code className="font-mono">{ex.code}</code>
                </pre>
              </div>
            ))}
          </div>
        )}
        {section.note && noteAtBottom && <DocNote>{section.note}</DocNote>}
        {section.links && section.links.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {section.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50/80 px-4 py-2 text-sm font-medium text-zinc-800 transition hover:border-zinc-300 hover:bg-zinc-100"
                >
                  {l.label}
                  <span className="text-zinc-400" aria-hidden>
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
