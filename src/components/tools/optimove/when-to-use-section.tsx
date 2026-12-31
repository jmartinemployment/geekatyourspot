import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBullseye, faChartLine, faPlug, faBolt, faRocket } from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";
export default function WhenToUseSection() {
  const points = [
    { icon: faBullseye, color: "text-white", label: "Eliminate Ad Waste" },
    { icon: faChartLine, color: "text-[#0B162A]", label: "Maximize Marketing ROI" },
    { icon: faPlug, color: "text-white", label: "CRM Stack Integration" },
    { icon: faBolt, color: "text-[#0B162A]", label: "Real-Time Adjustments" },
    { icon: faRocket, color: "text-white", label: "Competitive Edge" },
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
              <p className="text-base text-white shadow-text pt-3">Optimove is ideal for businesses that are ready to move beyond traditional ad management methods and embrace
                automated ad spend optimization. Companies facing challenges with inefficient ad spend, inconsistent campaign
                results, and complex data analysis will find Optimove particularly beneficial.</p>
              <p className="text-base text-white shadow-text pt-3">If your business operates in a competitive market like Miami-Dade, Broward, or Palm Beach counties, where maximizing marketing&nbsp;ROI is essential, Optimove can provide the edge needed to stay ahead. Its ability to automate campaign adjustments
                and provide real-time insights makes it a valuable tool for businesses looking to enhance their marketing strategies
                without increasing operational workload.</p>
              <p className="text-base text-white shadow-text pt-3">Furthermore, businesses already using tools like Salesforce Einstein or HubSpot can integrate Optimove to further
                enhance their <GlossaryLink slug="engagement-rate" className="text-[#0B162A] hover:underline">customer engagement</GlossaryLink> and marketing efforts. The platform’s ability to work seamlessly with existing
                systems makes it an attractive option for businesses looking to optimize their ad spend without overhauling their
                entire marketing infrastructure.</p>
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
              <p className="text-base text-white shadow-text pt-3">Optimove is ideal for businesses that are ready to move beyond traditional ad management methods and embrace
                automated ad spend optimization. Companies facing challenges with inefficient ad spend, inconsistent campaign
                results, and complex data analysis will find Optimove particularly beneficial.</p>
              <p className="text-base text-white shadow-text pt-3">If your business operates in a competitive market like Miami-Dade, Broward, or Palm Beach counties, where maximizing marketing&nbsp;ROI is essential, Optimove can provide the edge needed to stay ahead. Its ability to automate campaign adjustments
                and provide real-time insights makes it a valuable tool for businesses looking to enhance their marketing strategies
                without increasing operational workload.</p>
              <p className="text-base text-white shadow-text pt-3">Furthermore, businesses already using tools like Salesforce Einstein or HubSpot can integrate Optimove to further
                enhance their <GlossaryLink slug="engagement-rate" className="text-[#0B162A] hover:underline">customer engagement</GlossaryLink> and marketing efforts. The platform’s ability to work seamlessly with existing
                systems makes it an attractive option for businesses looking to optimize their ad spend without overhauling their
                entire marketing infrastructure.</p>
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
