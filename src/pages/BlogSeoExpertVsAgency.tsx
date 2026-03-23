import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import JsonLd, { personSchema, buildBreadcrumb, buildWebPage } from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import BlogWrapper from "@/components/BlogWrapper";
import {
  ArrowLeft, Calendar, Clock, User, CheckCircle2, XCircle,
  ArrowRight, AlertTriangle, TrendingUp, Users, User as UserIcon,
  Layers, Link2, Shield, BarChart3,
} from "lucide-react";

/* ─── Schema ─── */
const breadcrumb = buildBreadcrumb([
  { name: "Home", url: "https://seoexpertinkarachi.com/" },
  { name: "Blog", url: "https://seoexpertinkarachi.com/blog" },
  { name: "SEO Expert vs SEO Agency", url: "https://seoexpertinkarachi.com/blog/seo-expert-vs-seo-agency" },
]);
const webPage = buildWebPage({
  name: "SEO Expert vs SEO Agency in Pakistan — How to Choose (2026 Guide)",
  description: "The complete guide to choosing between an SEO expert and an SEO agency in Pakistan — structural differences, how each model builds topical authority and link equity differently, the lifecycle of the decision, hybrid models, and the cost of making the wrong choice.",
  url: "https://seoexpertinkarachi.com/blog/seo-expert-vs-seo-agency",
});
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "SEO Expert vs SEO Agency in Pakistan — How to Choose (2026 Guide)",
  description: "Complete guide to the SEO expert vs agency decision in Pakistan — structural differences, how each model handles topical authority, link equity, and E-E-A-T differently, lifecycle signals, hybrid models, and what the wrong choice costs in PKR.",
  author: {
    "@type": "Person",
    name: "Naveed Ganatra",
    url: "https://seoexpertinkarachi.com/",
    sameAs: [
      "https://pk.linkedin.com/in/naveed-ganatra-search-engine-optimization-specialist",
      "https://www.youtube.com/@naveedganatra",
    ],
  },
  publisher: { "@type": "Organization", name: "NG Digital", url: "https://seoexpertinkarachi.com/" },
  datePublished: "2026-03-01",
  dateModified: "2026-03-22",
  mainEntityOfPage: "https://seoexpertinkarachi.com/blog/seo-expert-vs-seo-agency",
  keywords: ["SEO expert vs SEO agency Pakistan", "freelance SEO vs agency Karachi", "should I hire SEO expert or agency Pakistan"],
};
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the difference between an SEO expert and an SEO agency?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An SEO expert is an individual specialist who personally handles your campaign — strategy, keyword research, technical SEO, content direction, and link acquisition are all driven by one person with direct accountability for every decision. An SEO agency is an organisation that manages your campaign through a team structure: an account manager handles client communication, a technical analyst handles site health, a content team handles writing, and a link builder handles outreach. Each person specialises in one area. The structural difference matters because it changes where quality decisions are made — an expert makes them personally with full campaign context, while an agency makes them across departments, each seeing only their piece of the campaign.",
      },
    },
    {
      "@type": "Question",
      name: "Which builds topical authority better — an SEO expert or an agency?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For most Pakistani SMBs, a senior SEO expert builds topical authority more effectively than an agency at the same price point. Topical authority — the process of making Google recognise your site as the most comprehensive resource on a topic — requires integrated decisions: which keyword clusters to target, what content to produce, how to structure internal links between pillar and cluster pages, and what gaps competitors have that you can exploit. When one person makes all these decisions with full campaign context, they can build a coherent topical map. When decisions are split across a content team, an account manager, and a technical analyst — each working from a brief — topical coherence is harder to maintain. The exception is when content volume requirements exceed what one expert can produce, which typically happens above 12 to 15 pieces per month.",
      },
    },
    {
      "@type": "Question",
      name: "When should a Pakistani business switch from an SEO expert to an agency?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Four signals that a Pakistani business has outgrown an individual SEO expert and genuinely needs agency scale: First, you are running active campaigns in more than 4 Pakistani cities simultaneously, each requiring distinct local content and Google Business Profile strategy. Second, you need SEO, paid search, social media, and PR to operate as a unified channel with shared data — the coordination overhead requires team infrastructure. Third, your content requirements have grown to 15 or more pieces per month across multiple topic clusters — sustainable production requires a dedicated content team. Fourth, your domain has grown to the point where technical SEO at scale (programmatic pages, international hreflang, JavaScript rendering at enterprise volume) requires specialist engineering knowledge alongside SEO strategy.",
      },
    },
    {
      "@type": "Question",
      name: "What is a hybrid SEO model and when does it make sense in Pakistan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A hybrid SEO model is an arrangement where a full-service agency is hired but a named senior SEO specialist is designated as the lead on your account — not an account manager, but the actual strategist who makes keyword, content, and link decisions. This model attempts to combine agency infrastructure (content team, link building outreach capacity, reporting systems) with individual expert accountability. In Pakistan, this model makes sense when your campaign has grown in scale to genuinely need team execution but you have been burned by the principal-agent problem of standard agency engagements — where the senior knowledge in the sales pitch disappears into junior execution after signing. Negotiating named specialist accountability in writing before signing is the key to making a hybrid model work. Without it, you are paying agency prices for standard account manager execution.",
      },
    },
    {
      "@type": "Question",
      name: "What does it cost to make the wrong choice between an SEO expert and an agency in Pakistan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The cost of making the wrong choice depends on which direction the mistake goes. Hiring an agency when you needed an expert: at PKR 80,000 to 120,000/month over 6 months, you spend PKR 480,000 to 720,000 on an engagement where PKR 20,000 to 30,000 per month of senior SEO thinking was actually applied to your campaign. The remaining budget funded overhead. The opportunity cost is the organic traffic and keyword positions you could have built with full-budget senior execution during those 6 months — typically 6 to 12 months of additional compounding that the wrong model delayed. Hiring an expert when you needed agency scale: the cost is usually campaign scope limitations — a single expert cannot run simultaneous 5-city campaigns or produce 15+ content pieces monthly. The organic CTR opportunity in those unserved markets or content gaps remains uncaptured until you scale the investment.",
      },
    },
  ],
};

/* ─── How each model approaches SEO differently ─── */
const modelApproach = [
  {
    dimension: "Building topical authority",
    expert: "One brain sees the full keyword cluster, content architecture, and internal link structure simultaneously. Topical decisions — which pillar page to build, which cluster topics to prioritise, how to map search intent across the cluster — are made with complete context and no coordination overhead.",
    agency: "Topical authority planning typically sits with the account manager or strategist, but content production sits with a different team working from a brief. Internal linking decisions are often made by whoever publishes the content. The coherence of topical authority architecture depends on how well briefs translate across departments.",
    edgeCase: "At high content volumes (15+ pieces/month), agency content teams outproduce what one expert can manage — but coordination quality becomes the limiting factor.",
  },
  {
    dimension: "Link equity strategy",
    expert: "Link acquisition is managed with direct knowledge of which pages need authority most, which anchor text patterns would look natural versus manipulative, and which publications — by domain rating (DR), the score measuring a site's overall link authority — are worth pursuing versus which are noise. The expert who knows the content cluster also knows where link equity should flow within it.",
    agency: "Link building is typically handled by a separate outreach specialist who works from a target page list. They know the DR targets but may not have deep context on why specific pages need authority at specific moments in the campaign's topical authority development.",
    edgeCase: "For very high-volume link acquisition (10+ per month), agency outreach teams can run more simultaneous campaigns than one expert. Quality per link typically remains the key variable.",
  },
  {
    dimension: "E-E-A-T signal building",
    expert: "E-E-A-T — Experience, Expertise, Authoritativeness, and Trustworthiness — is built through author credentials, publication references, and demonstration of genuine knowledge in content. An individual expert who writes content personally, or who closely directs a writer, can embed real E-E-A-T signals: specific experiences, named credentials, real case study references.",
    agency: "E-E-A-T signals depend on writer quality. A junior content writer following a brief produces E-E-A-T signals that look correct structurally but lack the genuine expertise depth that Google's quality raters look for in YMYL (Your Money Your Life) categories — healthcare, finance, legal. The quality gap is most visible in professional services and healthcare content.",
    edgeCase: "Agencies with vertical specialisation — a healthcare SEO agency staffed by people with healthcare backgrounds — can produce stronger E-E-A-T than a generalist expert. This is the exception, not the standard.",
  },
  {
    dimension: "Handling algorithm updates",
    expert: "A single expert monitoring your campaign knows immediately when a Google algorithm update affects your specific pages, can diagnose the cause within 48 hours using Search Console data, and can implement fixes without internal coordination delay.",
    agency: "Algorithm update response requires the account manager to identify the issue, brief the technical analyst, coordinate with the content team on any content quality fixes, and report back. Response quality depends on the priority given to your account among 20+ others the manager handles simultaneously.",
    edgeCase: "Agencies with dedicated monitoring teams can detect ranking drops faster than a solo expert if the expert is not actively checking. Monitoring systems versus human judgment is the real tradeoff.",
  },
  {
    dimension: "Search intent calibration",
    expert: "When keyword cannibalization risk appears — two pages competing for the same search intent — the expert diagnoses it with full campaign context and resolves it immediately. Search intent calibration across the full keyword architecture is a continuous, context-aware process.",
    agency: "Keyword cannibalization is typically caught in audits rather than in real time. The account manager may not notice that a content piece published by the content team is competing with an existing page until the next monthly review — by which time both pages have been indexed and are suppressing each other.",
    edgeCase: "Agencies with integrated keyword monitoring tools can catch cannibalization algorithmically regardless of team structure.",
  },
];

/* ─── The business stage lifecycle ─── */
const lifecycle = [
  {
    stage: "Early stage (0–2 years, PKR 0–50M revenue)",
    rightModel: "Senior SEO expert",
    why: "At this stage, organic search is one of a small number of marketing channels, the keyword cluster is focused, and the content volume requirement is manageable for one expert. Full budget applied to senior execution produces the fastest topical authority development. Agency overhead at this stage funds infrastructure that serves no purpose — you are not managing 5 city campaigns simultaneously.",
    signals: ["Monthly SEO budget PKR 30,000–100,000", "One city or one national market", "Under 8–10 content pieces per month needed", "No existing team to coordinate with"],
  },
  {
    stage: "Growth stage (2–5 years, PKR 50M–500M revenue)",
    rightModel: "Senior expert or hybrid",
    why: "At this stage, the campaign is producing results and scale questions emerge — more cities, more content clusters, more keywords to track. The decision point is whether the required scale genuinely needs team infrastructure or whether a senior expert with a content writing assistant still covers the scope. Most Pakistani businesses in this bracket are still in expert territory unless they are actively running multi-city campaigns.",
    signals: ["Monthly SEO budget PKR 80,000–200,000", "2–3 cities becoming active markets", "In-house marketing team beginning to form", "Content needs growing toward 10–12 pieces per month"],
  },
  {
    stage: "Scale stage (5+ years, PKR 500M+ revenue)",
    rightModel: "Full-service agency or in-house team",
    why: "At genuine scale — national retail, large e-commerce, financial services, enterprise B2B — the scope of SEO genuinely requires team specialisation. The content volume, the number of active markets, the technical complexity of the site, and the integration with other marketing channels all exceed what one expert can sustainably manage at quality. This is the stage where agency infrastructure stops being overhead and starts being necessary.",
    signals: ["Monthly SEO budget PKR 200,000+", "4+ cities with distinct SEO strategies", "15+ content pieces per month needed", "SEO integrated with paid, social, PR as unified channel"],
  },
];

/* ─── The hybrid model ─── */
const hybridModel = {
  what: "A hybrid SEO model is where you hire an agency but negotiate contractually that a named senior specialist — not an account manager — is designated as the lead on your campaign. This person attends strategy calls, makes keyword and content decisions, and is accountable for campaign performance.",
  whenItMakesSense: "When your campaign genuinely needs agency team scale for content production and link outreach volume, but you have experienced the quality gap of standard account manager execution and need senior-level strategic accountability.",
  howToNegotiateIt: [
    "Name the specific person who will lead your campaign in the contract — not just their title",
    "Require that the named specialist is present on your monthly strategy call, not the account manager",
    "Include a clause allowing you to request a different lead if the named specialist changes roles",
    "Define which decisions require the specialist's direct involvement versus can be delegated",
  ],
  risk: "The hybrid model's biggest risk is that agencies do not like named accountability clauses because they reduce flexibility in staffing. A reluctant agency that agrees to hybrid terms verbally but resists putting them in writing will revert to standard account manager execution within 2 to 3 months.",
};

/* ─── Pakistan market context ─── */
const pakistanContext = [
  {
    factor: "Lower competition makes expert model more viable",
    detail: "In most Karachi local search categories, the number of businesses actively investing in organic search is small enough that a senior expert managing 8 to 10 clients with full attention outperforms the average agency execution. In the US or UK, where every competitor has agency-level SEO investment, agency scale might be necessary to compete. In Karachi, it usually is not.",
  },
  {
    factor: "The PKR/USD exchange rate affects tool cost economics",
    detail: "Enterprise SEO tools (Ahrefs, SEMrush) are priced in USD. A senior expert bearing PKR 27,000 to 55,000/month in tool costs at current exchange rates is investing a significant fraction of a mid-range retainer in tools. Agencies spread this cost across 20+ clients, which appears more efficient but also means each client's strategy is informed by shared data rather than dedicated campaign-level analysis.",
  },
  {
    factor: "Bilingual market complexity favours unified expertise",
    detail: "Karachi's bilingual search market — English for professional and commercial queries, Urdu for local and consumer queries — requires a unified strategy that maps search intent across both languages. A single expert who understands both the English and Urdu keyword architectures and how they interact produces more coherent bilingual topical authority than a team where keyword research, content writing, and link building are split across people who may not all have the same bilingual market insight.",
  },
];

/* ─── BlogWrapper data ─── */
const blogTldr = "For most Pakistani SMBs, a solo SEO expert outperforms an agency at the same budget because overhead costs consume agency fees before any SEO work is done. The decision depends on three factors: budget (experts start at PKR 40K/month vs agency PKR 150K+), scope (one market vs multi-market/multi-language), and communication style (direct access vs account manager). A hybrid model — expert for strategy, agency for content production at scale — is the optimal structure for businesses in the growth phase spending above PKR 200K/month.";
const blogTakeaways = [
  "At the same budget, a solo expert delivers more SEO work — agency fees include overhead, account management, and profit margins before strategy begins.",
  "The key question is not quality — it is scope: one expert handles one strategy well; agencies handle multi-market, multi-team complexity better.",
  "Direct access to the person doing the work is the solo expert's strongest differentiator — no account manager filters exist between client and strategist.",
  "The hybrid model (expert for strategy + agency execution team) is optimal above PKR 200K/month when content production volume requires scale.",
  "Pakistan-specific risk: agency staff turnover is high — the expert you evaluated in the pitch meeting may not be the person running your campaign in month 3.",
];
const blogToc = [
  { id: "execution", label: "How each model executes differently across 5 dimensions" },
  { id: "business-stage", label: "Which model fits which business stage" },
  { id: "hybrid", label: "The hybrid model — best of both" },
  { id: "pakistan", label: "Pakistan market context" },
  { id: "cost", label: "Cost of choosing the wrong model" },
  { id: "faq", label: "Frequently asked questions" },
];
const blogRelated = [
  { title: "10 Red Flags of a Fake SEO Expert in Pakistan", href: "/blog/seo-red-flags-pakistan", category: "Hiring Guide", readTime: "15 min" },
  { title: "The Real ROI of Hiring an SEO Expert in Pakistan", href: "/blog/roi-of-hiring-seo-expert", category: "ROI", readTime: "12 min" },
  { title: "How to Evaluate an SEO Proposal in Pakistan", href: "/blog/how-to-evaluate-seo-proposals", category: "Proposals", readTime: "11 min" },
];

const BlogSeoExpertVsAgency = () => (
  <Layout>
    <SeoHead
      title="SEO Expert vs SEO Agency in Pakistan — Complete Guide to Choosing (2026)"
      description="How SEO experts and agencies differ in building topical authority, link equity, and E-E-A-T signals — the business lifecycle of the decision, hybrid models, Pakistan market context, and what the wrong choice costs."
      canonical="https://seoexpertinkarachi.com/blog/seo-expert-vs-seo-agency"
    />
    <JsonLd data={articleSchema} />
    <JsonLd data={faqSchema} />
    <JsonLd data={personSchema} />
    <JsonLd data={breadcrumb} />
    <JsonLd data={webPage} />

    <main>

      {/* ── Header ── */}
      <section className="section-padding surface-sunken" aria-label="Article header">
        <div className="section-container max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-1 text-sm text-primary hover:text-primary/80 mb-6">
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>
          <span className="inline-block rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-semibold text-primary mb-4">
            Hiring Guide · Pakistan SEO
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-[1.1]">
            SEO Expert vs SEO Agency in Pakistan — How to Choose the Right Model
          </h1>
          <p className="text-lg text-body mb-5">
            The "expert vs agency" question in Pakistani SEO gets answered at a surface level everywhere — comparison tables listing accountability, cost, and communication. Those tables are useful but they miss the more important questions: how does each model build <strong className="text-heading">topical authority</strong> (the process of making Google see your site as the definitive resource on a topic) differently? How does each model handle <strong className="text-heading">link equity</strong> — the authority that flows from external sites to yours — differently? And what are the specific signals that tell you your business has reached the stage where you need to switch models?
          </p>
          <p className="text-base text-body mb-5">
            This post does not repeat the comparison table on the <Link to="/" className="text-primary hover:underline">homepage</Link> or the principal-agent analysis on the <Link to="/freelance-seo-expert-karachi" className="text-primary hover:underline">freelance expert page</Link>. It covers the dimensions of this decision that those pages do not: how each model executes the work differently, the business lifecycle of the choice, the hybrid model that most guides ignore, and the Pakistan-specific factors that make this decision land differently here than in global markets.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-subtle">
            <span className="flex items-center gap-1"><User className="h-4 w-4" /> Naveed Ganatra</span>
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> March 2026</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> 12 min read</span>
          </div>
        </div>
      </section>

      <BlogWrapper
        category="How"
        readTime="15 min"
        date="March 2026"
        tldr={blogTldr}
        keyTakeaways={blogTakeaways}
        tocSections={blogToc}
        relatedPosts={blogRelated}
      >

      {/* ── 1. How each model approaches SEO differently ── */}
      <section className="section-padding" aria-label="How SEO expert vs agency approach SEO work differently">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-4">
            How Does Each Model Actually Do the SEO Work Differently?
          </h2>
          <p className="text-body mb-6">
            The structural difference between models is not just about who you talk to — it is about how decisions get made and where quality gets added or lost. These five dimensions of actual campaign execution show where the models diverge in ways that affect your organic search results.
          </p>
          <div className="space-y-5">
            {modelApproach.map((ma, i) => (
              <div key={ma.dimension} className="rounded-xl border bg-card overflow-hidden">
                <div className="px-5 py-3 border-b surface-sunken">
                  <h3 className="font-semibold text-heading text-sm">{ma.dimension}</h3>
                </div>
                <div className="p-5 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-primary mb-2 flex items-center gap-1">
                        <UserIcon className="h-3.5 w-3.5" /> Senior SEO expert
                      </p>
                      <p className="text-sm text-body leading-relaxed">{ma.expert}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-2 flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" /> SEO agency
                      </p>
                      <p className="text-sm text-body leading-relaxed">{ma.agency}</p>
                    </div>
                  </div>
                  <div className="rounded-lg border-l-4 border-amber-300 bg-amber-50/30 pl-4 pr-3 py-2">
                    <p className="text-xs font-bold text-amber-700 mb-0.5">Edge case where the gap closes or reverses</p>
                    <p className="text-xs text-body leading-relaxed">{ma.edgeCase}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. Business stage lifecycle ── */}
      <section className="section-padding surface-sunken" aria-label="When to use SEO expert vs agency at each business stage">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-4">
            What Business Stage Is Each Model Right For — and When Do You Switch?
          </h2>
          <p className="text-body mb-6">
            The expert vs agency decision is not a permanent choice — it is a stage-appropriate decision that should be re-evaluated as your business grows. Most Pakistani businesses make the switch too early (hiring an agency when expert scale still serves them) or too late (keeping an expert after genuine scale demands team infrastructure). These three stages define the natural transition points.
          </p>
          <div className="space-y-5">
            {lifecycle.map((stage, i) => (
              <div key={stage.stage} className="rounded-xl border bg-card overflow-hidden">
                <div className="px-5 py-3 border-b flex items-center justify-between gap-3 flex-wrap">
                  <div>
                    <p className="text-xs text-subtle mb-0.5">Stage {i + 1}</p>
                    <h3 className="font-semibold text-heading text-sm">{stage.stage}</h3>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full font-semibold shrink-0 ${
                    i === 0 ? "bg-primary/10 text-primary" :
                    i === 1 ? "bg-amber-50 text-amber-700" :
                    "bg-muted text-subtle"
                  }`}>{stage.rightModel}</span>
                </div>
                <div className="p-5">
                  <p className="text-sm text-body mb-4 leading-relaxed">{stage.why}</p>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-2">Signals you are at this stage</p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {stage.signals.map(s => (
                        <div key={s} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                          <span className="text-xs text-body">{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. The hybrid model ── */}
      <section id="hybrid" className="section-padding" aria-label="The hybrid SEO model Pakistan">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-4">
            What Is the Hybrid SEO Model — and How Do You Make It Work?
          </h2>
          <p className="text-body mb-6">
            Most guides on this topic present a binary: expert or agency. There is a third option that most Pakistani businesses do not know to ask for — the hybrid model, where agency infrastructure is combined with individual specialist accountability.
          </p>
          <div className="metric-card mb-5">
            <h3 className="font-semibold text-heading text-sm mb-2">What the hybrid model is</h3>
            <p className="text-sm text-body leading-relaxed mb-4">{hybridModel.what}</p>
            <h3 className="font-semibold text-heading text-sm mb-2">When it makes sense</h3>
            <p className="text-sm text-body leading-relaxed">{hybridModel.whenItMakesSense}</p>
          </div>
          <div className="rounded-xl border bg-card overflow-hidden mb-5">
            <div className="px-5 py-3 border-b surface-sunken">
              <p className="text-xs font-bold uppercase tracking-wide text-subtle">How to negotiate the hybrid model in writing</p>
            </div>
            <div className="p-5 space-y-3">
              {hybridModel.howToNegotiateIt.map((item, i) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="text-xs font-mono font-bold text-primary bg-primary/10 rounded px-2 py-0.5 shrink-0">0{i + 1}</span>
                  <p className="text-sm text-body leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/30 p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-sm text-body"><strong className="text-heading">The risk:</strong> {hybridModel.risk}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Pakistan market context ── */}
      <section id="pakistan" className="section-padding surface-sunken" aria-label="Why Pakistan SEO market makes this decision different">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-4">
            Why Does This Decision Land Differently in Pakistan Than Globally?
          </h2>
          <p className="text-body mb-6">
            Most "SEO expert vs agency" guides are written for US or UK markets where the competitive dynamics, pricing, and search behaviour are fundamentally different from Pakistan. Three Pakistan-specific factors change how this decision should be made.
          </p>
          <div className="space-y-4">
            {pakistanContext.map((pc, i) => (
              <div key={pc.factor} className="metric-card">
                <h3 className="font-semibold text-heading text-sm mb-2">{i + 1}. {pc.factor}</h3>
                <p className="text-sm text-body leading-relaxed">{pc.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. Cost of wrong choice ── */}
      <section className="section-padding" aria-label="What the wrong SEO model choice costs in Pakistan">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-4">
            What Does Making the Wrong Choice Actually Cost — in PKR and Months?
          </h2>
          <p className="text-body mb-6">
            The cost of the wrong model is rarely the money spent — it is the organic CTR opportunity cost of the months where your campaign underperformed because the wrong model was executing it. Here is how that plays out in each direction.
          </p>
          <div className="grid sm:grid-cols-2 gap-5">
            {[
              {
                scenario: "Hiring an agency when expert scale was sufficient",
                colour: "amber",
                costs: [
                  "At PKR 100,000/month agency fee, approximately PKR 20,000–30,000 of senior SEO thinking was applied to your campaign — the rest funded overhead",
                  "Over 6 months: PKR 600,000 spent for PKR 120,000–180,000 of equivalent senior execution",
                  "Topical authority built more slowly because content decisions were distributed across a team rather than integrated by one strategist",
                  "Link equity was acquired without deep context on which pages needed authority most, reducing the impact per link",
                  "Opportunity cost: 3 to 6 additional months of compounding organic traffic that fully-applied senior execution would have generated",
                ],
              },
              {
                scenario: "Keeping an expert when agency scale was needed",
                colour: "blue",
                costs: [
                  "Content volume cap — one expert can produce or direct 8–10 quality pieces per month; demand beyond that is unmet, leaving topical authority gaps for competitors to fill",
                  "City campaigns underserved — if your business needed 4-city SEO simultaneously, 2 to 3 cities likely received minimal attention",
                  "No 24/7 monitoring — a solo expert cannot guarantee same-day emergency response across all clients",
                  "Organic CTR in underserved markets remained uncaptured while competitors built positions",
                  "The longer the wrong model runs, the more ground is ceded that takes 12+ months to recover",
                ],
              },
            ].map(s => (
              <div key={s.scenario} className={`rounded-xl border-2 ${s.colour === 'amber' ? 'border-amber-200 bg-amber-50/20' : 'border-blue-200 bg-blue-50/20'} overflow-hidden`}>
                <div className="px-5 py-3 border-b border-current/10">
                  <p className={`font-semibold text-sm ${s.colour === 'amber' ? 'text-amber-700' : 'text-blue-700'}`}>{s.scenario}</p>
                </div>
                <div className="p-4 space-y-2">
                  {s.costs.map(cost => (
                    <div key={cost} className="flex items-start gap-2">
                      <XCircle className={`h-4 w-4 shrink-0 mt-0.5 ${s.colour === 'amber' ? 'text-amber-600' : 'text-blue-600'}`} />
                      <p className="text-xs text-body leading-relaxed">{cost}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. FAQ ── */}
      <section id="faq" className="section-padding surface-sunken" aria-label="FAQ SEO expert vs agency Pakistan">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-8">Frequently Asked Questions</h2>
          <div className="space-y-3">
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

      {/* ── 7. CTA ── */}
      <section className="section-padding" aria-label="Next steps">
        <div className="section-container max-w-3xl">
          <div className="metric-card border-primary/20 bg-primary/5 mb-6">
            <h2 className="font-bold text-heading text-base mb-2">
              Not Sure Which Model Fits Your Business Stage?
            </h2>
            <p className="text-sm text-body mb-4">
              A free consultation with <Link to="/" className="text-primary hover:underline">Naveed Ganatra</Link> maps your current stage against the three lifecycle stages above — keyword targets, competition level, content volume, and city scope — and gives you an honest recommendation on which model makes sense and whether NG Digital is the right fit at this stage.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="https://wa.me/923232877850" target="_blank" rel="noopener noreferrer" className="btn-primary text-sm">
                Get a Free Consultation <ArrowRight className="h-4 w-4" />
              </a>
              <Link to="/freelance-seo-expert-karachi" className="btn-ghost text-sm">
                Independent Expert Analysis →
              </Link>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { label: "SEO Expert in Karachi", href: "/", sub: "Naveed Ganatra — independent specialist" },
              { label: "SEO Agency Karachi", href: "/seo-agency-karachi", sub: "Full-team agency option" },
              { label: "Freelance Expert Model", href: "/freelance-seo-expert-karachi", sub: "Principal-agent problem explained" },
              { label: "What SEO Costs", href: "/seo-expert-cost-karachi", sub: "Budget tiers and ROI framework" },
              { label: "How to Hire an SEO Expert", href: "/how-to-hire-seo-expert-karachi", sub: "Full due diligence framework" },
              { label: "Evaluate Proposals", href: "/blog/how-to-evaluate-seo-proposals", sub: "12 questions before signing" },
            ].map(l => (
              <Link key={l.label} to={l.href} className="metric-card text-center group">
                <p className="font-semibold text-heading text-xs group-hover:text-primary transition-colors mb-1">{l.label}</p>
                <p className="text-xs text-subtle">{l.sub}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      </BlogWrapper>

      <CtaBanner heading="Expert or Agency? Start With an Honest Conversation About Your Stage and Budget." />
    </main>
  </Layout>
);

export default BlogSeoExpertVsAgency;
