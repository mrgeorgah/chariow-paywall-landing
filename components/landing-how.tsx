import { FadeInOnScroll } from "@/components/fade-in-on-scroll";
import { landingHow } from "@/lib/landing-content";

const stepIcons = [
  <svg
    key="1"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="text-zinc-900"
    aria-hidden
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>,
  <svg
    key="2"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="text-zinc-900"
    aria-hidden
  >
    <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
  </svg>,
  <svg
    key="3"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="text-zinc-900"
    aria-hidden
  >
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>,
  <svg
    key="4"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="text-zinc-900"
    aria-hidden
  >
    <rect x="1" y="4" width="22" height="16" rx="2" />
    <line x1="1" y1="10" x2="23" y2="10" />
  </svg>,
];

export function LandingHowSection() {
  return (
    <section id="how" className="bg-zinc-950 text-white ds-section-y-2xl">
      <FadeInOnScroll className="mx-auto max-w-content px-4 sm:px-6">
        <p className="ds-kicker mb-4 text-zinc-400">{landingHow.kicker}</p>
        <h2 className="font-heading text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl">
          {landingHow.titleLine1}
          <br />
          {landingHow.titleLine2}
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400/95">
          {landingHow.intro}
        </p>
        <div className="mt-14 grid overflow-hidden rounded-2xl border border-zinc-800 sm:grid-cols-2 lg:grid-cols-4">
          {landingHow.steps.map((step, index) => (
            <div
              key={step.title}
              className="relative border-b border-zinc-800 p-8 transition-colors last:border-b-0 hover:bg-zinc-900/50 sm:p-9 sm:[&:nth-child(1)]:border-b sm:[&:nth-child(1)]:border-r sm:[&:nth-child(2)]:border-b sm:[&:nth-child(3)]:border-r sm:[&:nth-child(3)]:border-b-0 sm:[&:nth-child(4)]:border-b-0 lg:[&:nth-child(-n+4)]:border-b-0 lg:[&:nth-child(1)]:border-r lg:[&:nth-child(2)]:border-r lg:[&:nth-child(3)]:border-r lg:[&:nth-child(4)]:border-r-0"
            >
              <span className="ds-step-num text-zinc-800">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-zinc-900">
                {stepIcons[index]}
              </div>
              <h3 className="text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {step.body}
              </p>
              {index < landingHow.steps.length - 1 ? (
                <div
                  className="absolute right-0 top-1/2 z-[2] hidden h-7 w-7 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-xl bg-brand text-zinc-900 lg:flex"
                  aria-hidden
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </FadeInOnScroll>
    </section>
  );
}
