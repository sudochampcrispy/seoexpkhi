import { Link } from "react-router-dom";
import {
  ArrowRight, CheckCircle2, XCircle, ExternalLink,
  Award, BookOpen, Globe, Users, Star,
  BarChart3, Wrench, FileText, Info, AlertTriangle,
} from "lucide-react";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import JsonLd, { personSchema, buildBreadcrumb, buildWebPage } from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";

/* ─── Schema ─── */
const breadcrumb = buildBreadcrumb([
  { name: "Home", url: "https://seoexpertinkarachi.com/" },
  { name: "SEO Expert in Karachi", url: "https://seoexpertinkarachi.com/" },
  { name: "Google Certified SEO Expert Pakistan", url: "https://seoexpertinkarachi.com/google-certified-seo-expert-pakistan" },
]);

const webPage = buildWebPage({
  name: "Google Certified SEO Expert Pakistan — Naveed Ganatra Credentials",
  description: "What Google SEO certification actually means, what certifications Naveed Ganatra holds and how to verify each one, why experience and results matter more than credentials, and a complete verifiable credential guide for Pakistan's SEO market.",
  url: "https://seoexpertinkarachi.com/google-certified-seo-expert-pakistan",
});

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Google Certified SEO Expert Pakistan — What Credentials Actually Mean",
  description: "The honest guide to SEO certifications in Pakistan — what Google certifies and does not certify, Naveed Ganatra's complete verifiable credential profile, and how to assess any SEO expert's credentials.",
  author: {
    "@type": "Person",
    name: "Naveed Ganatra",
    url: "https://seoexpertinkarachi.com/",
    sameAs: [
      "https://www.youtube.com/@naveedganatra",
      "https://pk.linkedin.com/in/naveed-ganatra-search-engine-optimization-specialist",
      "https://proseotoolkit.com",
    ],
  },
  publisher: { "@type": "Organization", name: "NG Digital", url: "https://seoexpertinkarachi.com/" },
  url: "https://seoexpertinkarachi.com/google-certified-seo-expert-pakistan",
  dateModified: "2026-03-01",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Does Google offer an SEO certification?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Google does not offer an SEO certification. Google Skillshop — Google's official certification platform — offers certifications for Google Ads (Search, Display, Video, Shopping), Google Analytics 4, Google Marketing Platform, and Google My Business. None of these are SEO certifications. A Google Ads certification confirms knowledge of running paid search campaigns. A Google Analytics certification confirms knowledge of reading traffic data. Neither confirms SEO expertise. When an SEO provider claims to be 'Google certified,' they mean they hold one of these non-SEO certifications. This is not dishonest — the certifications are real and relevant — but it is important to understand what Google actually certifies and what it does not.",
      },
    },
    {
      "@type": "Question",
      name: "What certifications does Naveed Ganatra hold?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Naveed Ganatra holds: Google Digital Marketing Fundamentals certification (Google Skillshop), Google AdWords PPC certification (Google Skillshop, 2023), and Ahrefs SEO certification — the most rigorous practitioner-focused SEO certification currently available, covering technical SEO, keyword research, content strategy, and link acquisition. Beyond formal certifications, Naveed's credentials include: Lead SEO Strategist at COLAB PK 2022–2026 (enterprise clients including Honda Pakistan, NEOM, and the Federal Tax Authority), and founder of NG Digital — a full-service digital agency launched in February 2026 covering SEO, Ads, web & app development, automation, email marketing, social media, and 360° digital marketing, published contributor to US News (2023), featured in Dawn.com (2024), founder of ProSEOToolkit.com, and 10+ years of active campaign management since 2014 with verifiable Google Search Console data available for campaigns across Pakistan, USA, UAE, and UK markets.",
      },
    },
    {
      "@type": "Question",
      name: "What is the Ahrefs SEO certification and why does it matter?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ahrefs SEO certification is a practitioner-level credential that tests applied SEO knowledge — not just theoretical understanding. The certification covers: keyword research methodology and search intent classification, technical SEO auditing including crawl budget, Core Web Vitals, and indexation, on-page optimisation using entity-based content strategies, link building strategy including prospecting, outreach, and link quality assessment, and content gap analysis using competitive research. Ahrefs built this certification for working SEO practitioners, not beginners. Passing it requires understanding how to actually run campaigns — not just defining terms. It is the most practically relevant SEO certification currently available and is internationally recognised among professional SEO practitioners.",
      },
    },
    {
      "@type": "Question",
      name: "What do the Honda, NEOM, and Federal Tax Authority engagements prove about Naveed's SEO capability?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Enterprise-level client engagements prove a specific type of SEO capability that smaller campaigns cannot demonstrate. Honda Pakistan required SEO across a corporate website with strict brand guidelines, technical constraints from a global CMS, and national-level competitive keywords. NEOM — a Saudi Arabia mega-project — required international SEO for a globally competitive brand in multiple languages. The Federal Tax Authority required government-sector SEO with compliance constraints and YMYL (Your Money Your Life) content requirements. These engagements confirm the ability to navigate complex technical environments, manage SEO within large organisational structures, and deliver results in high-scrutiny, compliance-sensitive contexts. As Lead SEO Strategist at COLAB PK (2022–2026), Naveed managed these campaigns with documented results. In February 2026 he founded NG Digital, bringing that enterprise-level SEO experience directly to clients as an independent full-service agency.",
      },
    },
    {
      "@type": "Question",
      name: "How can I verify Naveed Ganatra's credentials myself?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Every credential Naveed Ganatra claims can be independently verified: LinkedIn profile at linkedin.com/in/naveed-ganatra-search-engine-optimization-specialist shows work history, endorsements, and certifications. YouTube channel at youtube.com/@naveedganatra shows active content production — 100+ videos on SEO topics demonstrate live, current expertise. ProSEOToolkit.com is a publicly accessible tool built by Naveed — a functioning product proves engineering and SEO depth beyond content claims. Dawn.com and US News publication credits can be searched on both platforms with Naveed's name. Google Search Console campaign data from past clients is available on request in consultations — not published publicly to protect client confidentiality, but available for direct verification. COLAB PK is a verifiable Karachi agency with a public website and client list. Naveed’s LinkedIn profile shows the role with correct dates (2022–2026).",
      },
    },
    {
      "@type": "Question",
      name: "Why does experience and verifiable results matter more than certifications for SEO?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SEO certifications test knowledge at a point in time — they do not continuously validate performance. Google's algorithms change hundreds of times per year. A certification earned in 2022 was valid for the SEO landscape of 2022, not 2026. An SEO expert's most reliable credential is a pattern of campaign results over time, documented in Google Search Console, that shows they adapt successfully as the landscape changes. Naveed Ganatra's campaigns — including 669K impressions on ProSEOToolkit.com (own property, 16 months, verifiable), 877 organic clicks built from zero for Response & Earn in 6 months (responseandearn.com, publicly verifiable), and a US-market OTT entertainment platform showing the textbook SEO compounding curve across 6 months — span different years, different industries, and different competitive markets. This breadth and continuity of results is a stronger signal than any certification.",
      },
    },
  ],
};

/* ─── What Google certifies vs what it doesn't ─── */
const googleCertificates = [
  {
    name: "Google Ads — Search Certification",
    certifies: "Running paid search campaigns on Google Ads: keyword bidding, Quality Score, ad copy, campaign structure, conversion tracking.",
    doesNotCertify: "Organic search ranking. A Google Ads expert understands paid search placement — not how to earn organic rankings without paying.",
    relevanceToSEO: "Medium — understanding paid search mechanics informs keyword research and conversion analysis, but does not translate directly to organic SEO strategy.",
  },
  {
    name: "Google Analytics 4 Certification",
    certifies: "Reading and interpreting traffic data in GA4: events, conversions, audiences, attribution, and reporting.",
    doesNotCertify: "How to improve organic search rankings. Analytics confirms what is happening — not how to change it.",
    relevanceToSEO: "High — an SEO expert without GA4 knowledge cannot properly attribute organic traffic or measure conversion impact. But GA4 certification alone does not make someone an SEO expert.",
  },
  {
    name: "Google Digital Marketing Fundamentals",
    certifies: "Foundational understanding of digital marketing channels: search, social, display, email, and analytics.",
    doesNotCertify: "SEO expertise specifically. This is a broad digital marketing credential, not an SEO specialisation.",
    relevanceToSEO: "Low to medium — confirms basic digital literacy but not SEO depth.",
  },
  {
    name: "Google My Business / Business Profile",
    certifies: "Managing Google Business Profile listings: NAP data, categories, posts, reviews, and local visibility.",
    doesNotCertify: "Broader SEO strategy, technical SEO, or content-based organic ranking.",
    relevanceToSEO: "High for local SEO specifically — but local SEO is one component of SEO, not the whole discipline.",
  },
];

/* ─── Naveed's credentials in full — the core of this page ─── */
const naveedCredentials = [
  {
    category: "Formal Certifications",
    icon: Award,
    credentials: [
      {
        name: "Ahrefs SEO Certification",
        issuer: "Ahrefs",
        year: "Active",
        what: "The most rigorous practitioner-focused SEO certification available. Tests applied knowledge across keyword research, technical SEO, content strategy, link building, and competitive analysis — not just definitions. Built for working SEO professionals.",
        whyItMatters: "Unlike generalist digital marketing certificates, the Ahrefs certification tests actual campaign execution knowledge. Passing it requires understanding how to run SEO campaigns — making it the strongest formal credential in the SEO field.",
        verifiable: true,
        verifyHow: "Certificates are issued to Ahrefs Academy profiles — verifiable on request during consultation.",
      },
      {
        name: "Google Digital Marketing Fundamentals",
        issuer: "Google Skillshop",
        year: "2023",
        what: "Google's official foundational certification covering search, display, social, email, and analytics as an integrated digital marketing system.",
        whyItMatters: "Confirms baseline Google product knowledge and digital channel understanding — a necessary foundation for any SEO practitioner working in Pakistan's mixed-channel marketing environment.",
        verifiable: true,
        verifyHow: "Issued on Google Skillshop with a public shareable certificate link — available on request.",
      },
      {
        name: "Google AdWords PPC Certification",
        issuer: "Google Skillshop",
        year: "2023",
        what: "Confirms proficiency in running paid search campaigns — keyword bidding, Quality Score, ad copy, and conversion tracking.",
        whyItMatters: "For an SEO expert, PPC certification enables integrated organic + paid search strategy — understanding which keywords to earn organically vs bid on, and how paid search data informs organic keyword priorities.",
        verifiable: true,
        verifyHow: "Issued on Google Skillshop with a public shareable certificate link — available on request.",
      },
    ],
  },
  {
    category: "Enterprise Client Work",
    icon: Users,
    credentials: [
      {
        name: "Lead SEO Strategist — COLAB PK (2022–2026)",
        issuer: "COLAB PK, Karachi",
        year: "2022–2026 (ended Jan 2026)",
        what: "Lead SEO Strategist at COLAB PK (Karachi-based digital agency), January 2022 to January 2026. Responsible for SEO strategy across enterprise accounts including Honda Pakistan, NEOM (Saudi Arabia mega-project), and the Federal Tax Authority. Following this tenure, Naveed founded NG Digital in February 2026 — a full-service digital agency offering SEO, Ads, web & app development, automation (n8n), email marketing, social media, and 360° digital marketing.",
        whyItMatters: "Enterprise SEO is categorically more complex than SME campaigns. Honda required national-level keyword competition and CMS constraints. NEOM required international, multi-language SEO for a globally scrutinised brand. The Federal Tax Authority required YMYL compliance at government scale. Managing these simultaneously is a capability signal that client testimonials cannot replicate.",
        verifiable: true,
        verifyHow: "COLAB PK has a public website and client portfolio. LinkedIn profile shows the role with correct dates (2022–2026). NG Digital is Naveed’s current agency — verifiable at seoexpertinkarachi.com. Enterprise clients can be referenced in consultation under NDA terms.",
      },
      {
        name: "Honda Pakistan SEO",
        issuer: "via COLAB PK (2022–2026)",
        year: "2022–2026",
        what: "SEO strategy and execution for Honda Pakistan — corporate website with national-level competitive keywords, brand compliance constraints, and global CMS architecture.",
        whyItMatters: "Corporate SEO for a Fortune 500 brand requires navigating approval chains, technical constraints, and brand standards that do not exist in SME campaigns — a proof of capability under constraints.",
        verifiable: true,
        verifyHow: "Disclosed with COLAB PK attribution (2022–2026 tenure). Honda Pakistan's website is publicly ranked and can be checked in any SEO tool.",
      },
    ],
  },
  {
    category: "Publications & Media",
    icon: FileText,
    credentials: [
      {
        name: "Published Contributor — US News",
        issuer: "US News & World Report",
        year: "2023",
        what: "Published contributor to US News — one of the most authoritative general-interest publications in the United States, covering SEO industry topics.",
        whyItMatters: "US News has editorial standards and subject-matter verification processes. Being published there as an SEO contributor is an externally verified expertise signal — the publication chose to feature Naveed's perspective as worth publishing to their readership.",
        verifiable: true,
        verifyHow: "Search Naveed Ganatra on usnews.com. Published articles appear with author attribution.",
      },
      {
        name: "Featured — Dawn.com",
        issuer: "Dawn Media Group",
        year: "2024",
        what: "Featured in Dawn.com — Pakistan's most widely read English-language newspaper and news platform, covering Naveed's SEO expertise and work.",
        whyItMatters: "Dawn.com's domain authority and editorial reputation make coverage there a strong local E-E-A-T signal. It is not a press release or paid placement — it is editorial coverage, which requires an editor deciding the subject is newsworthy.",
        verifiable: true,
        verifyHow: "Search Naveed Ganatra on dawn.com. Featured content appears with date and attribution.",
      },
    ],
  },
  {
    category: "Original Tools & Community",
    icon: Wrench,
    credentials: [
      {
        name: "Founder — ProSEOToolkit.com",
        issuer: "Self-built",
        year: "Launched 2025",
        what: "Built and launched ProSEOToolkit.com — a free SEO tools platform providing entity analysis, semantic gap identification, and keyword research utilities to the SEO community. Google Search Console data over 16 months: 3.9K organic clicks, 669K total impressions, built from zero organic presence.",
        whyItMatters: "Building and ranking a tool in the competitive SEO software niche — entirely through organic search — is the strongest possible demonstration that the methodology works beyond client campaigns. 669K impressions in 16 months on Naveed's own domain, growing from zero, means the SEO was applied to a personal asset with no client brief and full accountability for the result.",
        verifiable: true,
        verifyHow: "ProSEOToolkit.com is publicly accessible. Use the tools — they demonstrate the knowledge base behind them.",
        link: "https://proseotoolkit.com",
      },
      {
        name: "YouTube Channel — @naveedganatra",
        issuer: "YouTube",
        year: "Active — 2,000+ subscribers",
        what: "Active YouTube channel producing weekly SEO tutorials, case study breakdowns, strategy walkthroughs, and Q&A sessions. 100+ videos covering technical SEO, content strategy, link building, and local SEO for Pakistani businesses.",
        whyItMatters: "A YouTube channel with 100+ videos is a uniquely verifiable expertise signal: every video is a live demonstration of knowledge that existed at the time of recording and can be assessed by anyone. You cannot fake expertise across 100 videos. Viewers can watch Naveed explain technical SEO concepts, audit sites live, and answer real questions — and judge the quality of knowledge themselves.",
        verifiable: true,
        verifyHow: "Watch any video at youtube.com/@naveedganatra. The depth and accuracy of explanations across 100+ videos is the credential.",
        link: "https://www.youtube.com/@naveedganatra",
      },
      {
        name: "LinkedIn Profile — Verified Work History",
        issuer: "LinkedIn",
        year: "Active",
        what: "Complete LinkedIn profile with full work history, skills endorsements from industry peers, certifications, publications, and client recommendations — all tied to a verified professional identity.",
        whyItMatters: "LinkedIn profile verification links professional identity to real institutions and timelines. Work history with named employers (COLAB PK, 2022–2026), named enterprise clients, and skills endorsed by other SEO professionals creates a web of externally verified credibility that cannot be fabricated at scale.",
        verifiable: true,
        verifyHow: "View full profile at linkedin.com/in/naveed-ganatra-search-engine-optimization-specialist",
        link: "https://www.linkedin.com/in/naveed-ganatra-search-engine-optimization-specialist/",
      },
    ],
  },
  {
    category: "Academic Background",
    icon: BookOpen,
    credentials: [
      {
        name: "Mass Communication — Biztek University",
        issuer: "Biztek University, Karachi",
        year: "2013–2018",
        what: "Bachelor's degree in Mass Communication from Biztek University (now Ilma University), Karachi — covering media theory, journalism, content production, communication strategy, and audience analysis.",
        whyItMatters: "This background directly shapes how Naveed approaches SEO content. Mass communication training produces an instinct for audience-first writing — understanding what a reader needs before they know they need it — which is exactly what Google's Helpful Content Update rewards. SEO practitioners who came to the field from pure technical backgrounds often struggle with content quality; a communication background provides the opposite starting point.",
        verifiable: true,
        verifyHow: "Biztek University / Ilma University are publicly listed Karachi institutions. Degree verification available on request.",
      },
    ],
  },
];

/* ─── Verifiable campaign results ─── */
const verifiableResults = [
  {
    campaign: "Response & Earn (responseandearn.com) — Pakistan",
    keyword: "Survey and earn-online niche — started from zero",
    result: "877 organic clicks and 37.5K impressions built from zero in 6 months",
    significance: "Zero-to-results on a new domain in 6 months. The domain is publicly verifiable — anyone can check responseandearn.com in any SEO tool or look at it directly. GSC data available on request.",
    dataAvailable: "Domain publicly verifiable. GSC screenshots available on request.",
  },
  {
    campaign: "OTT Entertainment Platform — USA Market",
    keyword: "Streaming content access, South Asian entertainment in USA",
    result: "903 organic clicks and 41.6K impressions — flat for 3 months then sharp acceleration from month 4",
    significance: "US-market campaign against established streaming platforms. The GSC chart shows the textbook SEO compounding curve — exactly how legitimate topical authority development looks over time.",
    dataAvailable: "GSC screenshots available on request under NDA",
  },
  {
    campaign: "ProSEOToolkit.com — Own Property",
    keyword: "SEO tools, entity analysis, keyword research",
    result: "669K impressions and 3.9K clicks over 16 months — built entirely on organic search",
    significance: "An SEO expert who ranks their own tool in a competitive software niche has full accountability for every decision. No client brief, no external team — just the methodology applied to a personal asset. The 16-month GSC dataset is the largest in this portfolio.",
    dataAvailable: "proseotoolkit.com is publicly accessible and verifiable in any SEO tool.",
  },
];

/* ─── How to evaluate any SEO expert's credentials ─── */
const evaluationFramework = [
  {
    tier: "Strongest signals",
    colour: "green",
    signals: [
      "Verifiable Google Search Console data from past campaigns — not Ahrefs estimates, real GSC traffic",
      "Live reference clients you can contact directly — not written testimonials",
      "Active content production (YouTube channel, published articles) demonstrating current knowledge",
      "A built tool or original product showing engineering-depth understanding of SEO",
      "Named enterprise clients with publicly verifiable websites you can check in any SEO tool",
    ],
  },
  {
    tier: "Moderate signals",
    colour: "amber",
    signals: [
      "Practitioner certifications (Ahrefs, SEMrush) — tests applied knowledge, not just definitions",
      "Industry publications with editorial standards (not self-published or guest posts on low-authority sites)",
      "LinkedIn profile with complete work history and skills endorsed by peer professionals",
      "Professional tool subscriptions (verifiable in a live session, not screenshots)",
    ],
  },
  {
    tier: "Weak or unreliable signals",
    colour: "red",
    signals: [
      "Google certification — real credential, but does not certify SEO capability specifically",
      "Percentage growth claims without before/after absolute numbers or GSC data",
      "Testimonials without direct contact details for the client who gave them",
      "Case studies on generic Fiverr or portfolio sites without named clients or verifiable domains",
      "Ranking screenshots from third-party tools without corresponding GSC data",
    ],
  },
];

const Stars = ({ n = 5 }: { n?: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: n }).map((_, i) => (
      <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
    ))}
  </div>
);

/* ─── PAGE ─── */
const GoogleCertifiedSeoExpertPakistan = () => (
  <Layout>
    <SeoHead
      title="Google Certified SEO Expert Pakistan — Naveed Ganatra Credentials & Verification"
      description="What Google actually certifies about SEO, Naveed Ganatra's complete verifiable credential profile (Ahrefs, Google, enterprise clients, US News, Dawn.com, ProSEOToolkit.com, YouTube), and how to verify any SEO expert's credentials in Pakistan."
      canonical="https://seoexpertinkarachi.com/google-certified-seo-expert-pakistan"
    />
    <JsonLd data={personSchema} />
    <JsonLd data={breadcrumb} />
    <JsonLd data={webPage} />
    <JsonLd data={articleSchema} />
    <JsonLd data={faqSchema} />

    <main>

      {/* ══ 1. HERO ══ */}
      <section className="hero-surface section-padding" aria-label="Google certified SEO expert Pakistan">
        <div className="section-container">
          <div className="max-w-3xl">
            <p className="section-eyebrow mb-4">NG Digital · Credential Verification Guide</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 leading-[1.1]">
              Google Certified SEO Expert in Pakistan
              <span className="block mt-2 text-primary text-3xl sm:text-4xl">What Certifications Mean — and Naveed Ganatra's Complete Verifiable Profile</span>
            </h1>
            <p className="text-lg text-body mb-5">
              There is no Google SEO certification. Google certifies advertising, analytics, and marketing fundamentals — not organic search expertise. Understanding this distinction is the first step to evaluating any Pakistani SEO expert's credentials honestly. The second step is knowing what credentials actually prove SEO capability — and being able to verify them independently.
            </p>
            <p className="text-base text-body mb-5">
              This page does both. It explains what Google certifies and what it does not, then provides a complete verifiable credential profile for <strong className="text-heading">Naveed Ganatra</strong> — every credential listed here can be independently checked, and this page tells you exactly how to check each one. It also gives you a framework for evaluating any SEO expert's credentials in Pakistan using the same standard.
            </p>
            <p className="text-base text-body mb-8">
              Related pages: <Link to="/" className="text-primary hover:underline">SEO Expert in Karachi</Link> — Naveed's methodology and case studies. <Link to="/how-to-hire-seo-expert-karachi" className="text-primary hover:underline">How to hire an SEO expert</Link> — the full due diligence guide with 10 interview questions.
            </p>
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-5 mb-6">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-heading text-sm mb-2">What this page covers that nothing else on this site does</p>
                  <div className="grid sm:grid-cols-2 gap-1">
                    {[
                      "What each Google certification actually certifies",
                      "Why no Google SEO certification exists",
                      "Naveed's Ahrefs certification — what it tests",
                      "Enterprise clients (Honda, NEOM, FTA) explained",
                      "ProSEOToolkit.com as a capability signal",
                      "US News and Dawn.com — what publication means",
                      "YouTube channel as live expertise proof",
                      "How to verify every credential yourself",
                    ].map(item => (
                      <div key={item} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                        <span className="text-xs text-body">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/" className="btn-primary">
                See Naveed's Full Profile & Case Studies <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="https://pk.linkedin.com/in/naveed-ganatra-search-engine-optimization-specialist" target="_blank" rel="noopener noreferrer" className="btn-ghost">
                Verify on LinkedIn <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 2. WHAT GOOGLE CERTIFIES ══ */}
      <section className="section-padding surface-sunken" aria-label="What Google certification actually covers">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">The Honest Truth First</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 heading-underline">
              What "Google Certified" Actually Means for SEO — and What It Does Not
            </h2>
            <div className="space-y-5 text-body mb-10">
              <p>
                When an SEO expert in Pakistan describes themselves as "Google certified," they mean they hold one or more certifications from <strong className="text-heading">Google Skillshop</strong> — Google's official training and certification platform. These certifications are real, they are rigorous within their domain, and holding them confirms genuine knowledge. But none of them certify <em>organic SEO</em> capability specifically.
              </p>
              <p>
                Google has a business interest in certifying advertisers (Google Ads), data analysts (Google Analytics), and marketers (Google Marketing Platform) — because these certifications drive adoption of Google's paid products. Google has no business interest in certifying organic SEO expertise, which is the discipline of earning free traffic without paying Google. This is why no Google SEO certification exists and likely never will.
              </p>
              <p>
                This does not mean Google certifications are irrelevant to SEO. A Google Analytics 4 certification confirms that an expert can read and interpret the traffic data their SEO campaigns generate. A Google Ads certification means they understand how to use paid search data to inform organic strategy. But an SEO expert who claims their Google certification proves SEO expertise is overstating what the credential covers — and an expert who knows the difference and explains it honestly is demonstrating the kind of integrity you want in someone managing your organic search channel.
              </p>
            </div>
            <div className="space-y-4">
              {googleCertificates.map(cert => (
                <div key={cert.name} className="rounded-xl border bg-card overflow-hidden">
                  <div className="px-5 py-3 border-b flex items-center gap-3">
                    <Award className="h-4 w-4 text-primary shrink-0" />
                    <h3 className="font-semibold text-heading text-sm">{cert.name}</h3>
                  </div>
                  <div className="p-5 grid sm:grid-cols-3 gap-5">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-green-700 mb-2">What it certifies</p>
                      <p className="text-xs text-body leading-relaxed">{cert.certifies}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-red-700 mb-2">What it does not certify</p>
                      <p className="text-xs text-body leading-relaxed">{cert.doesNotCertify}</p>
                    </div>
                    <div className="rounded-lg bg-primary/5 border border-primary/15 p-3">
                      <p className="text-xs font-bold text-primary mb-1">Relevance to SEO</p>
                      <p className="text-xs text-body leading-relaxed">{cert.relevanceToSEO}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 3. NAVEED'S FULL CREDENTIAL PROFILE ══ */}
      <section className="section-padding" aria-label="Naveed Ganatra complete credentials">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">The Full Profile</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Naveed Ganatra — Complete Verifiable Credential Profile
            </h2>
            <p className="text-body">
              Every credential listed below includes what it proves, why it matters as a capability signal, and exactly how to verify it independently. No claim here requires you to take Naveed's word for it.
            </p>
          </div>
          <div className="space-y-8 max-w-4xl mx-auto">
            {naveedCredentials.map(cat => (
              <div key={cat.category}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <cat.icon className="h-4 w-4 text-primary" />
                  </div>
                  <h3 className="font-bold text-heading text-base">{cat.category}</h3>
                </div>
                <div className="space-y-4 pl-11">
                  {cat.credentials.map(cred => (
                    <div key={cred.name} className="rounded-xl border bg-card overflow-hidden">
                      <div className="px-5 py-3 border-b flex items-center justify-between gap-3 flex-wrap">
                        <div>
                          <p className="font-semibold text-heading text-sm">{cred.name}</p>
                          <p className="text-xs text-subtle mt-0.5">{cred.issuer} · {cred.year}</p>
                        </div>
                        <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full font-medium shrink-0">Verifiable</span>
                      </div>
                      <div className="p-5 space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-2">What it is</p>
                            <p className="text-xs text-body leading-relaxed">{cred.what}</p>
                          </div>
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-2">Why it matters as a capability signal</p>
                            <p className="text-xs text-body leading-relaxed">{cred.whyItMatters}</p>
                          </div>
                        </div>
                        <div className="rounded-lg bg-primary/5 border border-primary/15 p-3 flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs font-bold text-primary mb-0.5">How to verify this yourself</p>
                            <p className="text-xs text-body leading-relaxed">{cred.verifyHow}</p>
                            {cred.link && (
                              <a href={cred.link} target="_blank" rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs text-primary font-semibold hover:underline mt-1">
                                Visit {cred.link.replace('https://', '').replace('www.', '')} <ExternalLink className="h-3 w-3" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 4. VERIFIABLE CAMPAIGN RESULTS ══ */}
      <section className="section-padding surface-sunken" aria-label="Naveed Ganatra verifiable campaign results">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">Results Over Credentials</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 heading-underline">
              Why Campaign Results Are the Strongest Credential — Naveed's Verifiable Outcomes
            </h2>
            <p className="text-body mb-8">
              Certifications test knowledge at a point in time. Campaign results — documented in Google Search Console, spanning different industries and geographies — demonstrate sustained capability across changing algorithm conditions. Building topical authority through content clusters, distributing link equity correctly across site architecture, and maintaining organic CTR improvements through algorithm updates are skills that only show up in long-term campaign data. These three campaigns represent different market types, difficulty levels, and business outcomes, each with data available for direct verification.
            </p>
            <div className="space-y-4">
              {verifiableResults.map((r, i) => (
                <div key={r.campaign} className="metric-card">
                  <div className="flex items-start gap-3 mb-4">
                    <span className="text-xs font-mono font-bold text-primary bg-primary/10 rounded px-2 py-1 shrink-0">0{i + 1}</span>
                    <h3 className="font-semibold text-heading text-sm">{r.campaign}</h3>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-1">Target keyword</p>
                      <p className="text-xs font-mono text-body bg-muted rounded px-2 py-1">{r.keyword}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-1">Result</p>
                      <p className="text-sm font-bold text-primary">{r.result}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-1">Why it's significant</p>
                      <p className="text-xs text-body leading-relaxed">{r.significance}</p>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-border flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-green-600 shrink-0" />
                    <p className="text-xs text-subtle">{r.dataAvailable}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 5. HOW TO EVALUATE ANY SEO EXPERT ══ */}
      <section className="section-padding" aria-label="How to evaluate any SEO expert credentials Pakistan">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Apply This Framework</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How to Evaluate Any SEO Expert's Credentials in Pakistan
            </h2>
            <p className="text-body">
              Use this three-tier framework when evaluating any Pakistani SEO expert — including applying it to Naveed Ganatra. The strongest signals are listed first. Weight them accordingly.
            </p>
          </div>
          <div className="space-y-5 max-w-4xl mx-auto">
            {evaluationFramework.map(tier => (
              <div key={tier.tier} className={`rounded-xl border-2 overflow-hidden ${
                tier.colour === "green" ? "border-green-200 bg-green-50/20" :
                tier.colour === "amber" ? "border-amber-200 bg-amber-50/20" :
                "border-red-200 bg-red-50/20"
              }`}>
                <div className="px-5 py-3 border-b border-current/10">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    tier.colour === "green" ? "bg-green-50 text-green-700" :
                    tier.colour === "amber" ? "bg-amber-50 text-amber-700" :
                    "bg-red-50 text-red-700"
                  }`}>{tier.tier}</span>
                </div>
                <div className="p-5">
                  <ul className="space-y-2">
                    {tier.signals.map(signal => (
                      <li key={signal} className="flex items-start gap-2">
                        {tier.colour === "green"
                          ? <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                          : tier.colour === "amber"
                          ? <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                          : <XCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                        }
                        <span className="text-sm text-body">{signal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 6. FAQ ══ */}
      <section className="section-padding surface-sunken" aria-label="FAQ SEO credentials Pakistan">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Questions About SEO Expert Credentials in Pakistan
            </h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqSchema.mainEntity.map((f: any, i: number) => (
              <details key={f.name} className="faq-item" open={i === 0}>
                <summary className="cursor-pointer font-semibold text-heading list-none flex items-center justify-between px-5 py-4 text-sm">
                  {f.name}
                  <span className="ml-4 text-primary text-xl shrink-0">+</span>
                </summary>
                <div className="px-5 pb-4">
                  <p className="text-sm text-body leading-relaxed">{f.acceptedAnswer.text}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 7. CROSS-LINKS ══ */}
      <section className="section-padding" aria-label="Verify Naveed Ganatra directly">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3 text-center">Verify Directly</p>
            <h2 className="text-2xl font-bold mb-6 text-center text-heading">
              All the Places Naveed Ganatra's Credentials Can Be Checked
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {[
                { label: "LinkedIn Profile", href: "https://www.linkedin.com/in/naveed-ganatra-search-engine-optimization-specialist/", sub: "Work history, certifications, endorsements", external: true },
                { label: "YouTube Channel", href: "https://www.youtube.com/@naveedganatra", sub: "100+ videos — live expertise demonstration", external: true },
                { label: "ProSEOToolkit.com", href: "https://proseotoolkit.com", sub: "Built SEO tool — use it yourself", external: true },
                { label: "SEO Expert in Karachi", href: "/", sub: "Campaign results with GSC data", external: false },
              ].map(l => (
                l.external ? (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="metric-card text-center group flex flex-col items-center">
                    <p className="font-semibold text-heading text-xs group-hover:text-primary transition-colors mb-1 flex items-center gap-1">
                      {l.label} <ExternalLink className="h-3 w-3" />
                    </p>
                    <p className="text-xs text-subtle">{l.sub}</p>
                  </a>
                ) : (
                  <Link key={l.label} to={l.href} className="metric-card text-center group flex flex-col items-center">
                    <p className="font-semibold text-heading text-xs group-hover:text-primary transition-colors mb-1">{l.label}</p>
                    <p className="text-xs text-subtle">{l.sub}</p>
                  </Link>
                )
              ))}
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { label: "How to Hire an SEO Expert", href: "/how-to-hire-seo-expert-karachi", sub: "10 questions including credential verification" },
                { label: "SEO Expert Cost Karachi", href: "/seo-expert-cost-karachi", sub: "Pricing and ROI framework" },
                { label: "Freelance SEO Expert", href: "/freelance-seo-expert-karachi", sub: "Independent specialist vs agency" },
                { label: "SEO Consulting", href: "/seo-consulting", sub: "Advisory without execution" },
                { label: "SEO Agency Karachi", href: "/seo-agency-karachi", sub: "Full agency service alternative" },
              ].map(l => (
                <Link key={l.label} to={l.href} className="metric-card text-center group">
                  <p className="font-semibold text-heading text-xs group-hover:text-primary transition-colors mb-1">{l.label}</p>
                  <p className="text-xs text-subtle">{l.sub}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner heading="Ready to Verify NG Digital's Credentials in a Free Consultation?" />
    </main>
  </Layout>
);

export default GoogleCertifiedSeoExpertPakistan;
