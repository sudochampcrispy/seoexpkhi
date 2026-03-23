import { Link } from "react-router-dom";
import {
  ArrowRight, CheckCircle2, XCircle, AlertTriangle,
  Search, FileText, Phone, ClipboardList, Clock,
  Info, Star, Users, BarChart3, Shield,
} from "lucide-react";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import JsonLd, { buildBreadcrumb, buildWebPage } from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";

/* ─── Schema ─── */
const breadcrumb = buildBreadcrumb([
  { name: "Home", url: "https://seoexpertinkarachi.com/" },
  { name: "SEO Expert in Karachi", url: "https://seoexpertinkarachi.com/" },
  { name: "How to Hire an SEO Expert in Karachi", url: "https://seoexpertinkarachi.com/how-to-hire-seo-expert-karachi" },
]);

const webPage = buildWebPage({
  name: "How to Hire an SEO Expert in Karachi — Due Diligence Guide",
  description: "The practitioner's guide to hiring an SEO expert in Karachi — 10 verbatim interview questions, a proposal scoring framework, contract clause checklist, reference-check script, and what to expect in the first 90 days.",
  url: "https://seoexpertinkarachi.com/how-to-hire-seo-expert-karachi",
});

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Hire an SEO Expert in Karachi",
  description: "Step-by-step due diligence guide for hiring an SEO expert in Karachi — from verifying results to reviewing contracts and what to expect in the first 90 days.",
  author: { "@type": "Person", name: "Naveed Ganatra", url: "https://seoexpertinkarachi.com/" },
  publisher: { "@type": "Organization", name: "NG Digital", url: "https://seoexpertinkarachi.com/" },
  step: [
    { "@type": "HowToStep", name: "Verify claimed results", text: "Request Google Search Console screenshots and Ahrefs ranking history for named campaigns." },
    { "@type": "HowToStep", name: "Run the evaluation call", text: "Ask the 10 due diligence questions and score answers using the framework." },
    { "@type": "HowToStep", name: "Evaluate the proposal", text: "Score each proposal against the 8-point deliverables checklist." },
    { "@type": "HowToStep", name: "Review the contract", text: "Check for ownership clauses, lock-in terms, and data access provisions." },
    { "@type": "HowToStep", name: "Check references", text: "Contact previous clients using the provided reference-check script." },
    { "@type": "HowToStep", name: "Confirm 30/60/90-day plan", text: "Require a written first-90-day plan before signing." },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What questions should I ask an SEO expert before hiring them in Karachi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The 10 most revealing questions to ask an SEO expert in Karachi before hiring: (1) Can you show me a Google Search Console screenshot for a current client, with the domain visible and dates showing at least 6 months of data? (2) What was the traffic situation when you started and what is it now — and can you attribute specific ranking gains to specific work you did? (3) What SEO tools do you use and who pays for them? (4) How do you classify keywords by search intent before creating content? (5) What is your link building approach — which specific publications will you target for this campaign? (6) How will you handle a Google algorithm update that drops my rankings? (7) Who specifically will be doing the work — you or a team, and if a team, what are their qualifications? (8) What does your monthly deliverable list include — written, not verbal? (9) What does your contract say about who owns the content and backlinks if I end the engagement? (10) Can you give me two previous client contacts I can call directly? Any expert unwilling to answer these in specific, verifiable terms should not be hired.",
      },
    },
    {
      "@type": "Question",
      name: "How do I verify if an SEO expert's results are genuine and not fabricated?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "To verify an SEO expert's results in Pakistan: First, ask for Google Search Console screenshots — not Ahrefs or any third-party tool, because only GSC shows the actual data Google sees. The screenshot must show the domain name, a date range of at least 6 months, and the total clicks and impressions graph. Second, ask them to share the specific keywords that moved and when — position history with dates. Third, look for AI-generated case study signals: vague percentage claims without specific before/after numbers, testimonials with no verifiable business names, and results that sound too uniform across very different industries. Legitimate results vary significantly by industry and competition level. Finally, call the reference clients directly — do not rely on written testimonials that can be fabricated.",
      },
    },
    {
      "@type": "Question",
      name: "What should an SEO contract include and what clauses are red flags?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A legitimate SEO contract must include: written monthly deliverables (specific tasks, not vague descriptions), access provisions (you keep Google Analytics and Search Console access throughout), content and link ownership (all content created and links acquired belong to your business, not the SEO provider), termination terms (30-day notice maximum, not 6-12 month lock-ins), and reporting specifications (what the monthly report will contain). Red flag contract clauses include: IP ownership provisions that give the SEO expert rights to your content, non-compete clauses that prevent you from hiring another provider, 'guaranteed results' language (creates perverse incentives for manipulation), minimum 6-month lock-in with no performance exit clause, and vague deliverable descriptions like 'SEO optimisation' without itemising what work will actually be done.",
      },
    },
    {
      "@type": "Question",
      name: "What should I expect in the first 30, 60, and 90 days with a new SEO expert?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "First 30 days: A legitimate SEO expert delivers a full technical audit (100+ checkpoints), keyword research and intent mapping for your target terms, a prioritised fix list with expected impact for each item, and begins implementing the highest-priority technical fixes. You should NOT expect ranking changes this early — technical fixes need weeks to be crawled and indexed. If an SEO expert promises you top-10 rankings in the first month, they are either lying or planning manipulative tactics. Days 31-60: Content strategy plan delivered and first optimised pages published or updated. Google Business Profile fully optimised if local SEO is in scope. First monthly report with baseline keyword positions, organic CTR data, and technical health status. Some local search improvements may begin appearing. Days 61-90: Content production ongoing, first link acquisition results visible, keyword position tracking showing early movements on long-tail terms. A clear picture of trajectory should be emerging — not full results, but directional progress that matches the projections from the original audit.",
      },
    },
    {
      "@type": "Question",
      name: "When should I fire my SEO expert and what do I do with the work already done?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You should consider ending an SEO engagement if: after 4 months there are zero keyword position improvements on any target term (not traffic — positions, which move before traffic does); monthly reports contain only vanity metrics like impressions and clicks without position tracking; the expert cannot explain what work was done in the previous month; you discover links being built from private blog networks or link farms; or Google Search Console shows a manual action notification that the expert did not immediately disclose and address. When ending an engagement: ensure you have admin access to all your Google properties (Analytics, Search Console, Google Business Profile) before the engagement ends — some providers remove access as leverage. All content published on your domain is yours regardless of who wrote it. Backlinks acquired pointing to your domain continue working after the engagement ends. Request a handover document listing all work completed, keywords tracked, and any ongoing tasks.",
      },
    },
  ],
};

/* ─── The 10 questions ─── */
const tenQuestions = [
  {
    number: "Q1",
    question: "Can you show me a Google Search Console screenshot for a current client — with the domain visible and at least 6 months of data?",
    whyItMatters: "GSC is the only data source that shows what Google actually sees. Third-party tools like Ahrefs estimate traffic; GSC shows the real numbers. If they refuse to show GSC data from any client, they have no verifiable results.",
    goodAnswer: "Shows a real GSC screenshot, explains the campaign context, discusses what drove the growth. May blur client name but shows domain structure.",
    redFlagAnswer: "Shows only Ahrefs rank tracker data, offers testimonials instead of data, says 'clients are confidential' with no data whatsoever, or shows screenshots that look AI-generated or inconsistently formatted.",
    followUp: "Which specific keywords moved the most and in which months? What work did you do that caused that movement?",
  },
  {
    number: "Q2",
    question: "Walk me through your keyword research process — how do you decide which keywords to target first?",
    whyItMatters: "This question distinguishes experts who understand search intent from those who chase search volume. A genuine expert separates informational, navigational, commercial, and transactional intent and explains why they matter. Someone reciting 'high volume, low difficulty' is using a 2015 framework.",
    goodAnswer: "Explains search intent classification, discusses topical authority and keyword clusters, mentions mapping keywords to the right page type, talks about cannibalization risk.",
    redFlagAnswer: "Talks only about search volume and keyword difficulty. Mentions 'long-tail keywords' as a strategy without explaining the content architecture around them.",
    followUp: "If two keywords are both transactional and in the same topic, how do you decide which page targets which one without creating cannibalization?",
  },
  {
    number: "Q3",
    question: "What SEO tools do you use and who pays for those subscriptions?",
    whyItMatters: "Ahrefs costs $99–199/month. SEMrush is similar. At PKR 5,000–15,000/month SEO fees, these tool costs exceed the entire budget — meaning the provider either does not use them or uses shared/cracked versions. Tools determine the quality of competitive intelligence and technical auditing.",
    goodAnswer: "Names specific tools, explains what each is used for, confirms they hold subscriptions personally or the cost is covered in the fee.",
    redFlagAnswer: "Vague answers about 'industry-standard tools,' mentions only free tools (Google Search Console alone is not sufficient), or asks 'do you have Ahrefs access?' — indicating they expect you to pay.",
    followUp: "Can you show me a live Ahrefs or SEMrush session for a current client site so I can see how you use it?",
  },
  {
    number: "Q4",
    question: "What is your link building approach for my industry — which specific publications or sites would you target?",
    whyItMatters: "Vague link building answers ('we do white-hat link building') hide low-quality practices. A genuine expert names specific target publications relevant to your industry, explains the outreach process, and gives realistic volume estimates per month.",
    goodAnswer: "Names specific Pakistani publications (Dawn.com, ProPakistani, TechJuice, or industry-specific sites), explains whether they use guest posts, digital PR, or editorial links, gives realistic monthly volume.",
    redFlagAnswer: "'We build 100 links per month.' Anyone promising very high link volumes is building automated, low-quality links from directories or PBNs. One high-quality link from a DR 60 publication outperforms 100 directory links.",
    followUp: "What is the domain rating of the last 5 links you acquired for a client? Can you show me examples?",
  },
  {
    number: "Q5",
    question: "If my rankings drop after a Google algorithm update, what is your process?",
    whyItMatters: "This tests whether the expert builds defensible SEO or chases metrics. Algorithm-proof strategy means E-E-A-T compliance, quality content, and clean links — not reaction strategies. A poor answer reveals they are either building manipulative tactics that updates penalise, or they have no systematic response process.",
    goodAnswer: "Explains they monitor Google announcements, run a content quality audit against the update's stated criteria, check for any link profile anomalies, and communicate findings within 48 hours. Notes that their methodology minimises update risk because it follows Google's stated guidelines.",
    redFlagAnswer: "'We'll fix it' — with no process. Or worse, no acknowledgement that this could happen.",
    followUp: "Has any of your clients experienced a significant ranking drop after an algorithm update in the last 2 years? What happened and what did you do?",
  },
  {
    number: "Q6",
    question: "Who specifically will be doing the work on my campaign — you personally, or people you manage?",
    whyItMatters: "Many agencies quote with the founder's expertise and deliver through junior staff or outsourced writers with no SEO knowledge. The quality of your campaign is determined by the person executing it, not the person selling it.",
    goodAnswer: "Clear, honest answer about team structure. If there is a team, explains their qualifications and the expert's oversight role. If it is a one-person operation, confirms direct execution.",
    redFlagAnswer: "Vague non-answers about 'our team,' reluctance to name who will work on the account, or sudden revelation that they outsource all content writing to unnamed providers.",
    followUp: "Can I speak directly with the person who will manage my campaign before we sign, not just during the sales process?",
  },
  {
    number: "Q7",
    question: "What specifically will be in my monthly deliverable list — in writing, not verbal?",
    whyItMatters: "Vague promises create unaccountable engagements. A legitimate expert can produce a written list of specific monthly deliverables before the contract is signed. If they cannot, the engagement will be defined by whatever the expert decides to do each month.",
    goodAnswer: "Produces or describes a specific written deliverable list: audit deliverables in month 1, content pieces per month with word counts, link acquisition targets with minimum DR, technical fix schedule, and report contents.",
    redFlagAnswer: "Verbal descriptions only, 'it depends on what we find,' or generic promises like 'full SEO optimisation.' Ask for it in writing — a genuine expert has this ready.",
    followUp: "Can you send me a sample monthly report from a current client so I can see what the reporting actually looks like?",
  },
  {
    number: "Q8",
    question: "What does your contract say about who owns the content and backlinks if I end the engagement?",
    whyItMatters: "Some SEO providers claim ownership of content published on your domain or host links through accounts they control — meaning when you leave, the links disappear and the content may be removed. This is a significant financial risk.",
    goodAnswer: "All content published on your domain is yours. All backlinks acquired pointing to your domain remain yours — they cannot be removed by the SEO expert. The expert may retain ownership of their process documents and templates.",
    redFlagAnswer: "Vague answers, references to 'our content system,' or any suggestion that links 'belong' to the provider's network.",
    followUp: "Does your contract specify in writing that all content and backlinks become the property of my business at the point of publication?",
  },
  {
    number: "Q9",
    question: "What are your contract terms — minimum length, notice period, and exit conditions?",
    whyItMatters: "Long minimum contract terms with no performance exit clause protect the provider, not you. A confident expert offers short notice periods because they expect results to justify renewal — not contractual obligation.",
    goodAnswer: "30-day notice period, month-to-month after initial period, or a performance clause that allows exit if agreed milestones are not met.",
    redFlagAnswer: "6–12 month minimum contracts with no exit clause, penalty fees for early termination, or claims that 'SEO takes time so we need 12 months minimum to show results.' SEO does take time — that is not a reason to lock you into a contract.",
    followUp: "Is there a performance clause — if my keyword positions do not improve by a minimum agreed amount by month 4, can I exit without penalty?",
  },
  {
    number: "Q10",
    question: "Can you give me two previous client contacts I can call directly — not testimonials, but actual people I can reach by phone or WhatsApp?",
    whyItMatters: "Written testimonials can be fabricated. Video testimonials can be staged. A direct phone or WhatsApp conversation with a past client who can answer your specific questions is the strongest due diligence signal available.",
    goodAnswer: "Provides two contacts immediately or says 'let me ask a couple of clients if they're happy to take a call and get back to you within 24 hours.'",
    redFlagAnswer: "Refusal, excuses about confidentiality, offers written references only, or provides contacts who turn out to be unavailable or give suspiciously scripted answers.",
    followUp: "When you contact the references: ask what results they actually saw (not what they were promised), how quickly the expert responded to issues, and whether they would hire them again without hesitation.",
  },
];

/* ─── Proposal scoring framework ─── */
const proposalScoring = [
  { criterion: "Written monthly deliverable list with specific tasks", maxScore: 20, signal: "Absent = 0. Present but vague = 10. Specific with volumes and timelines = 20." },
  { criterion: "Realistic timeline projections with industry context", maxScore: 15, signal: "No timeline = 0. 'SEO takes time' with no specifics = 5. Month-by-month projections tied to specific milestones = 15." },
  { criterion: "Link building — named target publications with DR estimates", maxScore: 15, signal: "No link plan = 0. Vague 'white-hat links' = 5. Specific publications named with DR range = 15." },
  { criterion: "Content strategy — topics, volumes, and intent mapping", maxScore: 15, signal: "No content plan = 0. 'We'll write blogs' = 5. Topical cluster map with intent-mapped page types = 15." },
  { criterion: "Technical audit findings referenced in proposal", maxScore: 15, signal: "Generic proposal not tailored to your site = 0. References your site specifically with findings = 15." },
  { criterion: "Reporting — sample report or described contents", maxScore: 10, signal: "No mention of reporting = 0. 'Monthly report' = 5. Sample report provided or contents fully described = 10." },
  { criterion: "Ownership clauses — clear content and link ownership to client", maxScore: 5, signal: "Not addressed = 0. Unclear = 2. Explicitly confirmed in writing = 5." },
  { criterion: "References — verifiable client contacts offered", maxScore: 5, signal: "Testimonials only = 0. Named clients mentioned = 2. Live reference contacts provided = 5." },
];

/* ─── Contract clauses ─── */
const contractClauses = [
  {
    clause: "Content ownership",
    mustSay: "All content created and published on Client's domain is the exclusive property of Client upon publication.",
    redFlag: "Any language suggesting the SEO provider retains rights to content, or that content is 'licensed' to you rather than owned.",
  },
  {
    clause: "Data access",
    mustSay: "Client retains full administrative access to Google Analytics, Google Search Console, and Google Business Profile throughout and after the engagement.",
    redFlag: "Providers who create accounts on your behalf under their own Google accounts — you can be locked out if the relationship ends badly.",
  },
  {
    clause: "Link ownership",
    mustSay: "All backlinks acquired pointing to Client's domain remain in place and are the property of Client. Provider has no ability to remove links after acquisition.",
    redFlag: "Vague language, or links built through a 'network' the provider controls — they can remove these links when you leave.",
  },
  {
    clause: "Termination terms",
    mustSay: "Either party may terminate with 30 days written notice after the initial period. No penalty fees for early termination.",
    redFlag: "Minimum 6–12 month contracts, penalty fees for early exit, automatic renewal clauses without explicit opt-out notification.",
  },
  {
    clause: "Deliverable specification",
    mustSay: "Monthly deliverables are itemised in Schedule A [attached], which forms part of this agreement.",
    redFlag: "Deliverables described only as 'SEO services,' 'optimisation work,' or similarly vague terms with no attachment.",
  },
  {
    clause: "Result representations",
    mustSay: "[Nothing — legitimate contracts make NO guarantees about rankings]",
    redFlag: "Any guarantee of specific ranking positions or traffic numbers. This signals either dishonesty or planned use of manipulative tactics.",
  },
];

/* ─── 30/60/90-day expectation map ─── */
const ninetyDayMap = [
  {
    period: "Days 1–30",
    phase: "Audit & Foundation",
    colour: "blue",
    shouldSee: [
      "Full technical audit delivered — 100+ checkpoints with prioritised fix list",
      "Keyword research complete — intent-mapped, clustered, assigned to pages",
      "Google Business Profile audited and optimised (if local SEO in scope)",
      "Baseline keyword position report — where every target keyword ranks today",
      "Highest-priority technical fixes implemented (title tags, meta, page speed quick wins)",
    ],
    shouldNotSee: [
      "Ranking improvements — too early, Google hasn't re-crawled yet",
      "Traffic changes — follows rankings, which follow crawling",
      "Completed content strategy — research and planning happen here, execution follows",
    ],
    watchFor: "If no audit is delivered in month 1, ask specifically when it is coming. An expert who skips the audit phase is executing without evidence.",
  },
  {
    period: "Days 31–60",
    phase: "Execution Begins",
    colour: "amber",
    shouldSee: [
      "First optimised content pieces published (on-page rewrites or new articles)",
      "Technical fixes from the audit being implemented and verified",
      "First link acquisition reported — even 1–2 quality links is progress",
      "First monthly report with position tracking showing movement (positive or negative with explanation)",
      "Long-tail keyword positions beginning to move — expect +3 to +15 position improvements",
    ],
    shouldNotSee: [
      "Top-5 rankings for competitive keywords — unrealistic at this stage",
      "Significant traffic growth — rankings must stabilise first",
      "Zero position movement on anything — if no keyword has moved after 60 days, investigate",
    ],
    watchFor: "Ask for position tracking in a shareable Google Sheet or report. You should be able to see every target keyword's position week by week.",
  },
  {
    period: "Days 61–90",
    phase: "Momentum Building",
    colour: "green",
    shouldSee: [
      "Clear directional trend — majority of target keywords moving upward",
      "Organic CTR improvements visible in Google Search Console",
      "2–4 keywords entering top 10 for at least the long-tail or local variants",
      "Link equity beginning to register — Ahrefs DR may tick up slightly",
      "Content cluster taking shape — second and third pieces published, internal linking in place",
    ],
    shouldNotSee: [
      "All target keywords still on pages 3–5 with no movement — investigate immediately",
      "Manual action notification in GSC — this requires immediate escalation",
      "Declining organic impressions with no explanation — may indicate technical issues",
    ],
    watchFor: "By day 90 you should have enough data to assess trajectory. Full results take 6–12 months, but a legitimate campaign shows clear directional progress within the first 90 days.",
  },
];

/* ─── Reference check script ─── */
const referenceQuestions = [
  { q: "What did your organic traffic look like before and after working with them?", why: "Gets a real number rather than a vague 'they did great.' Compare their answer to what the expert claimed in their portfolio." },
  { q: "How responsive were they when you had a question or concern?", why: "Communication quality predicts whether issues will be handled or hidden. Poor communicators hide bad news." },
  { q: "Was there ever a time when rankings dropped or something went wrong? What happened?", why: "Every SEO campaign has setbacks. How the expert handled problems reveals more than how they handled success." },
  { q: "Did the work delivered match what was in the proposal?", why: "Tests whether promises were kept. A mismatch here is a pattern you will experience too." },
  { q: "Would you hire them again without hesitation?", why: "The 'without hesitation' qualifier is important. A pause before saying yes is itself an answer." },
];

const Stars = ({ n = 5 }: { n?: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: n }).map((_, i) => (
      <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
    ))}
  </div>
);

const periodColour: Record<string, string> = {
  blue: "border-blue-200 bg-blue-50/30",
  amber: "border-amber-200 bg-amber-50/30",
  green: "border-green-200 bg-green-50/30",
};
const periodBadge: Record<string, string> = {
  blue: "bg-blue-50 text-blue-700",
  amber: "bg-amber-50 text-amber-700",
  green: "bg-green-50 text-green-700",
};

/* ─── PAGE ─── */
const HowToHireSeoExpertKarachi = () => (
  <Layout>
    <SeoHead
      title="How to Hire an SEO Expert in Karachi — The Due Diligence Guide"
      description="The practitioner's hiring guide for Karachi businesses — 10 verbatim interview questions with follow-ups, a proposal scoring framework, contract clause checklist, reference-check script, and 30/60/90-day expectations."
      canonical="https://seoexpertinkarachi.com/how-to-hire-seo-expert-karachi"
    />
    <JsonLd data={breadcrumb} />
    <JsonLd data={webPage} />
    <JsonLd data={articleSchema} />
    <JsonLd data={faqSchema} />

    <main>

      {/* ══ 1. HERO ══ */}
      <section className="hero-surface section-padding" aria-label="How to hire an SEO expert Karachi">
        <div className="section-container">
          <div className="max-w-3xl">
            <p className="section-eyebrow mb-4">NG Digital · Karachi Hiring Guide 2026</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 leading-[1.1]">
              How to Hire an SEO Expert in Karachi
              <span className="block mt-2 text-primary text-3xl sm:text-4xl">The Due Diligence Guide — For When You Have Proposals in Hand</span>
            </h1>
            <p className="text-lg text-body mb-5">
              There is no shortage of guides telling you what to look for in an SEO expert at an awareness level. This is not that guide. This page is written for the moment after awareness — when you have shortlisted 2–3 candidates, have proposals in hand, and need a practitioner-grade framework to decide between them, verify what they are claiming, negotiate a contract that protects you, and know exactly what to expect in the first 90 days.
            </p>
            <p className="text-base text-body mb-5">
              It contains tools you can use directly: 10 verbatim interview questions with follow-up probes and what a good vs red-flag answer sounds like, a scored proposal evaluation framework, a contract clause checklist, a reference-check script, and a 30/60/90-day expectation map covering milestones like Core Web Vitals remediation, first link acquisition, and early keyword position movements.
            </p>
            <p className="text-base text-body mb-8">
              This is written by <Link to="/" className="text-primary hover:underline">Naveed Ganatra</Link>, an <Link to="/" className="text-primary hover:underline">SEO expert in Karachi</Link> with over 10 years of experience. For context on what legitimate SEO costs before you evaluate proposals, see the <Link to="/seo-expert-cost-karachi" className="text-primary hover:underline">SEO expert cost guide</Link>. For a broader overview of what to look for in an SEO agency, the <Link to="/blog/how-to-hire-best-seo-agency-karachi" className="text-primary hover:underline">blog post on hiring an SEO agency</Link> covers awareness-level criteria.
            </p>
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-5 mb-6">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-heading text-sm mb-1">What this guide covers that no other page on this site covers</p>
                  <div className="grid sm:grid-cols-2 gap-1 mt-2">
                    {[
                      "10 verbatim questions with follow-ups",
                      "Good vs red-flag answer guide",
                      "8-point proposal scoring framework",
                      "Contract clause checklist",
                      "Reference-check script",
                      "30/60/90-day expectation map",
                      "When to fire your SEO expert",
                      "How to spot fabricated results",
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
              <a href="https://wa.me/923232877850" target="_blank" rel="noopener noreferrer" className="btn-primary">
                Skip to Consultation with NG Digital <ArrowRight className="h-4 w-4" />
              </a>
              <Link to="/seo-expert-cost-karachi" className="btn-ghost">What SEO Actually Costs →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 2. HOW TO VERIFY RESULTS ══ */}
      <section className="section-padding surface-sunken" aria-label="How to verify SEO expert results">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">Step 1 — Verify Before You Ask Anything Else</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 heading-underline">
              How to Verify Whether an SEO Expert's Results Are Real — Not Fabricated
            </h2>
            <p className="text-body mb-8">
              The SEO industry in Pakistan has a significant fabrication problem. Case studies built on stock photos, testimonials written by the provider, Ahrefs screenshots showing traffic estimates (not actual traffic), and percentage claims with no before/after reference point are all common. Here is how to separate real from manufactured credibility before you spend a rupee.
            </p>
            <div className="space-y-5">
              {[
                {
                  step: "01",
                  title: "Ask for Google Search Console, not Ahrefs",
                  body: "Ahrefs, SEMrush, and similar tools estimate traffic based on keyword rankings — they are not actual traffic data. Google Search Console shows the real traffic Google sends to a site. Ask for a GSC screenshot showing: the domain name clearly visible, the total clicks graph over at least 6 months, and the date range. Without these three elements, the screenshot is unverifiable. If an expert only shows Ahrefs traffic estimates, ask why they cannot show GSC — the most common reason is that GSC tells a less flattering story.",
                  icon: Search,
                },
                {
                  step: "02",
                  title: "Look for specificity in the before/after data",
                  body: "Legitimate results are specific and variable. 'Organic traffic increased 280% in 7 months for a dental clinic in Karachi, from 120 clicks/month to 456 clicks/month' is a verifiable claim. 'We grew traffic by 300%' with no before/after absolute numbers is a vague claim that cannot be checked. Real results also vary significantly across industries and campaigns — if every case study shows very similar percentage gains across very different industries, the data is likely assembled rather than real.",
                  icon: BarChart3,
                },
                {
                  step: "03",
                  title: "Identify AI-generated case study signals",
                  body: "AI-generated case studies have characteristic patterns: generic business descriptions without named clients or domains, percentage growth claims that sound like they were calculated to impress rather than report, testimonials with oddly formal language from business owners who would normally write more casually, and results that credit SEO alone for growth without acknowledging market conditions or other factors. Real case studies acknowledge complexity — 'rankings improved but we also launched a new product which contributed to the revenue growth' is more credible than uniform attribution to SEO alone.",
                  icon: FileText,
                },
                {
                  step: "04",
                  title: "Require a named reference client for your industry",
                  body: "Written and video testimonials can be fabricated. A phone or WhatsApp call with a verifiable previous client who is genuinely satisfied cannot easily be faked. Ask for a reference contact in your industry or a similar one — not the expert's best-performing client of all time, but a recent one whose results were typical. The willingness to provide verifiable references is itself a strong credibility signal.",
                  icon: Phone,
                },
              ].map(item => (
                <div key={item.step} className="metric-card flex items-start gap-4">
                  <div className="flex flex-col items-center gap-2 shrink-0">
                    <span className="text-xs font-mono font-bold text-primary">{item.step}</span>
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-heading mb-2 text-sm">{item.title}</h3>
                    <p className="text-sm text-body leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 3. THE 10 QUESTIONS ══ */}
      <section className="section-padding" aria-label="10 questions to ask an SEO expert">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Step 2 — The Evaluation Call</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              10 Questions to Ask Any SEO Expert Before Hiring Them in Karachi
            </h2>
            <p className="text-body">
              These are not softballs. Each question is designed to reveal a specific dimension of competence or integrity. Each includes what a genuinely good answer sounds like, what a red-flag answer sounds like, and a follow-up that digs deeper. Use them in this order.
            </p>
          </div>
          <div className="space-y-5 max-w-4xl mx-auto">
            {tenQuestions.map(q => (
              <div key={q.number} className="rounded-xl border bg-card overflow-hidden">
                {/* Question header */}
                <div className="px-5 py-4 border-b flex items-start gap-3">
                  <span className="text-xs font-mono font-bold text-primary bg-primary/10 rounded px-2 py-1 shrink-0 mt-0.5">{q.number}</span>
                  <p className="font-semibold text-heading text-sm leading-relaxed">"{q.question}"</p>
                </div>
                <div className="p-5 grid sm:grid-cols-2 gap-5">
                  {/* Why it matters + follow-up */}
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-2">Why this question matters</p>
                      <p className="text-sm text-body leading-relaxed">{q.whyItMatters}</p>
                    </div>
                    <div className="rounded-lg bg-primary/5 border border-primary/15 p-3">
                      <p className="text-xs font-bold text-primary mb-1">Follow-up probe</p>
                      <p className="text-sm text-body italic">"{q.followUp}"</p>
                    </div>
                  </div>
                  {/* Good vs red flag */}
                  <div className="space-y-3">
                    <div className="rounded-lg bg-green-50/50 border border-green-200 p-3">
                      <p className="text-xs font-bold text-green-700 mb-1 flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Good answer sounds like
                      </p>
                      <p className="text-xs text-body leading-relaxed">{q.goodAnswer}</p>
                    </div>
                    <div className="rounded-lg bg-red-50/50 border border-red-200 p-3">
                      <p className="text-xs font-bold text-red-700 mb-1 flex items-center gap-1">
                        <XCircle className="h-3.5 w-3.5" /> Red-flag answer sounds like
                      </p>
                      <p className="text-xs text-body leading-relaxed">{q.redFlagAnswer}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 4. PROPOSAL SCORING FRAMEWORK ══ */}
      <section className="section-padding surface-sunken" aria-label="SEO proposal scoring framework">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">Step 3 — Evaluate the Proposal</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 heading-underline">
              How to Score an SEO Proposal — 8-Point Framework with Maximum Scores
            </h2>
            <p className="text-body mb-8">
              Use this framework to score every proposal you receive out of 100. A score below 60 means the proposal is not fit to sign. A score above 80 means the provider has demonstrated substantive professional capability. This framework eliminates subjective 'gut feel' comparisons and creates an objective basis for choosing between candidates.
            </p>
            <div className="rounded-xl border overflow-hidden mb-6">
              <div className="px-5 py-3 bg-muted/60 border-b">
                <p className="text-xs font-bold uppercase tracking-wide text-subtle">Proposal Scoring Framework — /100 Total</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b surface-sunken">
                      <th className="text-left px-4 py-3 text-xs font-semibold text-heading">Criterion</th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-heading w-24">Max Score</th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-heading">How to Score It</th>
                    </tr>
                  </thead>
                  <tbody>
                    {proposalScoring.map((row, i) => (
                      <tr key={row.criterion} className={i % 2 === 0 ? "" : "surface-sunken"}>
                        <td className="px-4 py-3 text-xs font-medium text-heading border-b">{row.criterion}</td>
                        <td className="px-4 py-3 border-b">
                          <span className="text-sm font-bold text-primary">{row.maxScore}</span>
                        </td>
                        <td className="px-4 py-3 text-xs text-body border-b leading-relaxed">{row.signal}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="surface-sunken">
                      <td className="px-4 py-3 text-xs font-bold text-heading">TOTAL</td>
                      <td className="px-4 py-3 text-sm font-bold text-primary">100</td>
                      <td className="px-4 py-3 text-xs text-body">Below 60 = do not sign. 60–79 = negotiate improvements. 80+ = professional capability demonstrated.</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { range: "Below 60", label: "Do not sign", body: "The proposal lacks enough specificity to hold the provider accountable. Ask for a revised proposal addressing the missing elements — or move to the next candidate.", colour: "red" },
                { range: "60 – 79", label: "Negotiate first", body: "Some components are solid but gaps exist. Return the proposal with a written request for the missing elements before committing. A provider who refuses to improve their proposal signals how they will handle campaign issues.", colour: "amber" },
                { range: "80 – 100", label: "Professional standard", body: "The proposal demonstrates specific, accountable planning. Proceed to contract review. High scores here do not guarantee results, but they do indicate the provider has the discipline to plan and deliver.", colour: "green" },
              ].map(v => (
                <div key={v.range} className={`rounded-xl p-4 border-2 ${v.colour === "red" ? "border-red-200 bg-red-50/30" : v.colour === "amber" ? "border-amber-200 bg-amber-50/30" : "border-green-200 bg-green-50/30"}`}>
                  <p className="text-2xl font-bold text-heading mb-1">{v.range}</p>
                  <p className={`text-xs font-semibold mb-2 ${v.colour === "red" ? "text-red-700" : v.colour === "amber" ? "text-amber-700" : "text-green-700"}`}>{v.label}</p>
                  <p className="text-xs text-body leading-relaxed">{v.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 5. CONTRACT CLAUSES ══ */}
      <section className="section-padding" aria-label="SEO contract clause checklist">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">Step 4 — Review the Contract</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 heading-underline">
              SEO Contract Clauses — What Must Be There and What Is a Red Flag
            </h2>
            <p className="text-body mb-8">
              Most SEO contracts in Pakistan are written to protect the provider, not the client. These six clauses determine whether you are protected if the relationship goes wrong. Read for these specifically — do not rely on a general read-through of the document.
            </p>
            <div className="space-y-4">
              {contractClauses.map(cc => (
                <div key={cc.clause} className="rounded-xl border bg-card overflow-hidden">
                  <div className="px-5 py-3 border-b flex items-center gap-2">
                    <Shield className="h-4 w-4 text-primary shrink-0" />
                    <h3 className="font-semibold text-heading text-sm">{cc.clause}</h3>
                  </div>
                  <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border">
                    <div className="p-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-green-700 mb-2">Contract must say (or equivalent)</p>
                      <p className="text-xs text-body font-mono leading-relaxed bg-muted rounded p-2">{cc.mustSay}</p>
                    </div>
                    <div className="p-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-red-700 mb-2">Red flag language to watch for</p>
                      <p className="text-xs text-body leading-relaxed">{cc.redFlag}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 6. REFERENCE CHECK ══ */}
      <section className="section-padding surface-sunken" aria-label="Reference check script for SEO expert">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">Step 5 — Check References</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 heading-underline">
              Reference Check Script — What to Ask Previous Clients
            </h2>
            <p className="text-body mb-6">
              Call or WhatsApp previous clients directly. Do not email — written responses are too easy to craft carefully. A 5-minute phone call tells you more than a written testimonial ever can. Use these five questions in this order — each is designed to reveal a specific thing about the expert's actual performance.
            </p>
            <div className="space-y-4">
              {referenceQuestions.map((rq, i) => (
                <div key={rq.q} className="metric-card flex items-start gap-4">
                  <span className="text-xs font-mono font-bold text-primary bg-primary/10 rounded px-2 py-1 shrink-0">0{i + 1}</span>
                  <div>
                    <p className="font-semibold text-heading text-sm mb-2">"{rq.q}"</p>
                    <p className="text-xs text-subtle leading-relaxed">{rq.why}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-xl border border-primary/20 bg-primary/5 p-4">
              <p className="text-sm text-body">
                <strong className="text-heading">If the reference hesitates before answering question 5:</strong> That hesitation is the answer. A genuinely satisfied client says yes immediately. A client who had problems but doesn't want to be negative will pause.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 7. 30/60/90 DAY MAP ══ */}
      <section className="section-padding" aria-label="What to expect first 90 days SEO">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Step 6 — Set Expectations</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What You Should and Should Not See in the First 90 Days
            </h2>
            <p className="text-body">
              Knowing what legitimate SEO looks like at each stage prevents two opposite mistakes: firing an expert who is performing correctly because you expected faster results, and retaining an expert who is underperforming because you didn't know what to expect. This map covers both.
            </p>
          </div>
          <div className="space-y-5 max-w-4xl mx-auto">
            {ninetyDayMap.map(period => (
              <div key={period.period} className={`rounded-xl border-2 ${periodColour[period.colour]} overflow-hidden`}>
                <div className="px-5 py-4 border-b border-current/10 flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${periodBadge[period.colour]}`}>{period.period}</span>
                    <span className="ml-2 font-semibold text-heading text-sm">{period.phase}</span>
                  </div>
                </div>
                <div className="p-5 grid sm:grid-cols-2 gap-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-green-700 mb-3">You should see</p>
                    <ul className="space-y-2">
                      {period.shouldSee.map(item => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                          <span className="text-xs text-body">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-red-700 mb-3">You should not see</p>
                      <ul className="space-y-2">
                        {period.shouldNotSee.map(item => (
                          <li key={item} className="flex items-start gap-2">
                            <XCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                            <span className="text-xs text-body">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-lg border border-amber-200 bg-amber-50/40 p-3">
                      <p className="text-xs font-bold text-amber-700 mb-1 flex items-center gap-1">
                        <AlertTriangle className="h-3.5 w-3.5" /> Watch for
                      </p>
                      <p className="text-xs text-body leading-relaxed">{period.watchFor}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 8. WHEN TO FIRE ══ */}
      <section className="section-padding surface-sunken" aria-label="When to end SEO engagement">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">The Hard Conversation</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 heading-underline">
              When to End an SEO Engagement — and How to Protect Your Work
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-red-700 mb-4">Grounds to end the engagement</p>
                <ul className="space-y-3">
                  {[
                    "Zero keyword position improvements on any target term after 4 months — not traffic, positions",
                    "Monthly reports showing only impressions and clicks without specific position tracking",
                    "Inability to explain what work was specifically done in the previous month",
                    "Discovery of links built from private blog networks or automated link tools",
                    "Google Search Console manual action notification not immediately disclosed and addressed",
                    "Declining organic impressions with no cause identified after investigation",
                  ].map(item => (
                    <li key={item} className="flex items-start gap-2">
                      <XCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                      <span className="text-sm text-body">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-green-700 mb-4">How to protect your work when ending</p>
                <ul className="space-y-3">
                  {[
                    "Confirm you have admin access to Google Analytics, Search Console, and Google Business Profile before serving notice",
                    "Download all reports, audit documents, and strategy documents delivered during the engagement",
                    "All content published on your domain is yours regardless of who wrote it — it does not disappear when the engagement ends",
                    "Backlinks pointing to your domain continue working after the engagement ends — the expert cannot remove them",
                    "Request a written handover document listing all work completed, keywords tracked, and any ongoing technical tasks",
                    "Check your Search Console for any disavow files the expert may have submitted — these need ongoing management",
                  ].map(item => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                      <span className="text-sm text-body">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 9. FAQ ══ */}
      <section className="section-padding" aria-label="FAQ how to hire SEO expert Karachi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Common Questions About Hiring an SEO Expert in Karachi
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

      {/* ══ 10. CROSS-LINKS ══ */}
      <section className="section-padding surface-sunken" aria-label="Related resources">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3 text-center">Apply This Guide</p>
            <h2 className="text-2xl font-bold mb-6 text-center text-heading">
              Ready to Hire — or Want to Start with NG Digital?
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {[
                { label: "Start Free Consultation", href: "https://wa.me/923232877850", external: true, sub: "Apply the questions and framework to NG Digital directly", primary: true },
                { label: "SEO Expert in Karachi", href: "/", sub: "Naveed Ganatra — credentials, methodology, verifiable results" },
                { label: "What SEO Costs", href: "/seo-expert-cost-karachi", sub: "Budget tiers, hidden costs, ROI framework" },
                { label: "Freelance SEO Expert", href: "/freelance-seo-expert-karachi", sub: "When a freelance expert beats an agency" },
                { label: "SEO Consulting", href: "/seo-consulting", sub: "Advisory without execution" },
                { label: "Credentials & Verification", href: "/google-certified-seo-expert-pakistan", sub: "What certifications actually mean" },
              ].map(l => (
                l.external ? (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                    className="metric-card text-center group flex flex-col items-center border-primary/30 bg-primary/5">
                    <p className="font-semibold text-primary text-xs mb-1">{l.label}</p>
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
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-5 text-center">
              <p className="text-sm text-body">
                <strong className="text-heading">This guide applies to NG Digital too.</strong>{" "}
                Ask Naveed any of the 10 questions above. Request a GSC screenshot. Ask for references.
                Every answer will be specific, verifiable, and complete — because if it were not, this guide would not exist.{" "}
                <Link to="/" className="text-primary font-semibold hover:underline">See the SEO Expert in Karachi page →</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner heading="Put This Framework to Work — Start with a Free Audit" />
    </main>
  </Layout>
);

export default HowToHireSeoExpertKarachi;
