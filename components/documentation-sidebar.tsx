import { SiteCtaPrimaryLink } from "@/components/site-cta-row";
import { docSections, DOC_NAV_GROUPS } from "@/content/doc-data";

function navTitle(sectionId: string) {
  const s = docSections.find((x) => x.id === sectionId);
  return (
    s?.title
      .replace(/^Étape\s+\d+\s*:\s*/i, "")
      .replace(/^\d+\.\s*/, "") ?? sectionId
  );
}

export function DocumentationSidebar() {
  return (
    <nav
      className="rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-card ring-1 ring-zinc-100/80 sm:p-5"
      aria-label="Sommaire de la documentation"
    >
      <p className="ds-kicker">Sommaire</p>
      <div className="mt-4 max-h-[min(70vh,36rem)] space-y-6 overflow-y-auto pr-1">
        {DOC_NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
              {group.label}
            </p>
            <ul className="mt-2 space-y-0.5 border-l border-zinc-200 pl-3">
              {group.ids.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="block rounded-r-lg py-1.5 pl-2 text-sm text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900"
                  >
                    {navTitle(id)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
            Aide
          </p>
          <ul className="mt-2 space-y-0.5 border-l border-zinc-200 pl-3">
            <li>
              <a
                href="#faq"
                className="block rounded-r-lg py-1.5 pl-2 text-sm font-medium text-zinc-800 transition hover:bg-zinc-100 hover:text-zinc-950"
              >
                FAQ technique
              </a>
            </li>
          </ul>
        </div>
      </div>
      <SiteCtaPrimaryLink href="/support" variant="sidebar">
        Contacter le support
      </SiteCtaPrimaryLink>
    </nav>
  );
}
