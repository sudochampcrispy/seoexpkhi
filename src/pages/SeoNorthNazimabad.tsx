import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import JsonLd, { organizationSchema, buildBreadcrumb, buildWebPage } from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import LeadGenForm from "@/components/LeadGenForm";
import { CheckCircle2, MapPin, ArrowRight } from "lucide-react";

const BASE = "https://seoexpertinkarachi.com";
const SLUG = "/north-nazimabad";
const TITLE = "SEO Expert in North Nazimabad, Karachi — Naveed Ganatra";
const DESC =
  "Looking for an SEO expert in North Nazimabad, Karachi? Naveed Ganatra helps businesses in North Nazimabad Block A–N, Sakhi Hassan, Hyderi, and Five Star Chowrangi rank higher on Google and attract more local customers.";

const breadcrumb = buildBreadcrumb([
  { name: "Home", url: BASE + "/" },
  { name: "Local SEO Karachi", url: BASE + "/local-seo-karachi" },
  { name: "North Nazimabad", url: BASE + SLUG },
]);

const webPage = buildWebPage({ name: TITLE, description: DESC, url: BASE + SLUG });

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  provider: { "@type": "Person", name: "Naveed Ganatra" },
  areaServed: {
    "@type": "Place",
    name: "North Nazimabad, Karachi",
    containedInPlace: { "@type": "City", name: "Karachi" },
  },
  serviceType: "Search Engine Optimization",
  description: DESC,
};

const faqData = [
  {
    q: "Why do North Nazimabad businesses need local SEO?",
    a: "North Nazimabad is one of Karachi's most densely populated residential areas with blocks A through N. Residents search for local services using block letters, chowrangi names, and landmarks like Sakhi Hassan and Hyderi Market. If your business isn't optimized for these specific searches, potential customers are finding your competitors instead.",
  },
  {
    q: "Which blocks and areas do you cover?",
    a: "All North Nazimabad blocks (A through N), plus the major commercial zones — Sakhi Hassan Chowrangi, Hyderi Market, Five Star Chowrangi, Power House Chowrangi, and the commercial strips along Abul Hasan Isphahani Road.",
  },
  {
    q: "How competitive is local search in North Nazimabad?",
    a: "Moderate, which is actually good news. The area's density means high search demand, but very few businesses here invest in proper local SEO. This creates a real opportunity for businesses that get in early with neighbourhood-optimized content.",
  },
  {
    q: "How long does it take to see results?",
    a: "For specific queries like 'bakery near Sakhi Hassan' you can expect improvements within 4–8 weeks. More competitive terms like 'best restaurant North Nazimabad' typically take 3–5 months. I provide monthly reports so you can track progress throughout.",
  },
  {
    q: "What does a North Nazimabad SEO campaign cost?",
    a: "Campaigns typically range from PKR 25,000–90,000 per month depending on your industry and goals. I offer a free initial audit so you can see what's needed before making any commitment.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const SeoNorthNazimabad = () => (
  <Layout>
    <SeoHead title={TITLE} description={DESC} canonical={BASE + SLUG} />
    <JsonLd data={serviceSchema} />
    <JsonLd data={organizationSchema} />
    <JsonLd data={breadcrumb} />
    <JsonLd data={webPage} />
    <JsonLd data={faqSchema} />

    <main>
      {/* Hero */}
      <section className="section-padding surface-sunken" aria-label="Hero">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <p className="text-sm font-semibold text-primary tracking-wide uppercase mb-4">
                SEO Expert · North Nazimabad, Karachi
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
                SEO Expert in North Nazimabad, Karachi
              </h1>
              <p className="text-lg text-body mb-4">
                North Nazimabad is Karachi's residential heartland — a well-established neighbourhood spanning blocks A through N with a strong middle-class consumer base. From the commercial energy of Sakhi Hassan Chowrangi to the neighbourhood shops at Hyderi Market, this area has consistent, year-round demand for local services. The customers are searching — the question is whether they're finding you or your competitor.
              </p>
              <p className="text-base text-body mb-4">
                I help North Nazimabad businesses get found on Google for the searches that actually bring in customers. People here don't search for "service in Karachi" — they search for "biryani near Sakhi Hassan," "dentist North Nazimabad Block H," or "tuition centre Five Star Chowrangi." I build your SEO strategy around these exact search patterns.
              </p>
              <p className="text-base text-body mb-8">
                The best part? Most businesses in North Nazimabad haven't invested in local SEO yet. That means there's a real first-mover advantage for businesses that optimize now. I'll handle everything — Google Business Profile, content, technical fixes — with clear monthly reports so you always know what's working.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://wa.me/923232877850" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
                  Get a Free SEO Audit <ArrowRight className="h-4 w-4" />
                </a>
                <Link to="/case-studies" className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">
                  View Case Studies
                </Link>
              </div>
            </div>
            <LeadGenForm />
          </div>
        </div>
      </section>

      {/* Why North Nazimabad */}
      <section className="section-padding" aria-label="Why North Nazimabad businesses struggle on Google">
        <div className="section-container">
          <div className="text-center max-w-4xl mx-auto mb-10">
            <h2 className="text-3xl font-bold mb-4">Why Local SEO Matters in North Nazimabad</h2>
            <p className="text-body">
              North Nazimabad's population density creates massive search demand for everyday services. Hundreds of businesses serve the same residential catchment across 14 blocks — but very few have invested in proper local SEO. This creates a genuine opportunity: the businesses that optimize now will dominate the local search results before competitors catch on.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="metric-card text-center">
              <p className="stat-number text-3xl">14</p>
              <p className="text-xs text-subtle mt-1">Blocks (A–N) with local markets</p>
            </div>
            <div className="metric-card text-center">
              <p className="stat-number text-3xl">High</p>
              <p className="text-xs text-subtle mt-1">Population density & search demand</p>
            </div>
            <div className="metric-card text-center">
              <p className="stat-number text-3xl">Low</p>
              <p className="text-xs text-subtle mt-1">Current SEO competition level</p>
            </div>
            <div className="metric-card text-center">
              <p className="stat-number text-3xl">Big</p>
              <p className="text-xs text-subtle mt-1">First-mover advantage opportunity</p>
            </div>
          </div>
        </div>
      </section>

      {/* Areas I Cover */}
      <section className="section-padding surface-sunken" aria-label="Areas in North Nazimabad">
        <div className="section-container">
          <div className="text-center max-w-4xl mx-auto mb-10">
            <h2 className="text-3xl font-bold mb-4">Areas in North Nazimabad I Cover</h2>
            <p className="text-body">
              Each commercial zone in North Nazimabad has its own customer base and search behaviour. I build your strategy around the specific areas where your customers are looking.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Sakhi Hassan Chowrangi", desc: "Major commercial junction with high foot traffic. Restaurants, bakeries, electronics shops, and service businesses — everyone competes for attention here, but few optimize for Google." },
              { name: "Hyderi Market", desc: "Traditional neighbourhood market with strong daily-need searches — grocery, butcher, pharmacy, and household services. Consistent demand, low SEO competition." },
              { name: "Five Star Chowrangi", desc: "Secondary commercial node connecting to Buffer Zone. Food, automotive, and retail searches dominate — a great opportunity for businesses ready to invest in visibility." },
              { name: "Power House Chowrangi", desc: "Growing commercial area with medical clinics, coaching centres, and service businesses. Search interest is rising and competition is still manageable." },
              { name: "Abul Hasan Isphahani Road", desc: "Connecting artery with banks, schools, and mixed commercial development. Professional service searches are increasing as the area develops." },
              { name: "Block D & J Markets", desc: "Internal residential hubs serving day-to-day needs. Low competition makes these areas quick wins for businesses investing in local SEO." },
            ].map((area) => (
              <div key={area.name} className="metric-card">
                <h3 className="font-semibold text-heading mb-2 flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" /> {area.name}
                </h3>
                <p className="text-sm text-body">{area.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="section-padding" aria-label="What you get">
        <div className="section-container">
          <div className="text-center max-w-4xl mx-auto mb-10">
            <h2 className="text-3xl font-bold mb-4">What You Get When You Work With Me</h2>
            <p className="text-body">
              Every campaign is built around getting your North Nazimabad business in front of the people who are actively searching for what you offer. Here's what's included:
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              "Keyword research focused on North Nazimabad searches — by block, chowrangi, and landmark",
              "Google Business Profile setup and optimization with local photos and regular updates",
              "Content pages built around how North Nazimabad residents actually search for your services",
              "Listings on Pakistani business directories with accurate address and contact details",
              "A strategy to get more genuine Google reviews from your local customers",
              "Technical improvements to make your website faster and easier for Google to understand",
              "Analysis of what your competitors are doing on Google — and how to outrank them",
              "Monthly reports showing exactly where you rank and how much traffic you're getting",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <p className="text-sm text-body">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section-padding surface-sunken" aria-label="Industries in North Nazimabad">
        <div className="section-container">
          <div className="text-center max-w-4xl mx-auto mb-10">
            <h2 className="text-3xl font-bold mb-4">Industries I Can Help in North Nazimabad</h2>
            <p className="text-body">
              North Nazimabad's economy runs on everyday services and neighbourhood commerce. Whether you're an established business or just starting out, here's how SEO can bring more customers through your door.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {[
              { title: "Restaurants & Bakeries", desc: "From Sakhi Hassan to Hyderi, food businesses compete fiercely. When someone searches 'best nihari North Nazimabad' or 'bakery near Sakhi Hassan,' your business needs to show up." },
              { title: "Doctors & Medical Clinics", desc: "Residents search for general practitioners and specialists by block and chowrangi. A strong Google presence means patients choose you over the clinic down the street." },
              { title: "Coaching Centres & Tuition", desc: "Education is big in North Nazimabad. Parents search for tutors by subject, level, and location — ranking for these searches fills your classrooms." },
              { title: "Real Estate & Property", desc: "North Nazimabad property moves fast. Buyers and renters search by block letter and property type — being visible on Google connects you with ready buyers." },
              { title: "Gyms & Fitness", desc: "Health-conscious residents search for gyms and fitness options near their block. Local SEO puts your facility in front of people ready to sign up." },
              { title: "Salons & Beauty Services", desc: "Neighbourhood salons compete for a loyal local clientele. Google visibility ensures new residents and nearby customers find you first." },
            ].map((ind) => (
              <div key={ind.title} className="metric-card">
                <h3 className="font-semibold text-heading mb-2">{ind.title}</h3>
                <p className="text-sm text-body">{ind.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-heading mb-4">Also Serving</p>
            <div className="flex flex-wrap justify-center gap-2">
              {[
                "Pharmacies & Medical Stores",
                "Car Workshops & Auto Services",
                "Tailors & Clothing Shops",
                "Mobile Phone Shops",
                "Grocery & General Stores",
                "Dental Clinics",
                "Electronics Repair Shops",
                "Bookstores & Stationery",
                "Wedding & Event Services",
                "Plumbers & Electricians",
                "Furniture Shops",
                "Travel Agencies",
              ].map((name) => (
                <span key={name} className="inline-flex items-center rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-heading">
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding" aria-label="FAQs">
        <div className="section-container">
          <h2 className="text-3xl font-bold mb-10 text-center">Frequently Asked Questions</h2>
          <div className="max-w-4xl mx-auto space-y-6">
            {faqData.map((f) => (
              <details key={f.q} className="group metric-card">
                <summary className="cursor-pointer font-semibold text-heading list-none flex items-center justify-between">
                  {f.q}
                  <span className="ml-4 text-primary text-xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-sm text-body">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Linking */}
      <aside className="section-padding surface-sunken" aria-label="Nearby areas">
        <div className="section-container text-center">
          <h2 className="text-2xl font-bold mb-4">Also Serving Nearby Areas</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { name: "Nazimabad", link: "/nazimabad" },
              { name: "FB Area", link: "/fb-area" },
              { name: "Gulshan-e-Iqbal", link: "/gulshan-e-iqbal" },
              { name: "Gulistan-e-Johar", link: "/gulistan-e-johar" },
            ].map((a) => (
              <Link key={a.name} to={a.link} className="inline-flex items-center rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-heading hover:text-primary transition-colors">
                <MapPin className="h-3.5 w-3.5 text-primary mr-2" /> SEO Expert in {a.name}
              </Link>
            ))}
          </div>
        </div>
      </aside>

      <CtaBanner heading="Want More Customers From Google in North Nazimabad?" text="Get a free SEO audit for your North Nazimabad business. I'll show you exactly where you're losing traffic and how to fix it." />
    </main>
  </Layout>
);

export default SeoNorthNazimabad;
