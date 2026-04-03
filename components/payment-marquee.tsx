import Image from "next/image";
import type { PaymentMethod } from "@/lib/payment-methods";
import {
  paymentMarqueeRowA,
  paymentMarqueeRowB,
  paymentMethods,
} from "@/lib/payment-methods";

function PaymentPill({
  file,
  label,
  className = "",
}: PaymentMethod & { className?: string }) {
  return (
    <div
      className={`ds-card inline-flex max-w-full shrink-0 items-center justify-center gap-3 px-4 py-3 sm:gap-4 sm:px-5 sm:py-3.5 ${className}`}
    >
      <Image
        src={`/${file}`}
        alt=""
        width={40}
        height={40}
        className="h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10"
        unoptimized
      />
      <span className="min-w-0 whitespace-nowrap text-center text-sm font-medium leading-none text-zinc-950 sm:text-base">
        {label}
      </span>
    </div>
  );
}

function MarqueeTrack({
  items,
  variant,
}: {
  items: PaymentMethod[];
  variant: "a" | "b";
}) {
  const loop = [...items, ...items];
  const motionClass = variant === "a" ? "marquee-pay-a" : "marquee-pay-b";

  return (
    <div
      className={`marquee-pay-track inline-flex flex-nowrap gap-4 sm:gap-5 ${motionClass} will-change-transform`}
    >
      {loop.map((item, i) => (
        <PaymentPill key={`${item.file}-${variant}-${i}`} {...item} />
      ))}
    </div>
  );
}

/** Mobile : colonne défilante + boucle (translateY -50%). */
function MarqueeTrackVertical({ items }: { items: PaymentMethod[] }) {
  const loop = [...items, ...items];
  return (
    <div className="marquee-pay-track-y flex flex-col items-center gap-3 marquee-pay-y will-change-transform">
      {loop.map((item, i) => (
        <PaymentPill key={`${item.file}-y-${i}`} {...item} className="w-fit" />
      ))}
    </div>
  );
}

export function PaymentMarquee() {
  return (
    <div className="w-full">
      {/* Mobile : défilement vertical + fondus haut / bas */}
      <div className="relative mx-auto h-[min(46vh,22rem)] w-full max-w-lg overflow-hidden px-4 sm:hidden">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-14 bg-gradient-to-b from-white via-white/95 to-transparent"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 bg-gradient-to-t from-white via-white/95 to-transparent"
          aria-hidden
        />
        <div className="relative h-full overflow-hidden">
          <MarqueeTrackVertical items={paymentMethods} />
        </div>
      </div>

      <div className="hidden w-full flex-col gap-5 sm:flex">
        <div className="relative w-full min-w-0 overflow-hidden py-2">
          <MarqueeTrack items={paymentMarqueeRowA} variant="a" />
        </div>
        <div className="relative w-full min-w-0 overflow-hidden py-2">
          <MarqueeTrack items={paymentMarqueeRowB} variant="b" />
        </div>
      </div>
    </div>
  );
}
