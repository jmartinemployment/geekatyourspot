import { Download } from "lucide-react";
import { LandingHero, LandingSection } from "@/components/shared/landing-pattern";
import { landingBreadcrumb } from "@/components/shared/landing-breadcrumb";
import { SchedulerShell } from "@/components/shared/scheduler/scheduler-shell";
import { SCHEDULER_ID } from "@/components/shared/scheduler/scheduler-id";
import { gtmLinkIdFromHref } from "@/lib/gtm/link-id";

const PLUGIN_ZIP_PATH = "/geek-ai-employees-v1.1.0.zip";

const PROBLEMS: ReadonlyArray<{ title: string; text: string }> = [
  {
    title: "Prompts that forget your business",
    text: "Scattered chats keep asking what you sell instead of reading one shared business profile with your real offers, service area, and tools.",
  },
  {
    title: "Agents without real guardrails",
    text: "Most setups either stay trapped in read-only mode forever or risk outbound spend, refunds, and live databases without human sign-off.",
  },
  {
    title: "Manual prompting every day",
    text: "Without built-in Automations and slash commands, nothing runs unless you remember to paste a prompt every morning.",
  },
];

const AGENTS: ReadonlyArray<{ name: string; role: string }> = [
  {
    name: "Chase Funnel",
    role: "Sales and Marketing (creates ready-to-use Marketing Materials, 100-point ICP lead scoring, live prospecting, Gmail drafts)",
  },
  {
    name: "Penny Ledger",
    role: "Finance and Accounting (GAAP books, receivables, payables, 13-week cash flow, cost watch)",
  },
  {
    name: "Chip Link",
    role: "Product and Operations (tenant onboarding, uptime and error checks, support triage, security watch)",
  },
  {
    name: "Della Gate",
    role: "Chief of Staff (parallel daily and weekly executive briefings across all three departments)",
  },
];

const COMMANDS: ReadonlyArray<{ cmd: string; text: string }> = [
  { cmd: "/onboard", text: "Scans your website once to build your real business profile and workspace rules." },
  { cmd: "/sell", text: "Dispatches Chase Funnel to create Marketing Materials, score ICP leads, and draft Gmail outreach." },
  { cmd: "/books", text: "Dispatches Penny Ledger to audit invoices, receivables, cash flow, and cloud spend." },
  { cmd: "/ops", text: "Dispatches Chip Link to check deployments, databases, error logs, and cost waste." },
  { cmd: "/morning-brief", text: "Runs all three departments in parallel for one decision-first daily brief." },
  { cmd: "/company-guardrails", text: "Shared Employee Handbook rules, approval queue, and /learn autonomy." },
];

const AUTOMATIONS: ReadonlyArray<{ name: string; schedule: string }> = [
  { name: "Sales and Marketing Materials (Chase Funnel)", schedule: "Mon, Wed, Fri at 8:00 AM ET" },
  { name: "Weekday Morning Brief (Della Gate)", schedule: "Mon to Fri at 6:00 AM ET" },
  { name: "Weekly Finance and Books Audit (Penny Ledger)", schedule: "Mondays at 7:00 AM ET" },
  { name: "Weekly Platform and Ops Audit (Chip Link)", schedule: "Fridays at 2:00 PM ET" },
];

const STEPS: ReadonlyArray<{ title: string; text: string }> = [
  {
    title: "Install with one command or prompt",
    text: "Download geek-ai-employees-v1.1.0.zip and tell Antigravity: \"Install geek-ai-employees-v1.1.0.zip from my Downloads folder into ~/.gemini/config/plugins/\". Or with the Antigravity CLI, run: agy plugin install https://github.com/jmartinemployment/geek-ai-employees-plugin.",
  },
  {
    title: "Enable in Antigravity's native setup dialog",
    text: "Open Plugins -> Installed -> Geek @ Your Spot AI Employees, click Enable, choose your company folder in the folder picker, enter your website URL, and approve permissions.",
  },
  {
    title: "Let Automations run or trigger on demand",
    text: "All 4 Automations register automatically under the plugin's Automations tab, and all 6 slash commands (/sell, /books, /ops, /morning-brief, /onboard, /company-guardrails) stay ready anytime.",
  },
];

export function AiEmployeesLanding(): React.JSX.Element {
  return (
    <>
      <LandingHero
        breadcrumb={landingBreadcrumb("/ai-employees", "AI Employees Starter Pack")}
        eyebrow="Google Antigravity Plugin · Version 1.1.0"
        title="Four AI Employees, One Clean Install"
        summary={
          <p>
            Give your small business four specialized AI employees, 6 ready-to-run slash commands,
            4 built-in Automations with native folder and website setup, graduated autonomy via
            /learn, and permanent human approval gates in one Antigravity plugin.
          </p>
        }
      >
        <a
          href={PLUGIN_ZIP_PATH}
          download
          id={gtmLinkIdFromHref(PLUGIN_ZIP_PATH, "ai-employees-hero-download")}
          className="btn btn-primary inline-flex items-center gap-2"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download the Starter Pack (ZIP)
        </a>
        <a
          href={`#${SCHEDULER_ID}`}
          id={gtmLinkIdFromHref(`#${SCHEDULER_ID}`, "ai-employees-hero-walkthrough")}
          className="btn border border-white text-white hover:bg-white hover:text-[#0B162A]"
        >
          Book a 15-Minute Walkthrough
        </a>
      </LandingHero>

      <LandingSection labelledBy="why-ai-setups-stall">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <h2
              id="why-ai-setups-stall"
              className="font-black font-(--font-sora) text-[6vw] leading-[0.95] text-white shadow-text sm:text-4xl md:text-5xl lg:text-[3.5rem]"
            >
              Why Most AI Setups Stall
            </h2>
            <ol className="mt-8 space-y-6">
              {PROBLEMS.map((item, index) => (
                <li key={item.title} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#C83803] font-black font-(--font-sora) text-xl text-white shadow-box"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-bold font-(--font-sora) text-xl text-white shadow-text">
                      {item.title}
                    </h3>
                    <p className="pt-1 text-base text-white shadow-text">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-sm border border-white/15 bg-[#0B162A] p-6 shadow-box lg:p-8">
              <h2 className="font-black font-(--font-sora) text-2xl text-white shadow-text lg:text-3xl">
                What Is Inside the Plugin
              </h2>

              <h3 className="mt-6 text-sm font-bold tracking-wider text-[#F28C55] uppercase">
                4 Specialized Agents
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-white/90">
                {AGENTS.map((agent) => (
                  <li key={agent.name}>
                    <strong className="text-white">{agent.name}:</strong> {agent.role}
                  </li>
                ))}
              </ul>

              <h3 className="mt-6 text-sm font-bold tracking-wider text-[#F28C55] uppercase">
                4 Built-In Automations (Sidecars)
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/90">
                {AUTOMATIONS.map((auto) => (
                  <li key={auto.name}>
                    <strong className="text-white">{auto.name}:</strong> {auto.schedule}
                  </li>
                ))}
              </ul>

              <h3 className="mt-6 text-sm font-bold tracking-wider text-[#F28C55] uppercase">
                6 Ready-to-Run Slash Commands
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/90">
                {COMMANDS.map((item) => (
                  <li key={item.cmd}>
                    <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-white">
                      {item.cmd}
                    </code>{" "}
                    {item.text}
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-t border-white/15 pt-4 text-sm text-white/85">
                <strong className="text-white">Built-in safety:</strong> Every employee starts
                supervised, earns routine autonomy over time via{" "}
                <code className="rounded bg-white/10 px-1 py-0.5 font-mono text-white">/learn</code>
                , and never pays outbound bills, issues refunds, changes pricing, alters ad spend,
                or touches live databases without explicit human approval.
              </p>
            </div>
          </div>
        </div>
      </LandingSection>

      <LandingSection ground="navy" labelledBy="install-in-three-steps">
        <h2
          id="install-in-three-steps"
          className="font-black font-(--font-sora) text-[6vw] leading-[0.95] text-white shadow-text sm:text-4xl md:text-5xl lg:text-[3.5rem]"
        >
          Install and Launch in 3 Steps
        </h2>
        <ol className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="rounded-sm border border-white/15 bg-[#023059] p-6 shadow-box"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#C83803] font-black font-(--font-sora) text-xl text-white shadow-box"
              >
                {index + 1}
              </span>
              <h3 className="mt-4 font-bold font-(--font-sora) text-xl text-white shadow-text">
                {step.title}
              </h3>
              <p className="pt-2 text-base text-white/90 shadow-text">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="pt-8">
          <a
            href={PLUGIN_ZIP_PATH}
            download
            id={gtmLinkIdFromHref(PLUGIN_ZIP_PATH, "ai-employees-install-download")}
            className="btn btn-primary inline-flex items-center gap-2"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download the Starter Pack (ZIP)
          </a>
        </div>
      </LandingSection>

      <SchedulerShell />
    </>
  );
}
