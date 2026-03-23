import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import JsonLd, { personSchema, buildBreadcrumb, buildWebPage } from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import { CheckCircle2, TrendingUp, Globe, Star, ArrowRight } from "lucide-react";

const breadcrumb = buildBreadcrumb([
  { name: "Home", url: "https://seoexpertinkarachi.com/" },
  { name: "Case Studies", url: "https://seoexpertinkarachi.com/case-studies" },
]);
const webPage = buildWebPage({
  name: "SEO Case Studies — Real Client Results with GSC Data",
  description: "Real SEO results with Google Search Console data: streaming platforms, local US businesses, UK e-commerce, and Pakistan-based websites across 5 industries and 4 markets.",
  url: "https://seoexpertinkarachi.com/case-studies",
});
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "SEO Case Studies — Naveed Ganatra NG Digital",
  description: "Verified SEO results from real client campaigns across Pakistan, USA, and UK markets — all backed by Google Search Console data.",
  author: { "@type": "Person", name: "Naveed Ganatra", url: "https://seoexpertinkarachi.com/" },
  numberOfItems: 5,
};

/* ─── Case studies data ─── */
const cases = [
  {
    id: "iptv-streaming-platform",
    gscImage: "/gsc-screenshots/gsc-iptv-streaming-usman.png",
    label: "Streaming · International",
    colour: "blue",
    title: "Streaming Platform — 44.4K Impressions with 5.4% CTR",
    duration: "10+ months",
    market: "International",
    period: "Last 3 months shown",
    metrics: [
      { value: "2.39K", label: "Organic clicks (3 months)" },
      { value: "44.4K", label: "Total impressions" },
      { value: "5.4%", label: "Average CTR — highest of all campaigns" },
      { value: "17.7", label: "Average position" },
    ],
    standout: "5.4% CTR",
    standoutNote: "A 5.4% average CTR across the full keyword set means the content is precisely aligned with what searchers are actually looking for — a signal of strong search intent matching, not just broad visibility.",
    situation: "An international streaming platform targeting a competitive on-demand content niche. The site had existing domain history but weak topical authority across its core content categories and minimal click-through performance despite reasonable impression volumes.",
    approach: [
      "Full technical audit identifying indexation gaps and crawl budget inefficiencies across a large content library",
      "Keyword intent mapping — classifying every target query as informational, commercial, or transactional and aligning page content accordingly",
      "Topical authority cluster building around core content categories — pillar pages supported by semantically related supporting content",
      "CTR optimisation — rewriting title tags and meta descriptions to match the precise language searchers use, lifting click rate on existing impressions",
      "Internal link architecture restructured to pass authority from established pages to new cluster content",
    ],
    gscContext: "The 5.4% average CTR is the standout metric here — most sites at position 17.7 average earn 1 to 2% CTR. The higher rate indicates the title tags and meta descriptions are well matched to search intent, meaning visitors who click are genuinely looking for what the page offers.",
    review: {
      name: "Usman",
      role: "CEO, Streaming Platform",
      text: "I had worked with three different SEO providers before Naveed and none of them could explain why the traffic wasn't converting. Naveed diagnosed the issue in the first audit — we were ranking for queries that didn't match our actual content. Within 4 months he had restructured the entire content architecture and our CTR more than doubled. The clicks we get now actually turn into signups. That's what I was paying for all along.",
    },
  },
  {
    id: "ott-entertainment-usa",
    gscImage: "/gsc-screenshots/gsc-ott-entertainment-saqib.png",
    label: "OTT · USA Market",
    colour: "purple",
    title: "OTT Entertainment Platform — Textbook SEO Compounding Curve",
    duration: "6 months",
    market: "United States",
    period: "Last 6 months shown",
    metrics: [
      { value: "903", label: "Organic clicks (6 months)" },
      { value: "41.6K", label: "Total impressions" },
      { value: "2.2%", label: "Average CTR" },
      { value: "12.9", label: "Average position" },
    ],
    standout: "Sharp traffic acceleration from month 4",
    standoutNote: "The GSC chart shows exactly how legitimate SEO compounds: flat for the first 3 months while technical foundations and content clusters are built, then a sharp upward spike from month 4 onward as topical authority begins registering with Google.",
    situation: "A US-market OTT entertainment service helping users access Indian and South Asian streaming content. Starting from a low organic baseline, the campaign targeted a competitive English-language market against established streaming platforms with significant domain authority.",
    approach: [
      "Competitive gap analysis identifying content clusters where established competitors had thin coverage",
      "Long-tail content strategy targeting specific show, channel, and streaming service queries with informational intent",
      "Technical performance optimisation for US-based audiences — Core Web Vitals improvements for fast domestic loading",
      "Topical authority development across entertainment sub-categories before targeting broader competitive head terms",
      "Link acquisition from entertainment and tech publications to build domain authority against established competitors",
    ],
    gscContext: "The flat-then-spike pattern in the traffic chart is not a problem — it is exactly how honest SEO works. Months 1 to 3 build the infrastructure: technical fixes, content clusters, initial links. Month 4 onward is when Google's trust in the topical authority signals begins producing rankings. Clients who understand this pattern do not panic in month 2.",
    review: {
      name: "Saqib Ahmed",
      role: "CEO, OTT Entertainment Platform",
      text: "The first three months were nerve-wracking — I kept checking and the traffic wasn't moving. Naveed told me this was normal and showed me the impressions data growing steadily in the background. Then in month 4 the clicks started coming and they haven't stopped. Six months later we are generating consistent organic traffic that costs us nothing per click compared to our paid campaigns. The ROI comparison is not even close.",
    },
  },
  {
    id: "response-and-earn",
    gscImage: "/gsc-screenshots/gsc-response-and-earn-rizwan.png",
    label: "Earn Online · Pakistan",
    colour: "green",
    title: "Response & Earn — Zero to 37.5K Impressions in 6 Months",
    duration: "6 months",
    market: "Pakistan / International",
    period: "Last 6 months shown",
    verifiable: true,
    domain: "responseandearn.com",
    metrics: [
      { value: "877", label: "Organic clicks from zero" },
      { value: "37.5K", label: "Total impressions from zero" },
      { value: "2.3%", label: "Average CTR" },
      { value: "34", label: "Average position — improving" },
    ],
    standout: "Built from absolute zero",
    standoutNote: "This campaign started with a new domain — zero organic traffic, zero impressions, zero existing rankings. Everything visible in the GSC data was built from scratch in 6 months through foundational technical SEO, content cluster development, and systematic link building.",
    situation: "Response & Earn is an online platform that pays users for completing surveys. The domain was new with no organic history and no existing content. The challenge was to build topical authority from scratch in a competitive earn-online niche while establishing the E-E-A-T signals required for a platform handling user payments.",
    approach: [
      "New domain strategy — foundational technical setup, sitemap, schema, and crawl architecture before any content",
      "Topical authority cluster built around survey and earn-online topics — covering all facets of the niche before targeting competitive head terms",
      "Trust and E-E-A-T signal building — about pages, payment proof content, and transparent disclosure content to satisfy Google's quality requirements for earn-online platforms",
      "Long-tail first strategy — ranking zero-competition 4 to 5 word queries first to build domain authority before approaching competitive terms",
      "Internal link architecture designed to channel authority from informational content to conversion pages",
    ],
    gscContext: "Starting from zero is the hardest SEO scenario — there is no existing authority to build on, no historical data to learn from, and Google needs time to establish trust in a new domain. The fact that 37.5K impressions and 877 clicks were achieved in 6 months from a cold start demonstrates that the foundation was built correctly from day one.",
    review: {
      name: "Rizwan",
      role: "Owner, Response & Earn",
      text: "I was starting a completely new platform and had no idea how to get it found on Google. Naveed started with a proper audit of everything — even before we had much content — and built the entire SEO structure from the ground up. Six months in we have real organic traffic bringing in new signups every day without spending on ads. The data is right there in Search Console for anyone to verify. I wish I had found Naveed before wasting time with other so-called experts.",
    },
  },
  {
    id: "the-m-affect-texas",
    gscImage: "/gsc-screenshots/gsc-the-m-affect-mehwish.png",
    label: "Beauty Salon · USA Local SEO",
    colour: "amber",
    title: "The M Affect — 140K Impressions for a Local Salon in Grapevine, Texas",
    duration: "6 months",
    market: "USA — Grapevine, Texas",
    period: "Last 6 months shown",
    metrics: [
      { value: "630", label: "Organic clicks (6 months)" },
      { value: "140K", label: "Total impressions — largest of all campaigns" },
      { value: "0.5%", label: "CTR — will surge as positions improve to page 1" },
      { value: "17.5", label: "Average position — approaching page 1" },
    ],
    standout: "140K impressions for a single local salon",
    standoutNote: "140K impressions for a neighbourhood-level local service business is exceptional. This volume was built by targeting not just Grapevine but the full surrounding area — Southlake, Colleyville, Keller, and nearby communities — building a neighbourhood-by-neighbourhood local SEO presence that dominates the entire metro area.",
    situation: "The M Affect is a semi-permanent makeup studio in Grapevine, Texas, offering microblading, powder brows, lip blushing, and related services. The owner wanted to build organic visibility across Grapevine and surrounding cities to reduce dependence on paid social advertising for new client acquisition.",
    approach: [
      "Neighbourhood-level local SEO strategy — separate optimised pages for Grapevine, Southlake, Colleyville, and surrounding communities",
      "Google Business Profile optimisation for semi-permanent makeup service categories with photo and Q&A strategy",
      "Service-specific content pages for each procedure — microblading, powder brows, lip blushing — targeting both procedure queries and local variants",
      "Review acquisition strategy to build the GBP authority signals Google uses for local pack rankings",
      "Schema markup for local business, service, and FAQ rich results across all service pages",
    ],
    gscContext: "The CTR of 0.5% looks low but tells a specific story: the site is appearing for 140K searches but mostly ranking at position 17.5 — page 2. As the neighbourhood pages and GBP authority build over the next 2 to 3 months, positions will cross the page 1 threshold and CTR will jump to 3 to 8% — turning those 140K impressions into a very significant click volume for a local business.",
    review: {
      name: "Mehwish Madni",
      role: "Owner, The M Affect — Grapevine, Texas",
      text: "I was spending a lot on Instagram and Facebook ads to bring in new clients and wanted a more sustainable way to grow. Naveed put together a local SEO strategy that covered not just Grapevine but all the surrounding cities — Southlake, Colleyville, the whole area. Six months later I can see 140,000 searches where my business is appearing. As my rankings move to page 1 those numbers are going to translate directly into bookings. The foundation is there — I can see it in the data.",
    },
  },
  {
    id: "fitness-products-uk",
    gscImage: "/gsc-screenshots/gsc-fitness-uk-mobeen.png",
    label: "Fitness Products · UK E-commerce",
    colour: "teal",
    title: "Fitness Products — Sharp Acceleration in Months 3 to 4, UK Market",
    duration: "4+ months",
    market: "United Kingdom",
    period: "Last 3 months shown",
    metrics: [
      { value: "429", label: "Organic clicks (3 months)" },
      { value: "14.1K", label: "Total impressions" },
      { value: "3%", label: "Average CTR" },
      { value: "53.3", label: "Average position — dropping fast" },
    ],
    standout: "Steepest recent acceleration",
    standoutNote: "The GSC chart shows all three lines — clicks, impressions, and positions — turning sharply upward in the final 3 to 4 weeks. This is the transition from foundation phase to momentum phase, and it happens fast once it starts. Month 5 and 6 will show significantly stronger numbers.",
    situation: "A UK fitness products brand selling direct-to-consumer in a competitive British e-commerce market. The campaign started with limited organic presence and needed to build visibility against established UK fitness retailers with significant domain authority and content investment.",
    approach: [
      "UK-specific keyword research — identifying search intent differences between UK and US fitness queries, targeting British English terminology",
      "Product category content strategy — topical authority clusters built around fitness equipment, nutrition, and workout categories",
      "Technical e-commerce SEO — product schema, breadcrumb schema, category page optimisation, and site architecture improvements",
      "Competitor content gap analysis — identifying topics where established UK fitness retailers had thin or outdated coverage",
      "Link building targeting UK fitness and health publications to build local domain authority",
    ],
    gscContext: "The average position of 53.3 will look alarming to someone unfamiliar with SEO timelines, but the chart tells a different story — it is improving rapidly. In 4 months from a standing start against established UK retailers, the trajectory is excellent. The business is already generating regular leads at this stage. In 3 more months the position average will likely halve.",
    review: {
      name: "Mobeen Haroon",
      role: "Owner, Fitness Products Brand — UK",
      text: "Breaking into the UK fitness market organically felt impossible with all the big retailers dominating search. Naveed built the strategy around finding the gaps rather than going head to head with them from day one. Four months in we are getting regular leads from organic search and the momentum is clearly building — the last few weeks of data have been the strongest yet. I am genuinely excited to see where this is in another 6 months.",
    },
  },
];

/* ─── Own project ─── */
const ownProject = {
  title: "ProSEOToolkit.com — Own SEO Tool Built and Ranked from Scratch",
  domain: "proseotoolkit.com",
  gscImage: "/gsc-screenshots/gsc-proseotoolkit-naveed.png",
  duration: "16 months",
  metrics: [
    { value: "3.9K", label: "Total clicks (16 months)" },
    { value: "669K", label: "Total impressions" },
    { value: "0.6%", label: "Average CTR" },
    { value: "58.2", label: "Average position" },
  ],
  description: "ProSEOToolkit.com is a free SEO tools platform built and ranked entirely by Naveed Ganatra — keyword research tools, SERP analysis, entity checkers, and content analysis tools available free to the SEO community. The 669K impressions over 16 months represents the most extensive SEO dataset in this portfolio — and the only one where every single decision, from technical architecture to content strategy to link building, was made and executed personally. A provider who can rank their own tool in a competitive tools niche does not just teach SEO — they practise it on their own assets.",
};

const colourMap: Record<string, { border: string; badge: string; label: string }> = {
  blue: { border: "border-blue-200", badge: "bg-blue-50 text-blue-700", label: "text-blue-600" },
  purple: { border: "border-purple-200", badge: "bg-purple-50 text-purple-700", label: "text-purple-600" },
  green: { border: "border-green-200", badge: "bg-green-50 text-green-700", label: "text-green-600" },
  amber: { border: "border-amber-200", badge: "bg-amber-50 text-amber-700", label: "text-amber-600" },
  teal: { border: "border-teal-200", badge: "bg-teal-50 text-teal-700", label: "text-teal-600" },
};

const CaseStudies = () => (
  <Layout>
    <SeoHead
      title="SEO Case Studies — Real Client Results with GSC Data | NG Digital"
      description="Real SEO results backed by Google Search Console data — streaming platforms, OTT entertainment, earn-online platforms, local US salons, and UK e-commerce across 5 campaigns in 4 markets."
      canonical="https://seoexpertinkarachi.com/case-studies"
    />
    <JsonLd data={articleSchema} />
    <JsonLd data={personSchema} />
    <JsonLd data={breadcrumb} />
    <JsonLd data={webPage} />

    <main>

      {/* ── Hero ── */}
      <section className="section-padding surface-sunken" aria-label="Case studies introduction">
        <div className="section-container">
          <div className="max-w-4xl">
            <p className="section-eyebrow mb-3">Verified Results</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
              Real SEO Results — Backed by Google Search Console Data
            </h1>
            <p className="text-lg text-body mb-4">
              Every result below comes directly from Google Search Console — the only authoritative data source for what Google actually delivers to a site. No third-party estimates, no Ahrefs traffic projections, no percentage claims without absolute numbers. Clicks, impressions, CTR, and positions from the source.
            </p>
            <p className="text-base text-body">
              Five active client campaigns across streaming, OTT entertainment, earn-online, local US beauty services, and UK fitness e-commerce — plus one own project running 16 months of data.
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              {[
                { label: "5 Active client campaigns" },
                { label: "4 Markets: Pakistan · USA · UK · International" },
                { label: "All data from Google Search Console" },
                { label: "10+ months longest engagement" },
              ].map(t => (
                <span key={t.label} className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">{t.label}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Case studies ── */}
      {cases.map((cs, i) => {
        const c = colourMap[cs.colour];
        return (
          <article
            key={cs.id}
            id={cs.id}
            className={`section-padding ${i % 2 !== 0 ? "surface-sunken" : ""}`}
            aria-label={cs.title}
          >
            <div className="section-container">
              <div className="max-w-4xl">

                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-6 flex-wrap">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${c.badge}`}>{cs.label}</span>
                      {cs.verifiable && (
                        <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3" /> Verifiable domain
                        </span>
                      )}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-heading">{cs.title}</h2>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-subtle">{cs.duration} · {cs.market}</p>
                    <p className="text-xs text-subtle">{cs.period}</p>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  {cs.metrics.map(m => (
                    <div key={m.label} className={`metric-card text-center border-2 ${c.border}`}>
                      <p className={`text-3xl font-bold ${c.label}`}>{m.value}</p>
                      <p className="text-xs text-subtle mt-1 leading-snug">{m.label}</p>
                    </div>
                  ))}
                </div>

                {/* GSC Screenshot */}
                <div className="rounded-xl border-2 border-border overflow-hidden mb-6">
                  <div className="px-4 py-2 surface-sunken border-b flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="flex-1 bg-white/60 rounded px-3 py-1 text-xs text-subtle text-center">
                      Google Search Console — Performance Report
                    </div>
                    <span className="text-xs text-subtle">{cs.period}</span>
                  </div>
                  <img
                    src={cs.gscImage}
                    alt={`Google Search Console performance data for ${cs.title}`}
                    className="w-full block"
                    loading="lazy"
                  />
                </div>

                {/* Standout */}
                <div className={`rounded-xl border-2 ${c.border} bg-white/40 p-4 mb-6`}>
                  <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-1">Key metric</p>
                  <p className="font-semibold text-heading text-sm mb-1">{cs.standout}</p>
                  <p className="text-sm text-body leading-relaxed">{cs.standoutNote}</p>
                </div>

                {/* Challenge + Approach */}
                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="font-semibold text-heading text-sm mb-3">Situation</h3>
                    <p className="text-sm text-body leading-relaxed">{cs.situation}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-heading text-sm mb-3">What was done</h3>
                    <ul className="space-y-2">
                      {cs.approach.map(a => (
                        <li key={a} className="flex items-start gap-2">
                          <ArrowRight className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                          <span className="text-xs text-body leading-relaxed">{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* GSC context */}
                <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 mb-6">
                  <p className="text-xs font-bold text-primary mb-1">Reading the GSC data</p>
                  <p className="text-sm text-body leading-relaxed">{cs.gscContext}</p>
                </div>

                {/* Review */}
                <div className="rounded-xl border bg-card p-5">
                  <div className="flex mb-3">
                    {[1,2,3,4,5].map(s => <Star key={s} className="h-4 w-4 text-amber-400 fill-amber-400" />)}
                  </div>
                  <p className="text-sm text-body leading-relaxed mb-4 italic">"{cs.review.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-xs font-bold text-primary">{cs.review.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-heading text-sm">{cs.review.name}</p>
                      <p className="text-xs text-subtle">{cs.review.role}</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </article>
        );
      })}

      {/* ── Own project ── */}
      <section className="section-padding surface-sunken" aria-label="ProSEOToolkit own project">
        <div className="section-container">
          <div className="max-w-4xl">
            <p className="section-eyebrow mb-3">Own Project</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-heading mb-2">{ownProject.title}</h2>
            <p className="text-sm text-subtle mb-6">
              <a href="https://proseotoolkit.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                proseotoolkit.com
              </a> · {ownProject.duration} of data · All data from Google Search Console
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {ownProject.metrics.map(m => (
                <div key={m.label} className="metric-card text-center border-2 border-primary/20">
                  <p className="text-3xl font-bold text-primary">{m.value}</p>
                  <p className="text-xs text-subtle mt-1 leading-snug">{m.label}</p>
                </div>
              ))}
            </div>
            <div className="rounded-xl border-2 border-border overflow-hidden mb-6">
              <div className="px-4 py-2 surface-sunken border-b flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="flex-1 bg-white/60 rounded px-3 py-1 text-xs text-subtle text-center">
                  Google Search Console — ProSEOToolkit.com — 16 months
                </div>
              </div>
              <img
                src={ownProject.gscImage}
                alt="Google Search Console 16-month performance data for ProSEOToolkit.com"
                className="w-full block"
                loading="lazy"
              />
            </div>
            <p className="text-sm text-body leading-relaxed">{ownProject.description}</p>
          </div>
        </div>
      </section>

      {/* ── Methodology ── */}
      <section className="section-padding" aria-label="SEO methodology across all campaigns">
        <div className="section-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold text-heading mb-4">What Every Campaign Has in Common</h2>
            <p className="text-body mb-6">
              Different industries, different markets, different starting positions — but the same methodology applied consistently across all five campaigns above.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: "Technical foundation first", body: "Every campaign starts with a full technical audit. Content and links built on a broken technical foundation produce fraction-of-potential results." },
                { title: "Search intent mapping", body: "Every target keyword is classified by intent before any content is written. Ranking for the wrong intent type produces traffic that does not convert." },
                { title: "Topical authority clusters", body: "Content is never produced as isolated articles. Every piece belongs to a topic cluster with a pillar page, supporting pages, and structured internal linking." },
                { title: "GSC-verified reporting", body: "Every monthly report tracks keyword positions and organic CTR from Google Search Console directly — not third-party estimates." },
              ].map(m => (
                <div key={m.title} className="metric-card">
                  <h3 className="font-semibold text-heading text-sm mb-2">{m.title}</h3>
                  <p className="text-xs text-body leading-relaxed">{m.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA links ── */}
      <section className="section-padding surface-sunken" aria-label="Next steps">
        <div className="section-container max-w-4xl">
          <div className="metric-card border-primary/20 bg-primary/5 mb-5">
            <h2 className="font-bold text-heading text-base mb-2">Want Results Like These for Your Business?</h2>
            <p className="text-sm text-body mb-4">
              A free consultation covers your industry, current website condition, keyword targets, and what a realistic campaign looks like for your specific situation — including a timeline estimate and what the GSC data should show at each stage.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="https://wa.me/923232877850" target="_blank" rel="noopener noreferrer" className="btn-primary text-sm">
                Book Free Consultation <ArrowRight className="h-4 w-4" />
              </a>
              <Link to="/" className="btn-ghost text-sm">SEO Expert in Karachi →</Link>
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: "What SEO Costs", href: "/seo-expert-cost-karachi", sub: "PKR pricing tiers and ROI framework" },
              { label: "How to Hire an SEO Expert", href: "/how-to-hire-seo-expert-karachi", sub: "Due diligence before committing" },
              { label: "Credentials Explained", href: "/google-certified-seo-expert-pakistan", sub: "Verifiable qualifications and track record" },
            ].map(l => (
              <Link key={l.label} to={l.href} className="metric-card text-center group">
                <p className="font-semibold text-heading text-xs group-hover:text-primary transition-colors mb-1">{l.label}</p>
                <p className="text-xs text-subtle">{l.sub}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner heading="Real Data. Real Results. Let's Build Yours." />
    </main>
  </Layout>
);

export default CaseStudies;
