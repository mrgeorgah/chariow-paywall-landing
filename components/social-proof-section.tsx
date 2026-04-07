import Image from "next/image";
import { landingSocialProof } from "@/lib/landing-content";

function SegmentIcon({ kind }: { kind: "press" | "blog" | "news" }) {
  const common = "h-6 w-6 text-zinc-500";
  if (kind === "press") {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 5h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V7a2 2 0 012-2z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M8 9h4M8 12h8M8 15h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "blog") {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 20h9M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4L16.5 3.5z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 8v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const segmentKinds = ["press", "blog", "news"] as const;

export function SocialProofSection() {
  return (
    <section
      className="border-b border-zinc-200/70 bg-zinc-50/50 ds-section-y-xl"
      aria-labelledby="social-proof-heading"
    >
      <div className="mx-auto max-w-content px-4 text-center sm:px-6">
        <p className="ds-kicker">{landingSocialProof.kicker}</p>
        <h2
          id="social-proof-heading"
          className="ds-section-title mx-auto mt-4 max-w-3xl leading-snug"
        >
          {landingSocialProof.title}
        </h2>
        <p className="ds-lead mx-auto mt-6 max-w-2xl">
          {landingSocialProof.description}
        </p>
        <div className="mt-14 flex flex-col items-stretch gap-6 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-8">
          <div className="ds-card flex flex-col items-center justify-center px-10 py-8 sm:min-w-[14rem]">
            <Image
              src={landingSocialProof.featuredLogo.src}
              alt={landingSocialProof.featuredLogo.name}
              width={160}
              height={44}
              className="h-10 w-auto max-w-[10rem] object-contain opacity-95"
              unoptimized
            />
            <p className="mt-4 text-sm font-medium text-zinc-800">
              {landingSocialProof.featuredLogo.name}
            </p>
            <p className="mt-1 text-xs text-zinc-500">Référence client</p>
          </div>
          {landingSocialProof.segments.map((seg, i) => (
            <div
              key={seg.title}
              className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-zinc-200/90 bg-zinc-50/80 px-8 py-7 text-center sm:min-w-[12rem] sm:max-w-[14rem]"
            >
              <SegmentIcon kind={segmentKinds[i] ?? "news"} />
              <p className="mt-4 text-sm font-semibold text-zinc-900">{seg.title}</p>
              <p className="mt-1 text-xs text-zinc-500">{seg.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
