import { FadeInOnScroll } from "@/components/fade-in-on-scroll";
import { PaymentMarquee } from "@/components/payment-marquee";
import { PaymentSectionShell } from "@/components/payment-section-shell";
import { landingPayments } from "@/lib/landing-content";

export function HomePaymentMarqueeSection() {
  return (
    <section
      id="paiements"
      className="border-b border-zinc-200/70 bg-white ds-section-y-xl"
    >
      <FadeInOnScroll className="mx-auto w-full min-w-0 max-w-content px-4 sm:px-6">
        <p className="ds-kicker">{landingPayments.kicker}</p>
        <h2 className="ds-section-title mt-4 max-w-full text-balance sm:max-w-3xl">
          {landingPayments.titleLine1}{" "}
          {landingPayments.titleLine2Before}
          <span className="font-semibold text-brand">{landingPayments.titleEm}</span>
        </h2>
        <p className="ds-lead mt-6 max-w-2xl">
          {landingPayments.intro}
        </p>
      </FadeInOnScroll>
      <div className="mt-14">
        <PaymentSectionShell>
          <PaymentMarquee />
        </PaymentSectionShell>
      </div>
    </section>
  );
}
