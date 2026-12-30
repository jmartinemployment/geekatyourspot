
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClipboardCheck,
  faPuzzlePiece,
  faServer,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";

export default function SequenceSection() {
  const points = [
    { icon: faClipboardCheck, color: "text-white", label: "1. Needs Assessment" },
    { icon: faPuzzlePiece, color: "text-[#0B162A]", label: "2. Tech Stack Selection" },
    { icon: faServer, color: "text-white", label: "3. Data Migration & Sync" },
    { icon: faRocket, color: "text-[#0B162A]", label: "4. Pilot Rollout & Validation" },
  ];

  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Rolling out an automated&nbsp;cash flow
        forecasting&nbsp;system involves a structured sequence of steps tailored to ensure a smooth
        transition from manual processes to automated efficiency. For businesses in Miami-Dade, Broward, and West
        Palm Beach counties, following a clear roadmap can drastically reduce the time and effort required to
        achieve full implementation.</p>
      <p className="text-base text-white shadow-text pt-3">
        The first step is a comprehensive needs assessment. This involves understanding your current workflow,
        identifying pain points, and determining the specific requirements of your business. Engaging with a
        consultancy like Geek @ Your Spot LLC, which offers a free consultation, can provide valuable insights into
        potential areas for improvement and alignment with business objectives.</p>
      <p className="text-base text-white shadow-text pt-3">
        Next, select the appropriate technology stack. This choice is critical as it determines the tools that will
        form the backbone of your automated system. Tools like Floatapp, which provides a visual cash flow forecast
        from your accounting data, can be integrated during this phase to ensure that your financial projections are
        both accurate and actionable.</p>
      <p className="text-base text-white shadow-text pt-3">
        Once the technology is in place, the focus shifts to data migration and integration. This phase involves
        transferring existing data from spreadsheets and other systems into the new platform. Ensuring data
        integrity during this transfer is paramount. Tools like Cashflowfrog, which handle multi-entity
        consolidation and scenario planning, can aid in this process by offering robust data management
        capabilities.</p>
      <p className="text-base text-white shadow-text pt-3">
        Finally, conduct a pilot implementation. This trial run allows you to test the system in a controlled
        environment, identify any issues, and make necessary adjustments before a full-scale rollout. For instance,
        using Clockwork&#39;s quick setup capabilities, you can connect your financial systems and start generating
        cash flow forecasts within minutes, allowing for rapid validation of the new system.</p>
      <p className="text-base text-white shadow-text pt-3">
        By following this sequence, businesses can transition smoothly to an automated cash flow forecasting system,
        ensuring that the benefits of real-time financial insights are realized without disruption to daily
        operations.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#024059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="the-sequence-of-implementing-cash-flow-forecasting" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                The Sequence of Implementing Cash Flow Forecasting
              </h2>
            </div>
            <div className="col-span-12">{body}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#024059] text-white py-5 hidden lg:block">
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
              <h2 id="the-sequence-of-implementing-cash-flow-forecasting-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                The Sequence of Implementing Cash Flow Forecasting
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
