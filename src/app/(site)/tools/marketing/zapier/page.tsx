import type { Metadata } from "next";
import ToolsHeroSection from "@/components/tools/shared/tools-hero";
import OverviewToolSection from "@/components/tools/zapier/overview-section";
import KeyCapabilitiesSection from "@/components/tools/zapier/key-capabilities";
import ImplementationSection from "@/components/tools/zapier/implementation-section";
import WhenToUseSection from "@/components/tools/zapier/when-to-use-section";
import { SchedulerShell } from "@/components/shared/scheduler/scheduler-shell";
import type { TechArticle, WithContext } from "schema-dts";
import { safeJsonLd } from "@/lib/seo/json-ld";
import { SHARE_IMAGE } from "@/lib/seo/share-image";

const jsonLd: WithContext<TechArticle> = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "Zapier for AI Content Repurposing",
    "description": "Automate AI content repurposing with Zapier, transforming and distributing content seamlessly across platforms.",
    "mainEntityOfPage": { "@type": "WebPage", "@id": "https://geekatyourspot.com/tools/marketing/zapier" },
    "keywords": "AI Content Repurposing, content transformation, Jasper AI, Copy.ai, ContentStudio, workflow automation",
    "author": { "@type": "Organization", "url": "https://geekatyourspot.com", "name": "Geek @ Your Spot LLC" },
    "publisher": { "@type": "Organization", "url": "https://geekatyourspot.com", "name": "Geek @ Your Spot LLC" },
    "about": {
        "@type": "Thing",
        "name": "Zapier",
        "url": "https://zapier.com/",
        "subjectOf": { "@type": "Article", "url": "https://geekatyourspot.com/blog/marketing/marketing-automation-platforms/ai-content-repurposing" }
    }
};

export const generateMetadata = async (): Promise<Metadata> => {
    return {
        title: "Zapier for AI Content Repurposing",
        description: "Automate AI content repurposing with Zapier, transforming and distributing content seamlessly across platforms.",
        keywords: ["AI Content Repurposing, content transformation, Jasper AI, Copy.ai, ContentStudio, workflow automation"],
        authors: [{ name: 'Jeff Martin' }],
        creator: 'Geek @ Your Spot LLC',
        publisher: 'Geek @ Your Spot LLC',
        metadataBase: new URL('https://geekatyourspot.com'),
        alternates: {
            canonical: '/tools/marketing/zapier',
        },
        openGraph: {
            title: "Zapier for AI Content Repurposing",
            description: "Automate AI content repurposing with Zapier, transforming and distributing content seamlessly across platforms.",
            url: 'https://geekatyourspot.com/tools/marketing/zapier',
            siteName: 'Geek @ Your Spot LLC',
            locale: 'en_US',
            type: 'website',
            images: [SHARE_IMAGE],
        },
        twitter: {
            card: 'summary_large_image',
            title: "Zapier for AI Content Repurposing",
            description: "Automate AI content repurposing with Zapier, transforming and distributing content seamlessly across platforms.",
            images: [SHARE_IMAGE],
        },
        robots: {
            index: true,
            follow: true,
            nocache: false,
            googleBot: {
                index: true,
                follow: true,
                noimageindex: false,
                'max-video-preview': -1,
                'max-image-preview': 'large',
                'max-snippet': -1,
            },
        },
        appleWebApp: {
            capable: true,
            statusBarStyle: 'default',
            title: 'Geek @ Your Spot LLC',
        },
    };
};

export default async function Page() {
    const title = "Zapier for AI Content Repurposing";
    const heroSummary = "Automate AI content repurposing with Zapier, transforming and distributing content seamlessly across platforms.";
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
            />
            <ToolsHeroSection path="/tools/marketing/zapier"
                title={title}
                summary={heroSummary}
                heroImage={{
                    src: "/images/marketing/tools/zapier/zapier-still-reposting.avif",
                    alt: "Friendly robot pointing to a badge asking if you are still reposting content by hand",
                    width: 1024,
                    height: 1024
                }}
            />
            <OverviewToolSection />
            <KeyCapabilitiesSection />
            <ImplementationSection />
            <WhenToUseSection />
            <SchedulerShell />
        </>
    );
}
