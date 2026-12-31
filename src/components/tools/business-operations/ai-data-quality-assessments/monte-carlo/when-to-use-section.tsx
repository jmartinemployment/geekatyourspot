import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShieldHalved, faDatabase, faBullseye, faSitemap, faExpand } from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";
export default function WhenToUseSection() {
  const points = [
    { icon: faShieldHalved, color: "text-white", label: "Pipeline Reliability" },
    { icon: faDatabase, color: "text-[#0B162A]", label: "Trusted Ad Inputs" },
    { icon: faBullseye, color: "text-white", label: "Backed Ad Spend" },
    { icon: faSitemap, color: "text-[#0B162A]", label: "Complex Ecosystems" },
    { icon: faExpand, color: "text-white", label: "Scalable Growth" },
  ];

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 py-5">
            <div className="col-span-7">
              <h2 className="text-white text-left text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                When to Use</h2>
            </div>
            <div className="col-span-5"></div>
            <div className="col-span-12">
              <p className="text-base text-white shadow-text pt-3">Monte Carlo is particularly valuable for businesses that rely heavily on data-driven marketing strategies and need
                to ensure the integrity of their data. If your organization is struggling with inconsistent data quality or frequent
                data pipeline issues, Monte Carlo can provide the observability needed to maintain high data standards.</p>
              <p className="text-base text-white shadow-text pt-3">For companies in Miami-Dade, Broward, and Palm Beach counties looking to optimize their ad spend, Monte Carlo is a critical tool
                for ensuring that every dollar spent is backed by reliable data. This is especially true for businesses using&nbsp;<GlossaryLink slug="machine-learning" className="text-[#0B162A] hover:underline">AI-driven</GlossaryLink> tools like Omneky or AdCreative.ai, where the quality of input data directly impacts the effectiveness of
                ad campaigns.</p>
              <p className="text-base text-white shadow-text pt-3">Monte Carlo is also ideal for organizations that have a complex data ecosystem and require a scalable solution that
                can grow with their data needs. Whether you&#39;re a small business just starting with data observability or a large
                enterprise with extensive data infrastructure, Monte Carlo offers the flexibility and power to support your ad spend
                optimization goals.</p>
            </div>
          </div>
        </div >
      </section >
      <section className="min-h-screen bg-[#8C4E2A] text-white hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 py-5 place-items-center">
            <div className="col-span-7">
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                When to Use</h2>
              <p className="text-base text-white shadow-text pt-3">Monte Carlo is particularly valuable for businesses that rely heavily on data-driven marketing strategies and need
                to ensure the integrity of their data. If your organization is struggling with inconsistent data quality or frequent
                data pipeline issues, Monte Carlo can provide the observability needed to maintain high data standards.</p>
              <p className="text-base text-white shadow-text pt-3">For companies in Miami-Dade, Broward, and Palm Beach counties looking to optimize their ad spend, Monte Carlo is a critical tool
                for ensuring that every dollar spent is backed by reliable data. This is especially true for businesses using&nbsp;<GlossaryLink slug="machine-learning" className="text-[#0B162A] hover:underline">AI-driven</GlossaryLink> tools like Omneky or AdCreative.ai, where the quality of input data directly impacts the effectiveness of
                ad campaigns.</p>
              <p className="text-base text-white shadow-text pt-3">Monte Carlo is also ideal for organizations that have a complex data ecosystem and require a scalable solution that
                can grow with their data needs. Whether you&#39;re a small business just starting with data observability or a large
                enterprise with extensive data infrastructure, Monte Carlo offers the flexibility and power to support your ad spend
                optimization goals.</p>
            </div>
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
          </div>
        </div >
      </section >
    </>
  );
}
