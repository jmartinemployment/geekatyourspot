import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faComments,
  faFileLines,
  faGavel,
  faLandmark,
  faScaleBalanced,
} from "@fortawesome/free-solid-svg-icons";

export default function GoverningLawSection() {
  const points = [
    { icon: faLandmark, color: "text-white", label: "Florida State Law" },
    { icon: faGavel, color: "text-[#0B162A]", label: "Palm Beach County Courts" },
    { icon: faComments, color: "text-white", label: "Informal Resolution First" },
    { icon: faScaleBalanced, color: "text-[#0B162A]", label: "Severable Provisions" },
    { icon: faFileLines, color: "text-white", label: "Entire Site Agreement" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        These terms are governed by the laws of the State of Florida, without regard to its rules on conflicts
        of law. Any dispute about the site or these terms will be heard only in the state or federal courts
        located in Palm Beach County, Florida, and you and we both agree to the jurisdiction of those courts.</p>
      <p className="text-base text-white shadow-text pt-3">
        Before you file a claim, please call or write to us so that we can try to resolve the problem
        informally. Most concerns can be settled with a conversation.</p>
      <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        General Terms
      </h3>
      <p className="text-base text-white shadow-text pt-3">
        If a court finds any part of these terms unenforceable, the rest of them remains in effect. If we do
        not enforce a term right away, we have not given up the right to enforce it later. These terms and our
        Privacy Policy are the entire agreement between you and us about your use of the site, and a signed
        agreement for paid work governs that work as described above.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#024059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="governing-law-and-disputes" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Governing Law and Disputes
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
              <h2 id="governing-law-and-disputes-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Governing Law and Disputes
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
