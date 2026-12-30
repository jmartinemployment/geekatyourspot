
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullseye,
  faPlug,
  faCoins,
  faClipboardCheck,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";

export default function EvaluatingSection() {
  const points = [
    { icon: faBullseye, color: "text-white", label: "Built for Digital Sellers" },
    { icon: faPlug, color: "text-[#0B162A]", label: "Multi-Channel Aggregation" },
    { icon: faCoins, color: "text-white", label: "Transparent Tiered Pricing" },
    { icon: faClipboardCheck, color: "text-[#0B162A]", label: "Instant Audit-Ready Reports" },
    { icon: faHandshake, color: "text-white", label: "Guided Partner Onboarding" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Judging whether Quaderno is right for your business starts with understanding what it is built for, and
        what it is not. Quaderno is designed for small businesses selling digital
        products,&nbsp;SaaS,
        or running e-commerce across state lines. Its sweet spot is companies that have outgrown manual tracking
        but do not have the budget or appetite for a heavy enterprise tax platform.</p>
      <p className="text-base text-white shadow-text pt-3">
        The fit question comes down to three points: your sales complexity, your stack, and your growth plans.
        If you operate in multiple states, use more than one payment processor, or sell through several online
        channels, Quaderno’s ability to centralize compliance is a direct match. The platform is
        stack-independent, so it pulls data from Stripe, PayPal, Braintree, Shopify, WooCommerce, Amazon FBA,
        and more. This is a sharp contrast to tools that only work if you run all sales through a single
        processor. For businesses that have grown beyond a single-gateway setup, Quaderno can aggregate every
        channel into one compliance view.</p>
      <p className="text-base text-white shadow-text pt-3">
        If your business is entirely physical goods with massive inventory and needs multi-tier customs clearing
        or freight weight management, Quaderno is not the right fit. It is not built for large enterprises with
        deep&nbsp;ERP&nbsp;integrations
        or for companies that need complex customs brokerage. For most small firms in South Florida, digital
        agencies,&nbsp;SaaS,
        e-commerce, the platform’s focus on digital sales, recurring billing, and cross-border VAT/GST/Sales Tax
        is exactly what you need.</p>
      <p className="text-base text-white shadow-text pt-3">
        When it comes to pricing, Quaderno publishes its tiers and volume scaling directly on its website. The
        model is transparent: you can see the cost structure before you buy, and there are no hidden
        per-transaction fees layered on top of payment processing charges. This is especially important for
        small businesses that need to budget for compliance without surprise costs. The pay-as-you-grow
        structure means you do not lock into a plan that is too large for your current volume, but you can scale
        up as your sales expand into more states or countries.</p>
      <p className="text-base text-white shadow-text pt-3">
        A buyer should also weigh how Quaderno handles reporting and filing. The platform offers instant,
        jurisdiction-specific reports that are ready for filing or sharing with your accountant. Reports break
        down gross sales, taxable sales, and tax collected by state, city, or country. You can download these
        with a click, and they update daily, covering all connected channels. For businesses that want to file
        in-house or through an accountant, this level of detail means you spend less time preparing returns and
        more time actually running your business.</p>
      <p className="text-base text-white shadow-text pt-3">
        Support and onboarding are another area to consider. Quaderno’s self-serve onboarding is fast, but the
        real value for most small businesses comes from working with a local partner like Geek @ Your Spot LLC. They
        handle the migration of historical sales data, configure the integrations, and train your team. This
        shortens the go-live timeline and reduces the risk of missing a compliance trigger during the
        transition. If you have ever tried to set up tax automation on your own and ended up with duplicate
        invoices or missed alerts, you know how costly a misstep can be.</p>
      <p className="text-base text-white shadow-text pt-3">
        One point of evidence: Quaderno’s track record with small businesses is strong. Clients like Vivir al
        M&#225;ximo report 100% tax accuracy on every invoice, and The Yoga Class has used the platform for over
        five years without switching. While your results will depend on your configuration and sales patterns,
        the underlying automation is proven for small digital sellers who need to scale without adding
        headcount.</p>
      <p className="text-base text-white shadow-text pt-3">
        To sum up, the right buyer for Quaderno is a small to mid-sized business selling digital or subscription
        products across multiple states, looking for a tool that integrates with their current stack, automates
        threshold monitoring, and delivers instant, audit-ready reports. The pricing model is published,
        transparent, and scales as you grow. The platform is not built for massive inventory or deep logistics
        needs, but for most growing businesses in Miami-Dade, Broward, and Palm Beach, it is a direct fit for
        the realities of AI Multi-State Sales Tax.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-to-evaluate-quaderno-fit-limitations-and-pricing-model-for-small-businesses" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Evaluate Quaderno: Fit, Limitations, and Pricing Model for Small Businesses
              </h2>
            </div>
            <div className="col-span-12">{body}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center min-h-screen">
              <ul className="flex flex-col items-center gap-8 text-center">
                {points.map((point) => (
                  <li key={point.label} className="flex flex-col items-center">
                    <FontAwesomeIcon
                      icon={point.icon}
                      className={point.color}
                      style={{ width: "5.5rem", height: "5.5rem" }}
                    />
                    <p className="pt-3 text-lg font-bold uppercase tracking-wide text-white shadow-text">
                      {point.label}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-7">
              <h2 id="how-to-evaluate-quaderno-fit-limitations-and-pricing-model-for-small-businesses-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How to Evaluate Quaderno: Fit, Limitations, and Pricing Model for Small Businesses
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
