import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCoins,
  faChartPie,
  faClipboardCheck,
  faFilter,
  faLightbulb,
} from "@fortawesome/free-solid-svg-icons";

export default function EvaluatingSection() {
  const points = [
    { icon: faCoins, color: "text-white", label: "Predictable Cost Structure" },
    { icon: faChartPie, color: "text-[#0B162A]", label: "Volume-Based Fit Check" },
    { icon: faClipboardCheck, color: "text-white", label: "Feature-to-Need Alignment" },
    { icon: faFilter, color: "text-[#0B162A]", label: "Jurisdiction Scope Review" },
    { icon: faLightbulb, color: "text-white", label: "Clear ROI Assessment" },
  ];

  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        When considering Zamp for your business, it&#39;s essential to evaluate both its fit and its pricing
        model. Zamp is particularly well-suited for small businesses in Miami-Dade, Broward, and West Palm Beach
        counties that face
        complex&nbsp;tax
        compliance&nbsp;challenges. Its ability to handle multi-state tax requirements makes it
        an ideal choice for businesses that operate across state lines.</p>
      <p className="text-base text-white shadow-text pt-3">
        Zamp&#39;s pricing model is designed to be predictable and scalable, accommodating the growth of your
        business without unexpected costs. The platform offers a flat fee structure that covers all necessary
        filings, registrations, and compliance support. This approach ensures that businesses can budget
        accurately for compliance costs, avoiding the surprise fees that often accompany usage-based pricing
        models.</p>
      <p className="text-base text-white shadow-text pt-3">
        Geek @ Your Spot LLC provides a consultative approach to implementing Zamp, ensuring that the platform is
        tailored to the specific needs of each business. This includes a thorough assessment of current
        compliance processes and potential areas for improvement. By aligning Zamp&#39;s capabilities with the
        unique challenges of your business, Geek @ Your Spot LLC helps maximize the return on investment.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses evaluating Zamp, it is crucial to consider how the platform&#39;s features align with
        their compliance needs. Zamp&#39;s ability to automate complex tax tasks and provide expert support is a
        significant advantage for businesses that lack in-house tax expertise. Furthermore, the platform&#39;s
        integration capabilities ensure that it works seamlessly with existing systems, providing a
        comprehensive compliance solution.</p>
      <p className="text-base text-white shadow-text pt-3">
        In conclusion, Zamp offers a robust solution for businesses looking to simplify their tax compliance
        processes. Its predictable pricing model and tailored implementation make it a valuable asset for small
        businesses in the region. By partnering with Geek @ Your Spot LLC, businesses can leverage Zamp&#39;s full
        potential, ensuring compliance with ease and efficiency.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="evaluating-zamp-fit-and-pricing-model" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Evaluating Zamp: Fit and Pricing Model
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
              <h2 id="evaluating-zamp-fit-and-pricing-model-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Evaluating Zamp: Fit and Pricing Model
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
