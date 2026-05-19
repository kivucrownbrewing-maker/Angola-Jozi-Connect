import { createFileRoute, Link } from "@tanstack/react-router";
import communityImg from "@/assets/community.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Angolan Association in Johannesburg | Home" },
      {
        name: "description",
        content:
          "Home of the Associação Angolana em Joanesburgo — promoting unity, Angolan heritage and integration for Angolans in Johannesburg, South Africa.",
      },
      { property: "og:title", content: "Angolan Association in Johannesburg" },
      {
        property: "og:description",
        content: "Unity, heritage and integration for the Angolan community in Johannesburg.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "NGO",
          name: "Angolan Association in Johannesburg",
          alternateName: "Associação Angolana em Joanesburgo",
          telephone: "+27 681 046 607",
          email: "info@assangolana.co.za",
          url: "https://www.assangolana.co.za",
          areaServed: "Johannesburg, South Africa",
        }),
      },
    ],
  }),
  component: HomePage,
});

const objectives = [
  { n: "01", num: "text-ao-red", title: "Unity & Solidarity", text: "Promoting a unified voice and strong bonds among all Angolan nationals residing in Johannesburg." },
  { n: "02", num: "text-sa-green", title: "Cultural Heritage", text: "Preserving the rich history, languages, and traditions of Angola for current and future generations." },
  { n: "03", num: "text-sa-blue", title: "Social Support", text: "Assisting members with legal, educational, and social integration into South African society." },
  { n: "04", num: "text-ao-gold", title: "Cultural Programmes", text: "Organising cultural, social and educational programmes that bring our community together." },
  { n: "05", num: "text-ao-black", title: "Civic Representation", text: "Representing the interests of Angolan nationals in dealings within the Republic of South Africa." },
  { n: "06", num: "text-sa-gold", title: "Mutual Aid", text: "Providing assistance, advice and support to members navigating life abroad." },
];

function HomePage() {
  return (
    <>
      {/* Hero */}
      <header className="relative overflow-hidden bg-ao-black py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-16">
          <div className="z-10">
            <span className="inline-block py-1 px-3 bg-ao-red text-white text-[11px] font-bold uppercase tracking-widest mb-6">
              Unidade e Solidariedade
            </span>
            <h2 className="font-display text-5xl md:text-7xl font-extrabold text-white leading-[1.05] mb-8">
              Angolans in <br />
              <span className="text-sa-gold">Johannesburg.</span>
            </h2>
            <p className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-xl mb-10">
              Preserving our heritage, supporting our integration, and building a stronger Angolan community within the heart of South Africa.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/constitution"
                className="bg-white text-ao-black font-bold px-7 py-4 uppercase tracking-tight hover:bg-ao-gold transition-colors text-sm"
              >
                Read Constitution
              </Link>
              <Link
                to="/contact"
                className="border border-white/20 text-white font-bold px-7 py-4 uppercase tracking-tight hover:bg-white/10 transition-colors text-sm"
              >
                Contact Secretariat
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src={communityImg}
              alt="Angolan community members in Johannesburg"
              width={1200}
              height={1200}
              className="w-full aspect-square object-cover rounded-2xl ring-1 ring-white/10"
            />
            <div className="absolute -bottom-6 -left-6 bg-sa-green p-6 text-white max-w-xs shadow-xl">
              <p className="text-sm font-medium italic opacity-95">
                "A voluntary association with legal personality separate from its members."
              </p>
              <p className="text-xs mt-2 font-bold opacity-70">— Constitution Art. 2.1</p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-ao-red/15 to-transparent pointer-events-none" />
      </header>

      {/* Objectives */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-ao-red mb-3">Article 4</p>
            <h3 className="font-display text-4xl font-bold mb-4">Our Core Objectives</h3>
            <p className="text-muted-foreground">
              The Association operates as a Non-Profit Organisation (NPO) dedicated to the welfare of Angolan nationals in the Republic of South Africa.
            </p>
          </div>
          <div className="flex gap-2">
            <div className="size-3 rounded-full bg-ao-red" />
            <div className="size-3 rounded-full bg-ao-black" />
            <div className="size-3 rounded-full bg-sa-green" />
            <div className="size-3 rounded-full bg-sa-blue" />
            <div className="size-3 rounded-full bg-ao-gold" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {objectives.map((o) => (
            <div key={o.n} className="p-8 bg-white border border-slate-200 hover:border-ao-red transition-all group">
              <div className="size-12 bg-slate-50 flex items-center justify-center mb-6">
                <span className={`${o.num} font-bold text-xl`}>{o.n}</span>
              </div>
              <h4 className="font-display font-bold text-xl mb-3">{o.title}</h4>
              <p className="text-muted-foreground leading-relaxed">{o.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Governance */}
      <section className="bg-slate-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-ao-gold mb-3">Article 7</p>
            <h3 className="font-display text-4xl font-bold mb-10">Governance Structure</h3>
            <div className="space-y-10">
              {[
                { tag: "Article 7.1", line: "bg-ao-red/40", dot: "bg-ao-red", title: "General Assembly (AGM)", text: "The highest decision-making body of the organisation, responsible for electing leadership and constitutional amendments." },
                { tag: "Article 7.2", line: "bg-sa-green/40", dot: "bg-sa-green", title: "Executive Committee", text: "Led by the Chairperson, Secretary, and Treasurer. Responsible for managing day-to-day affairs and implementing decisions." },
                { tag: "Article 8", line: "bg-sa-blue/40", dot: "bg-sa-blue", title: "Terms of Office", text: "Office bearers serve for a period of three (3) years and may be re-elected by the General Assembly." },
              ].map((g) => (
                <div key={g.tag} className="flex gap-6">
                  <div className={`shrink-0 w-px ${g.line} relative`}>
                    <div className={`absolute top-0 left-1/2 -translate-x-1/2 size-2 ${g.dot} rounded-full`} />
                  </div>
                  <div>
                    <h5 className="text-ao-gold font-bold uppercase tracking-widest text-xs mb-2">{g.tag}</h5>
                    <h4 className="text-xl font-bold mb-3 font-display">{g.title}</h4>
                    <p className="text-slate-400">{g.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white text-slate-900 p-10 md:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-ao-red mb-3">Article 6</p>
            <h3 className="font-display text-3xl font-bold mb-6">Membership Eligibility</h3>
            <p className="text-muted-foreground mb-8">
              Membership is open to individuals who support the objectives of the Organisation. Our association thrives on the active participation of its members.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                { c: "bg-ao-red", l: "Founding Members" },
                { c: "bg-sa-green", l: "Ordinary Members" },
                { c: "bg-ao-gold", l: "Honorary Members" },
              ].map((m) => (
                <li key={m.l} className="flex items-center gap-3">
                  <div className={`size-2 ${m.c}`} />
                  <span className="font-semibold">{m.l}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/membership"
              className="inline-block bg-ao-black text-white font-bold px-7 py-4 uppercase tracking-tight text-sm hover:bg-ao-red transition-colors"
            >
              Apply for Membership
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
