
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGlobe,
  faLock,
  faPlug,
  faRobot,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";

const points = [
  { icon: faPlug, color: "text-white", label: "Direct ERP Synchronization" },
  { icon: faGlobe, color: "text-[#0B162A]", label: "120+ Currencies & Built-In FX" },
  { icon: faRobot, color: "text-white", label: "AI & OCR Invoice Capture" },
  { icon: faUsers, color: "text-[#0B162A]", label: "Self-Service Supplier Portal" },
  { icon: faLock, color: "text-white", label: "Fraud & Compliance Screening" },
];

export default function ArchitectureSection() {
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Tipalti is designed to streamline AI Payment Execution by automating complex financial
        processes. At its core, Tipalti integrates seamlessly with existing&nbsp;
        ERP&nbsp;and
        accounting systems, ensuring that payment data flows smoothly without manual intervention. This
        integration is crucial for small businesses aiming to reduce errors and save time. By connecting
        directly to platforms like QuickBooks Online, Tipalti automates the entire accounts payable process,
        from invoice capture to payment reconciliation.</p>
      <p className="text-base text-white shadow-text pt-3">
        The platform supports multi-currency transactions, enabling businesses to handle payments in over 120
        currencies across 200 countries. This global reach is facilitated by Tipalti&#39;s built-in foreign
        exchange (FX) capabilities, which offer competitive conversion rates and reduce the complexity of
        managing international payments. By automating currency conversions and compliance checks, Tipalti
        helps businesses avoid costly errors and regulatory penalties.</p>
      <p className="text-base text-white shadow-text pt-3">
        Tipalti&#39;s architecture includes a robust set of features designed to enhance financial
        operations. The system automates invoice data capture using optical character recognition (OCR)
        and&nbsp;
        artificial intelligence,
        minimizing the need for manual data entry. This not only speeds up the process but also increases data
        accuracy, reducing the risk of duplicate payments and compliance issues.</p>
      <p className="text-base text-white shadow-text pt-3">
        Another key component of Tipalti&#39;s architecture is its self-service supplier portal, which
        facilitates supplier onboarding and management. Suppliers can input their information, choose their
        preferred payment methods, and track payment statuses independently. This reduces the administrative
        burden on finance teams and enhances supplier relationships by providing transparency and control over
        payment processes.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses with multiple subsidiaries, Tipalti offers multi-entity management capabilities. This
        allows companies to standardize processes across different entities while accommodating local
        compliance and currency requirements. By providing a unified platform for managing diverse financial
        operations, Tipalti supports scalability and growth without adding operational complexity.</p>
      <p className="text-base text-white shadow-text pt-3">
        Security and compliance are integral to Tipalti&#39;s design. The platform includes features like
        fraud detection, compliance screening, and audit trails to ensure that all transactions are secure and
        meet regulatory standards. By automating these processes, Tipalti reduces the risk of fraud and
        enhances the overall integrity of financial operations.</p>
      <p className="text-base text-white shadow-text pt-3">
        In summary, Tipalti&#39;s architecture is built to handle the complexities of AI Payment Execution. By integrating with existing systems, supporting global transactions, and automating
        critical processes, Tipalti offers a comprehensive solution for small businesses looking to optimize
        their accounts payable operations.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="tipaltis-core-mechanics-and-architecture">
                Tipalti&#39;s Core Mechanics and Architecture
              </h2>
            </div>
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-12">{body}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#8C4E2A] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-7">
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="tipaltis-core-mechanics-and-architecture-lg">
                Tipalti&#39;s Core Mechanics and Architecture
              </h2>
              {body}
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
