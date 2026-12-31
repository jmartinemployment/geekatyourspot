import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShieldHalved, faPlug, faBullseye, faRobot, faChartLine } from "@fortawesome/free-solid-svg-icons";

export default function WhenToUseSection() {
  const points = [
    { icon: faShieldHalved, color: "text-white", label: "Critical Data Integrity" },
    { icon: faPlug, color: "text-[#0B162A]", label: "CRM Stack Validation" },
    { icon: faBullseye, color: "text-white", label: "Consistent Ad Results" },
    { icon: faRobot, color: "text-[#0B162A]", label: "Automated Checks" },
    { icon: faChartLine, color: "text-white", label: "Higher Team Efficiency" },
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
              <p className="text-base text-white shadow-text pt-3">Great Expectations is best used when businesses need to ensure high data quality for their automated ad spend
                optimization efforts. It is particularly useful in scenarios where data integrity is critical to the success of ad
                campaigns. For instance, companies employing Salesforce Einstein or HubSpot for marketing automation&nbsp;can benefit
                from integrating Great Expectations to validate the data flowing into these platforms, ensuring more accurate&nbsp;analytics and reporting.</p>
              <p className="text-base text-white shadow-text pt-3">Businesses experiencing inconsistent ad performance due to poor data quality should consider using Great
                Expectations to identify and rectify data issues. By implementing this tool, companies can achieve more consistent
                and reliable results from their ad spend optimization efforts, ultimately leading to better ROI and more efficient
                use of marketing budgets.</p>
              <p className="text-base text-white shadow-text pt-3">Moreover, Great Expectations is ideal for organizations looking to automate their data validation processes as part
                of a broader digital transformation strategy. It allows businesses to focus on strategic initiatives by reducing the
                time spent on manual data checks and corrections, thus enhancing overall productivity and efficiency.</p>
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
              <p className="text-base text-white shadow-text pt-3">Great Expectations is best used when businesses need to ensure high data quality for their automated ad spend
                optimization efforts. It is particularly useful in scenarios where data integrity is critical to the success of ad
                campaigns. For instance, companies employing Salesforce Einstein or HubSpot for marketing automation&nbsp;can benefit
                from integrating Great Expectations to validate the data flowing into these platforms, ensuring more accurate&nbsp;analytics and reporting.</p>
              <p className="text-base text-white shadow-text pt-3">Businesses experiencing inconsistent ad performance due to poor data quality should consider using Great
                Expectations to identify and rectify data issues. By implementing this tool, companies can achieve more consistent
                and reliable results from their ad spend optimization efforts, ultimately leading to better ROI and more efficient
                use of marketing budgets.</p>
              <p className="text-base text-white shadow-text pt-3">Moreover, Great Expectations is ideal for organizations looking to automate their data validation processes as part
                of a broader digital transformation strategy. It allows businesses to focus on strategic initiatives by reducing the
                time spent on manual data checks and corrections, thus enhancing overall productivity and efficiency.</p>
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
