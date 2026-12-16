import Image from "next/image";
import Link from "next/link";
import { gtmLinkIdFromHref } from "@/lib/gtm/link-id";

export default function AssessmentLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-dvh flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-40 h-16 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-full w-full max-w-3xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            id={gtmLinkIdFromHref("/", "assessment-logo")}
            className="flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#025e73]"
          >
            <Image
              src="/images/GeekAtYourSpot.svg"
              alt="Geek @ Your Spot LLC logo"
              width={116}
              height={48}
              priority
            />
          </Link>
          <span className="hidden text-xs font-medium tracking-wide text-slate-500 sm:inline-block">
            Free 90-Second Assessment &bull; No Email Required
          </span>
        </div>
      </header>

      <main className="flex flex-1 flex-col bg-gradient-to-b from-slate-50 via-white to-[#bdf2f2]/20">
        {children}
      </main>

      <footer className="border-t border-slate-200/70 bg-white py-4">
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-2 px-4 text-xs text-slate-500 sm:px-6">
          <span>Geek @ Your Spot LLC &bull; Delray Beach, FL</span>
          <span>Instant results &bull; No spam, ever</span>
        </div>
      </footer>
    </div>
  );
}
