import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBookOpen,
  faBuilding,
  faCalendarCheck,
  faFileContract,
} from "@fortawesome/free-solid-svg-icons";

export default function WhoWeAreSection() {
  const points = [
    { icon: faBuilding, color: "text-[#C83803]", label: "Delray Beach AI Firm" },
    { icon: faCalendarCheck, color: "text-white", label: "Effective Nov 18, 2026" },
    { icon: faFileContract, color: "text-[#BF5934]", label: "Paired with Terms" },
    { icon: faBookOpen, color: "text-[#C83803]", label: "Plain-Language Policy" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Geek @ Your Spot LLC is an AI consulting firm based in Delray Beach, Florida. This Privacy Policy
        explains what information we collect when you visit geekatyourspot.com or book a consultation through
        it, how we use that information, and the choices you have. In this policy, “we,” “us,” and “our” mean
        Geek @ Your Spot LLC, and “you” means anyone who visits the site.</p>
      <p className="text-base text-white shadow-text pt-3">
        This policy takes effect on <strong>November 18, 2026</strong>. Your use of the site is also governed
        by our <Link id={`privacy-policy-who-we-are-terms${idSuffix}`} href="/terms-and-conditions" className="text-[#C83803] hover:underline">Terms
        of Service</Link>, which you should read alongside this policy.</p>
      <p className="text-base text-white shadow-text pt-3">
        We wrote this policy in plain language on purpose. We ask clients to trust us with their financial
        systems, so we think you should be able to see exactly what happens to your own information when you
        visit our site.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-we-are-and-what-this-policy-covers" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who We Are and What This Policy Covers
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#023059] text-white py-5 hidden lg:block">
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
              <h2 id="who-we-are-and-what-this-policy-covers-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who We Are and What This Policy Covers
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
