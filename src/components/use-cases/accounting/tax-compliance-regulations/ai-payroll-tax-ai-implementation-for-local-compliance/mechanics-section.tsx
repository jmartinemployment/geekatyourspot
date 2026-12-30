import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullseye,
  faMagnifyingGlass,
  faLayerGroup,
  faPlug,
  faGauge,
  faArrowsRotate,
} from "@fortawesome/free-solid-svg-icons";

export default function MechanicsSection() {
  const points = [
    { icon: faBullseye, color: "text-white", label: "1. Define Business Goals" },
    { icon: faMagnifyingGlass, color: "text-[#0B162A]", label: "2. Audit Raw Data" },
    { icon: faLayerGroup, color: "text-white", label: "3. Pick Automation Stack" },
    { icon: faPlug, color: "text-[#0B162A]", label: "4. Integrate & Test" },
    { icon: faGauge, color: "text-white", label: "5. Monitor Compliance" },
    { icon: faArrowsRotate, color: "text-[#0B162A]", label: "6. Review & Adapt" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Getting payroll tax and worker classification right in South Florida is not about running payroll
        software and hoping for the best. It takes a step-by-step approach that closes every common
        loophole before a state agency or the IRS finds it for you. Here is how Geek @ Your Spot LLC’s method
        actually works on the ground, from first call to ongoing safety net, using a mix of automation, local
        expertise, and partner platforms proven in real operations.</p>
      <ol className="list-decimal list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Start with business objectives. The first conversation is not about which tool to buy. It’s about what you need to protect. For most small teams, the goal is to keep every worker paid on time, every tax filed correctly, and every classification decision defensible if an auditor ever calls. In practice, that means mapping where your business uses contractors, when you add seasonal staff, and which locations trigger new local rules. This gets written down, not left to memory.</li>
        <li>Assess your raw data. Before even thinking about implementation, we review your payroll, contractor rosters, and accounting records for gaps. If your worker list is spread across a spreadsheet, email, and an old payroll app, that gets flagged right away. We look for missing Social Security numbers, outdated addresses, unsigned W-9s, or contractors who look like employees on paper. This is where many businesses stall, because bad data means bad compliance.</li>
        <li>Pick the right automation tool for the mix. Here, the partner platforms earn their keep.&nbsp;<Link id={`use-cases-accounting-ai-payroll-tax-mechanics-gusto${idSuffix}`} href="/tools/accounting/tax-compliance-regulations/ai-payroll-tax/gusto" className="text-[#0B162A] hover:underline">Gusto</Link>&nbsp;is the go-to for small businesses juggling regular staff and 1099s in South Florida because it automatically calculates, files, and remits payroll taxes at the federal, state, and city level, and keeps up with annual wage base changes without you having to lift a finger. If your business needs to keep a clean line between employees and contractors, Gusto’s classification workflows help keep those boundaries clear and prevent you from running afoul of IRS rules.&nbsp;<Link id={`use-cases-accounting-ai-payroll-tax-mechanics-rippling${idSuffix}`} href="/tools/accounting/tax-compliance-regulations/ai-payroll-tax/rippling" className="text-[#0B162A] hover:underline">Rippling</Link>&nbsp;is ideal when you need a compliance engine that not only flags risks but lets you fix them instantly, for example by discovering a misclassified worker and updating their status and paperwork in one click, with a full audit trail.&nbsp;<Link id={`use-cases-accounting-ai-payroll-tax-mechanics-deel${idSuffix}`} href="/tools/accounting/tax-compliance-regulations/ai-payroll-tax/deel" className="text-[#0B162A] hover:underline">Deel</Link>&nbsp;is the answer if your risk is contractor misclassification and you need someone else to assume the legal liability. Deel’s Contractor of Record service steps in as the legal employer for your freelancers, so you’re not the one on the hook if a state agency decides your “consultant” is actually an employee.&nbsp;<Link id={`use-cases-accounting-ai-payroll-tax-mechanics-justworks${idSuffix}`} href="/tools/accounting/tax-compliance-regulations/ai-payroll-tax/justworks" className="text-[#0B162A] hover:underline">Justworks</Link>&nbsp;is the platform for teams who want to hand off the paperwork and tax headaches entirely. It actively manages FICA, handles all required tax form filings, and gives you access to live HR support when the rules get fuzzy.&nbsp;<Link id={`use-cases-accounting-ai-payroll-tax-mechanics-adp${idSuffix}`} href="/tools/accounting/tax-compliance-regulations/ai-payroll-tax/adp" className="text-[#0B162A] hover:underline">ADP</Link>&nbsp;is the heavy lifter for businesses with staff across multiple sites or states, scaling from one employee to hundreds, and providing 24/7 compliance and payroll support, so there is no more waiting on hold when a tax notice arrives.</li>
        <li>Integrate, test, and train in the real world. Implementation is not just turning on a tool. It’s mapping your payroll cycles, syncing with QuickBooks or your accounting package, and running test payrolls to catch anything the old process missed. We validate that every worker is coded right, taxes calculate correctly, and reports match what your accountant or bookkeeper expects. Any errors are fixed before the first real payroll run.</li>
        <li>Lock down ongoing compliance and monitoring. Set-and-forget is a myth. Automated alerts flag missing or incorrect identification numbers before payroll runs, and compliance dashboards show real-time status of every worker. Rippling’s Compliance 360 module and Deel’s Compliance Hub keep you ahead of regulatory changes and flag any risk before it becomes a penalty. Justworks and ADP both include direct support lines, so if an agency sends a notice or you get an audit letter, you get real help, not just a chatbot.</li>
        <li>Continuous improvement and local updates. Once the system is live, it doesn’t sit still. Tax rules and thresholds change every year, especially for a South Florida business, where a single remote worker who moves to another state can trigger a new registration and filing requirement. The platform updates itself, and we review quarterly to make sure nothing in your business has shifted out of compliance. If your workforce expands, contracts, or changes shape, the tools and process adapt with you.</li>
      </ol>
      <p className="text-base text-white shadow-text pt-3">
        For the Miami landscaping crew in the opening example, this means every Friday payroll run is now a
        controlled, error-checked process. W-2s and 1099s are generated and filed electronically, contractors
        are flagged if their status changes, and the owner gets a real dashboard view, with no more scrambling for
        paperwork and no more hoping the IRS doesn’t notice a misclassification. The risk is locked down, and the
        business can focus on growth, not firefighting compliance.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="how-the-ai-payroll-tax-approach-actually-works-step-by-step" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How the AI Payroll Tax Approach Actually Works, Step by Step
              </h2>
            </div>
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="how-the-ai-payroll-tax-approach-actually-works-step-by-step-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How the AI Payroll Tax Approach Actually Works, Step by Step
              </h2>
              {body("-lg")}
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
        </div>
      </section>
    </>
  );
}
