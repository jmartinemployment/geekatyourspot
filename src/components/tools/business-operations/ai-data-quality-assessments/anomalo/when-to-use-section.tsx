import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDatabase, faLayerGroup, faPlug, faShieldHalved, faChartLine } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
export default function WhenToUseSection() {
  const points = [
    { icon: faDatabase, color: "text-white", label: "Data-Driven Teams" },
    { icon: faLayerGroup, color: "text-[#0B162A]", label: "Large-Scale Campaigns" },
    { icon: faPlug, color: "text-white", label: "AI Tool Pipelines" },
    { icon: faShieldHalved, color: "text-[#0B162A]", label: "Prevent Spend Waste" },
    { icon: faChartLine, color: "text-white", label: "Reliable Marketing ROI" },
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
              <p className="text-base text-white shadow-text pt-3">Anomalo is best utilized when businesses are focused on maximizing their marketing ROI through automated ad spend
                optimization. Here are scenarios where Anomalo proves particularly beneficial:</p>
              <ul className="text-base text-white shadow-text list-disc list-outside pl-3 space-y-2 pt-3">
                <li>Data-Driven&nbsp;Marketing: Businesses that rely heavily on data to drive their marketing strategies will benefit
                  from Anomalo&#39;s capabilities. By ensuring data accuracy, Anomalo supports tools like&nbsp;<Link id="tools-marketing-anomalo-when-to-use-optimove" href="/tools/marketing/optimove" className="text-[#0B162A] hover:underline">Optimove</Link>&nbsp;that
                  require precise input to deliver effective results.</li>
                <li>Large-Scale Campaigns: For companies running extensive marketing campaigns across multiple platforms,
                  maintaining data integrity is crucial. Anomalo helps in monitoring these large datasets to prevent data
                  issues from affecting campaign performance.</li>
                <li>Integration with AI Tools: If your marketing strategy involves the use of AI tools like Smartly.io, Anomalo
                  ensures that the data feeding into these systems is reliable, enhancing their overall effectiveness.</li>
                <li>Preventing Ad Spend Waste: Businesses looking to cut down on wasted ad spend will find Anomalo invaluable.
                  By catching data anomalies early, it helps prevent flawed data from leading to inefficient marketing spend.</li>
              </ul>
              <p className="text-base text-white shadow-text pt-3">By incorporating Anomalo into their data management strategy, businesses can ensure that their marketing efforts are
                built on a foundation of reliable data. This not only supports the use of automated ad spend optimization tools but
                also enhances overall marketing performance, leading to better ROI and more efficient use of marketing budgets.</p>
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
              <p className="text-base text-white shadow-text pt-3">Anomalo is best utilized when businesses are focused on maximizing their marketing ROI through automated ad spend
                optimization. Here are scenarios where Anomalo proves particularly beneficial:</p>
              <ul className="text-base text-white shadow-text list-disc list-outside pl-3 space-y-2 pt-3">
                <li>Data-Driven&nbsp;Marketing: Businesses that rely heavily on data to drive their marketing strategies will benefit
                  from Anomalo&#39;s capabilities. By ensuring data accuracy, Anomalo supports tools like&nbsp;<Link id="tools-marketing-anomalo-when-to-use-optimove-lg" href="/tools/marketing/optimove" className="text-[#0B162A] hover:underline">Optimove</Link>&nbsp;that
                  require precise input to deliver effective results.</li>
                <li>Large-Scale Campaigns: For companies running extensive marketing campaigns across multiple platforms,
                  maintaining data integrity is crucial. Anomalo helps in monitoring these large datasets to prevent data
                  issues from affecting campaign performance.</li>
                <li>Integration with AI Tools: If your marketing strategy involves the use of AI tools like Smartly.io, Anomalo
                  ensures that the data feeding into these systems is reliable, enhancing their overall effectiveness.</li>
                <li>Preventing Ad Spend Waste: Businesses looking to cut down on wasted ad spend will find Anomalo invaluable.
                  By catching data anomalies early, it helps prevent flawed data from leading to inefficient marketing spend.</li>
              </ul>
              <p className="text-base text-white shadow-text pt-3">By incorporating Anomalo into their data management strategy, businesses can ensure that their marketing efforts are
                built on a foundation of reliable data. This not only supports the use of automated ad spend optimization tools but
                also enhances overall marketing performance, leading to better ROI and more efficient use of marketing budgets.</p>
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
