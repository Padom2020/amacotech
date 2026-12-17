import Image from "next/image";
import Link from "next/link";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Container } from "@/components/ui/container";
import { generalPartners, initials, shareholders } from "@/config/people";
import { shopCategoryTree, type ShopCategory } from "@/config/shop-categories";
import { sharedVideos } from "@/config/videos";
import { ContactForm } from "@/features/site/contact-form";

function CategoryBranch({ nodes, depth = 0 }: { nodes: ShopCategory[]; depth?: number }) {
  const nameSize =
    depth === 0 ? "text-base" : depth === 1 ? "text-sm" : "text-xs uppercase tracking-wide";
  return (
    <ul className={depth === 0 ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3" : "mt-3 grid gap-2"}>
      {nodes.map((node) => (
        <li
          key={node.name}
          className={
            depth === 0
              ? "rounded-xl border border-white/10 bg-surface p-4"
              : "border-l border-white/10 pl-4"
          }
        >
          <h3 className={`font-bold text-brand ${nameSize}`}>{node.name}</h3>
          {node.detail ? <p className="mt-1 text-xs leading-5 text-muted">{node.detail}</p> : null}
          {node.children ? <CategoryBranch nodes={node.children} depth={depth + 1} /> : null}
        </li>
      ))}
    </ul>
  );
}

function People({ heading, people }: { heading: string; people: typeof shareholders }) {
  return (
    <section className="rounded-2xl glass-panel p-6 sm:p-8">
      <h2 className="text-2xl font-black text-brand">{heading}</h2>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {people.map((person) => (
          <article key={person.name} className="rounded-xl border border-white/10 p-3">
            {person.image ? (
              <div className="relative aspect-[1.1] overflow-hidden rounded-lg">
                <Image src={person.image} alt={person.name} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover object-top" />
              </div>
            ) : (
              <div className="flex aspect-[1.1] items-center justify-center rounded-lg bg-gradient-to-br from-brand/20 to-accent/20">
                <span className="text-4xl font-black text-brand">
                  {initials(person.name)}
                </span>
              </div>
            )}
            <h3 className="mt-3 text-sm font-bold">{person.name}</h3>
            <p className="mt-1 text-xs font-semibold text-brand">{person.role}</p>
            {person.bio && <p className="mt-2 text-xs leading-6 text-muted">{person.bio}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}

const pages = {
  about: { title: "About Amacotech", image: "/assets/AIBES MD.jpg", intro: "Amacotech Integrated Business and Event Services (AIBES) — The Home of Solutions — brings skilled people, practical solutions, and a commitment to excellence together.", details: "" },
  career: { title: "Career Education", image: "/assets/Career Advocacy outreach.jpeg", intro: "Through structured career education advocacy, mentorship, and empowerment, we raise informed, impactful, and fulfilled career owners who can build stronger societies.", details: "Explore the WEandHUMANITY initiative, our Good Career Choice Campaign, and the Choosing a Career book series below." },
  partners: { title: "Our Partners", image: "/assets/tactical.jpeg", intro: "We work with organisations and communities to deliver meaningful results.", details: "Amacotech partners with global, goal and result-oriented companies, governmental agencies and NGOs to actualize its objectives of serving our clients and meeting their needs. Meet our general partners and partner organisations below." },
  subscription: { title: "Akwa Palm Oil Subscription", image: "/assets/Amacotech Oil all litres.jpeg", intro: "Explore how to subscribe and track your plan with Amacotech Foods.", details: "" },
  contact: { title: "Contact Us", image: "/assets/Brand ambassadors 1.jpg", intro: "Talk to Amacotech about products, services, training, partnerships, or career education.", details: "Phone: (+234) 8076465550. Email: info@amacotechaibes.com. Visit us at No 6a/3051 Adeboye House, Sango-Eleyele express Road, Alabama bus stop, Ibadan, Oyo State, Nigeria." },
  news: { title: "News & Updates", image: "/assets/publication.jpg", intro: "Follow Amacotech news, announcements, project stories, and practical insights.", details: "Read our news and updates — from technology and research to security and industry reports." },
  "food-production-processing": { title: "Food Production & Processing", image: "/assets/food.png", intro: "Natural food products, responsible processing, and sustainable value creation.", details: "From premium honey and Akwa Palm Oil to responsible production practices, our food unit delivers natural, healthy, and sustainable products for homes and industry." },
  "ict-multimedia": { title: "ICT & Multimedia", image: "/assets/ict_mult.jpeg", intro: "Practical ICT, multimedia, and technical production solutions.", details: "Our ICT and multimedia unit takes you through an array of soft and hard skills under experienced mentoring, equipping candidates with the knowledge and skills the modern labour market requires." },
  "career-education": { title: "Career Education", image: "/assets/Career Advocacy outreach (2).jpeg", intro: "Through structured career education advocacy, mentorship, and empowerment, we raise informed, impactful, and fulfilled career owners who can build stronger societies.", details: "The WEandHUMANITY Career Education Advocacy and Empowerment Initiative equips students and youths across Africa and beyond with the tools to become true career owners." },
  trainings: { title: "Trainings", image: "/assets/training.jpg", intro: "Hands-on learning programmes for people, teams, and communities.", details: "Amacotech delivers practical vocational and technical trainings in food processing, electronics, ICT, multimedia, stage lighting, French language, and music — equipping team members, workers, youths, and students with real-world skills." },
  publications: { title: "Publications", image: "/assets/publication.jpg", intro: "Research, guides, and knowledge resources designed for practical impact.", details: "Explore our published books and resources, including The Trinity of Love and the Choosing a Career series." },
  "stage-lighting-events": { title: "Stage Lighting & Events", image: "/assets/light_and_event.jpeg", intro: "Stage lighting, event technical support, maintenance, repair, and production expertise.", details: "We maintain, repair, service, design, programme, control, and restore stage lighting fixtures to 100% working condition. Services include event rigging, stage management, lighting design and installation, and technical production support." },
  shop: { title: "Our Shop", image: "/assets/Amacotech new oil bottles 750ml.jpeg", intro: "Explore Amacotech products across food, electronics, and stage-lighting solutions.", details: "Shop categories include Food — edible oil and natural honey; Electronics — stage lighting fixtures; and specialist lighting ranges such as moving heads and non-moving heads. Order via WhatsApp at (+234) 8076465550 or browse our online shop." },
  distributorship: { title: "Distributorship", image: "/assets/Amacotech new oil bottles 750ml.jpeg", intro: "Become a certified distributor of AMACOTECH AKWA PALM OIL and grow a sustainable business.", details: "Join Amacotech Foods — a division of Amacotech Integrated Business and Event Services — as a distributorship partner and distribute premium, NAFDAC-certified Akwa Palm Oil across your territory." },
  weandhumanity: { title: "WEandHUMANITY", image: "/assets/The Trinity of love book.jpeg", intro: "Career Education Advocacy and Empowerment Initiative", details: "The first edition of the ‘Read to Renew and Enrich Your Mind’ initiative — The Trinity of Love Book Review Competition — is organised by WEandHUMANITY." },
} as const;

export type SitePageSlug = keyof typeof pages;

export function isSitePageSlug(slug: string): slug is SitePageSlug {
  return slug in pages;
}

export function StandardPage({ slug }: { slug: SitePageSlug }) {
  const page = pages[slug];

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <section className="relative isolate overflow-hidden bg-black py-24 text-white sm:py-32">
          <Image src={page.image} alt="" fill priority className="-z-10 object-cover opacity-45" />
          <div className="absolute inset-0 -z-10 bg-black/55" />
          <Container className="max-w-4xl text-center">
            <p className="section-kicker text-brand">Amacotech</p>
            <h1 className="mt-4 text-4xl font-black sm:text-6xl">{page.title}</h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg">{page.intro}</p>
          </Container>
        </section>
        <section className="bg-background py-20">
          <Container className="mx-auto max-w-3xl text-center">
            {page.details ? <p className="text-base leading-8 text-muted">{page.details}</p> : null}
            {slug === "contact" ? (
              <div className="mx-auto mt-10 max-w-2xl text-left">
                <ContactForm />
              </div>
            ) : null}
            {slug === "weandhumanity" ? (
              <div className="mt-10 grid gap-6 text-left">
                <section className="rounded-2xl bg-surface p-6 sm:p-8">
                  <p className="text-xl font-black leading-8 text-brand">
                    &ldquo;A human being is not complete until they become a conscious owner of their career path.&rdquo;
                  </p>
                  <p className="mt-6 text-sm leading-7 text-muted">
                    Every generation faces a defining question: who am I, and what path should my
                    life take? The answer transcends individuals, extending to families, schools,
                    institutions, and nations.
                  </p>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    Right career decisions give direction to talents, determine the productivity of
                    societies, and influence the future of humanity. Today offers a singular
                    opportunity to make one of life&apos;s most transforming decisions — the decision
                    about your career path.
                  </p>
                </section>
                <blockquote className="rounded-2xl border-l-4 border-brand bg-surface p-6 text-base leading-8 text-foreground">
                  &ldquo;When love is understood as participation in God&apos;s relational nature,
                  relationships with God, with self, and with others become more resilient,
                  faithful, and fruitful.&rdquo;
                  <footer className="mt-4 text-sm font-bold text-brand">
                    — Anthony Alphonsus Akpan, Initiator &amp; Founder, WEandHUMANITY
                  </footer>
                </blockquote>
                <section className="overflow-hidden rounded-2xl glass-panel">
                  <div className="grid lg:grid-cols-[0.72fr_1.28fr]">
                    <div className="relative min-h-80 bg-gradient-to-br from-brand/20 to-accent/20">
                      <Image src="/assets/The Trinity of love book.jpeg" alt="The Trinity of Love by Anthony and Victoria Akpan" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                    </div>
                    <div className="p-6 sm:p-8">
                      <p className="section-kicker">Featured Book</p>
                      <h2 className="mt-2 text-3xl font-black text-brand">The Trinity of Love</h2>
                      <p className="mt-5 text-lg font-bold text-foreground">Love is an A.C.T.</p>
                      <p className="mt-3 text-sm leading-7 text-muted">
                        Love actively. Love consciously. Love totally. Love is not a passive emotion;
                        it is active participation. It takes three to love: God, yourself, and others.
                        When all three are part of that act, love becomes enough.
                      </p>
                      <p className="mt-4 text-sm italic leading-7 text-muted">
                        Culled from <strong>The Trinity of Love</strong> by Anthony Alphonsus Akpan,
                        Founder, WEandHUMANITY Career Education Advocacy and Empowerment Initiative.
                      </p>
                      <a href="https://selar.com/u73714" target="_blank" rel="noopener noreferrer" className="mt-6 btn btn-primary">
                        Get The Trinity of Love on Selar
                      </a>
                    </div>
                  </div>
                </section>
                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <div className="grid gap-8 sm:grid-cols-[0.75fr_1.25fr] sm:items-center">
                    <div className="relative mx-auto aspect-[0.75] w-full max-w-xs overflow-hidden rounded-xl">
                      <Image
                        src="/assets/choosing a career latest editions.jpeg"
                        alt="Choosing a Career: A Professional Guide"
                        fill
                        sizes="(min-width: 640px) 35vw, 80vw"
                        className="object-cover"
                      />
                    </div>
                    <div>
                  <h2 className="text-2xl font-black text-brand">Choosing a Career: A Professional Guide</h2>
                  <p className="mt-4 text-sm leading-7 text-muted">WEandHUMANITY welcomes:</p>
                  <ul className="mt-4 grid gap-3 text-sm leading-6 text-muted sm:grid-cols-2">
                    <li>• Students searching for direction</li>
                    <li>• Parents guiding a child&apos;s future</li>
                    <li>• Teachers and school leaders shaping young minds</li>
                    <li>• Mentors and professionals inspiring the next generation</li>
                    <li>• Policy-makers and institutions concerned with national development</li>
                  </ul>
                  <p className="mt-6 text-sm leading-7 text-muted">
                    Engage with <strong className="text-foreground">CHOOSING A CAREER — A Professional Guide</strong>.
                    This book series provides the guidance needed to make informed decisions, become
                    fulfilled career owners, and contribute meaningfully to society.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href="https://selar.com/5799f1" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                      Available on Selar
                    </a>
                    <a href="tel:+2348076465550" className="btn btn-ghost border border-brand text-brand">
                      Call or WhatsApp us
                    </a>
                  </div>
                    </div>
                  </div>
                </section>
                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <div className="grid gap-8 sm:grid-cols-[0.75fr_1.25fr] sm:items-center">
                    <div className="relative mx-auto aspect-[0.75] w-full max-w-xs overflow-hidden rounded-xl">
                      <Image
                        src="/assets/Portrait of Values and Identities in the Iconography of the Nigerian Banknotes.jpeg"
                        alt="The Portrait of Identity"
                        fill
                        sizes="(min-width: 640px) 35vw, 80vw"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="section-kicker">Numismatic Studies</p>
                      <h2 className="text-2xl font-black text-brand">The Portrait of Identity</h2>
                      <p className="mt-4 text-sm leading-7 text-muted">
                        An innovative book in the field of Numismatic Studies. While acknowledging
                        banknotes as legal tender for economic exchange, it focuses on exploring the
                        extra-economic values of the notes since 1916 till 2014, and how these values are
                        portraits of Nigeria&apos;s nationhood.
                      </p>
                      <p className="mt-4 text-sm leading-7 text-muted">
                        The different chapters in the book point to the dual meaning of banknotes as a
                        medium of economic and extra-economic exchange and as stores of economic and
                        extra-economic values.
                      </p>
                      <a href="tel:+2348076465550" className="mt-6 btn btn-primary">
                        Order via WhatsApp
                      </a>
                    </div>
                  </div>
                </section>

                <div className="rounded-2xl bg-brand-soft p-6">
                  <h2 className="text-2xl font-black text-brand">Become an Ambassador</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Promote our books, earn income, and inspire others. Join the movement to build a
                    generation of fulfilled career owners and love-driven changemakers.
                  </p>
                  <a href="https://forms.gle/QPUT447eUYLmPVFA7" target="_blank" rel="noopener noreferrer" className="mt-5 btn btn-primary">
                    Join WEandHUMANITY
                  </a>
                </div>

                <div className="rounded-2xl glass-panel p-6">
                  <h2 className="text-xl font-black">Bulk Orders &amp; Enquiries</h2>
                  <p className="mt-3 text-sm text-muted">Call or WhatsApp:</p>
                  <a href="tel:+2348076465550" className="mt-1 inline-block text-lg font-bold text-brand">
                    +234 807 646 5550
                  </a>
                </div>
                <p className="text-center text-lg font-bold leading-8 text-brand">
                  Together, we can build a generation of conscious, fulfilled, and impactful individuals.
                </p>
              </div>
            ) : null}
            {slug === "publications" ? (
              <div className="mt-10 grid gap-8 text-left">
                <section className="rounded-2xl bg-surface p-6 sm:p-8">
                  <p className="section-kicker">Our Published Books</p>
                  <h2 className="mt-2 text-2xl font-black text-brand">Books that build careers and shape lives</h2>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    Amacotech&apos;s publications combine rigorous research with practical guidance to
                    help individuals make informed decisions — about their careers, their relationships,
                    and their contribution to society.
                  </p>
                </section>

                <section className="overflow-hidden rounded-2xl glass-panel">
                  <div className="grid lg:grid-cols-[0.72fr_1.28fr]">
                    <div className="relative min-h-80 bg-gradient-to-br from-brand/20 to-accent/20">
                      <Image src="/assets/The Trinity of love book.jpeg" alt="The Trinity of Love by Anthony Alphonsus Akpan" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                    </div>
                    <div className="p-6 sm:p-8">
                      <p className="section-kicker">Featured Book</p>
                      <h2 className="mt-2 text-3xl font-black text-brand">The Trinity of Love</h2>
                      <p className="mt-5 text-lg font-bold text-foreground">Love Is an A.C.T.</p>
                      <p className="mt-3 text-sm leading-7 text-muted">
                        Love is an ACT. Love Actively, Love Consciously, Love Totally. That&apos;s what
                        it truly means when The Trinity of Love says: &ldquo;It takes three to love.&rdquo;
                        Because love isn&apos;t passive emotion, it&apos;s active participation. And when
                        God, yourself, and others are part of that ACT, love becomes ENOUGH.
                      </p>
                      <p className="mt-4 text-sm italic leading-7 text-muted">
                        Culled from <strong>The Trinity of Love</strong> by Anthony Alphonsus Akpan,
                        Founder, WEandHUMANITY Career Education Advocacy and Empowerment Initiative.
                      </p>
                      <p className="mt-4 text-sm leading-7 text-muted">
                        In this book, love is understood as participation in God&apos;s relational nature.
                        Relationships with God, with self, and with others become more resilient,
                        faithful, and fruitful — and love becomes a way of living, not just a feeling.
                      </p>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <a href="https://selar.com/u73714" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                          Available on Selar
                        </a>
                        <a href="tel:+2348076465550" className="btn btn-ghost border border-brand text-brand">
                          Bulk Orders &amp; Enquiries
                        </a>
                      </div>
                    </div>
                  </div>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <div className="grid gap-8 sm:grid-cols-[0.75fr_1.25fr] sm:items-center">
                    <div className="relative mx-auto aspect-[0.75] w-full max-w-xs overflow-hidden rounded-xl">
                      <Image
                        src="/assets/choosing a career latest editions.jpeg"
                        alt="Choosing a Career: A Professional Guide"
                        fill
                        sizes="(min-width: 640px) 35vw, 80vw"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="section-kicker">Career Guide Series</p>
                      <h2 className="text-2xl font-black text-brand">Choosing a Career: A Professional Guide</h2>
                      <p className="mt-4 text-sm leading-7 text-muted">
                        An invaluable handbook for schools, students, and career counsellors. Categorized
                        into Arts, Sciences, and Commercial, it presents a wide array of career options in
                        each category, making career counselling an easy and interesting task. It has been
                        on school book lists and continues to guide thousands of young people.
                      </p>
                      <p className="mt-4 text-sm leading-7 text-muted">
                        WEandHUMANITY welcomes:
                      </p>
                      <ul className="mt-4 grid gap-3 text-sm leading-6 text-muted sm:grid-cols-2">
                        <li>• Students searching for direction</li>
                        <li>• Parents guiding a child&apos;s future</li>
                        <li>• Teachers and school leaders shaping young minds</li>
                        <li>• Mentors and professionals inspiring the next generation</li>
                        <li>• Policy-makers and institutions concerned with national development</li>
                      </ul>
                      <p className="mt-6 text-sm leading-7 text-muted">
                        Engage with <strong className="text-foreground">CHOOSING A CAREER — A Professional Guide</strong>.
                        This book series provides the guidance needed to make informed decisions, become
                        fulfilled career owners, and contribute meaningfully to society.
                      </p>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <a href="https://selar.com/5799f1" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                          Available on Selar
                        </a>
                        <a href="tel:+2348076465550" className="btn btn-ghost border border-brand text-brand">
                          Call or WhatsApp us
                        </a>
                      </div>
                    </div>
                  </div>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <div className="grid gap-8 sm:grid-cols-[0.75fr_1.25fr] sm:items-center">
                    <div className="relative mx-auto aspect-[0.75] w-full max-w-xs overflow-hidden rounded-xl">
                      <Image
                        src="/assets/Portrait of Values and Identities in the Iconography of the Nigerian Banknotes.jpeg"
                        alt="The Portrait of Identity"
                        fill
                        sizes="(min-width: 640px) 35vw, 80vw"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="section-kicker">Numismatic Studies</p>
                      <h2 className="text-2xl font-black text-brand">The Portrait of Identity</h2>
                      <p className="mt-4 text-sm leading-7 text-muted">
                        An innovative book in the field of Numismatic Studies. While acknowledging
                        banknotes as legal tender for economic exchange, it focuses on exploring the
                        extra-economic values of the notes since 1916 till 2014, and how these values are
                        portraits of Nigeria&apos;s nationhood.
                      </p>
                      <p className="mt-4 text-sm leading-7 text-muted">
                        The different chapters in the book point to the dual meaning of banknotes as a
                        medium of economic and extra-economic exchange and as stores of economic and
                        extra-economic values.
                      </p>
                      <a href="tel:+2348076465550" className="mt-6 btn btn-primary">
                        Order via WhatsApp
                      </a>
                    </div>
                  </div>
                </section>

                <div className="rounded-2xl bg-brand-soft p-6">
                  <h2 className="text-2xl font-black text-brand">Become an Ambassador</h2>
                  <a
                    href="https://forms.gle/QPUT447eUYLmPVFA7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 btn btn-primary"
                  >
                    Join WEandHUMANITY
                  </a>
                </div>

                <div className="rounded-2xl glass-panel p-6">
                  <h2 className="text-xl font-black">Bulk Orders &amp; Enquiries</h2>
                  <p className="mt-3 text-sm text-muted">Call or WhatsApp:</p>
                  <a href="tel:+2348076465550" className="mt-1 inline-block text-lg font-bold text-brand">
                    +234 807 646 5550
                  </a>
                  <p className="mt-3 text-sm text-muted">Or email us at:</p>
                  <a href="mailto:info@amacotechaibes.com" className="mt-1 inline-block text-lg font-bold text-brand">
                    info@amacotechaibes.com
                  </a>
                </div>

                <p className="text-center text-lg font-bold leading-8 text-brand">
                  Together, we can build a generation of conscious, fulfilled, and impactful individuals.
                </p>
              </div>
            ) : null}
            {slug === "about" ? (
              <div className="mt-10 grid gap-8 text-left">
                <section className="rounded-2xl bg-surface p-6 sm:p-8">
                  <p className="section-kicker">Who We Are</p>
                  <h2 className="mt-2 text-2xl font-black text-brand">An Integrated Enterprise Built on People</h2>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    Amacotech Integrated Business and Event Services (AIBES) is a customer-oriented,
                    integrated enterprise committed to transforming the business landscape through
                    innovation, expertise, and excellence. Our enterprise is built on the foundation of
                    harmonizing skilled and experienced human capital to deliver tailored solutions that
                    exceed expectations.
                  </p>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    Our products and services are designed with a global outlook to meet the demands of
                    today&apos;s dynamic world. Whether you are looking for reliable solutions in food
                    production, technical support for multimedia systems, or guidance in career
                    development, we are here to provide unmatched value and satisfaction.
                  </p>
                </section>

                <section className="rounded-2xl bg-surface p-6 sm:p-8">
                  <p className="section-kicker">Parent Company</p>
                  <h2 className="mt-2 text-2xl font-black text-brand">Amacotech Global Enterprise Network Ltd</h2>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    Every Amacotech subsidiary brand — Amacotech Foods (Akwa Palm Oil and Natural
                    Honey), Amacotech Lighting Solutions, Career Education, and our events and ICT
                    services — operates under the mother company{' '}
                    <strong className="text-foreground">Amacotech Global Enterprise Network Ltd.</strong>
                  </p>
                  <div className="relative mt-6 aspect-[1.6] overflow-hidden rounded-xl">
                    <Image
                      src="/assets/amacotech global enterprise network parent brand.jpeg"
                      alt="Amacotech Global Enterprise Network Ltd parent brand"
                      fill
                      sizes="(min-width: 768px) 80vw, 100vw"
                      className="object-cover"
                    />
                  </div>

                <People heading="Shareholders" people={shareholders} />
                <People heading="General Partners" people={generalPartners} />
                </section>

                <section className="rounded-2xl bg-brand-soft p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">What We Offer</h2>
                  <ul className="mt-4 grid gap-4 text-sm leading-7 text-muted sm:grid-cols-2">
                    <li className="rounded-xl card p-4">
                      <strong className="block text-foreground">Food Processing &amp; Sustainability</strong>
                      Premium palm oil production, packaging, distribution, and sustainable oil palm
                      biomass (wastes) recycling practices.
                    </li>
                    <li className="rounded-xl card p-4">
                      <strong className="block text-foreground">Career Education</strong>
                      Empowering individuals with professional guidance and resources for successful
                      career paths.
                    </li>
                    <li className="rounded-xl card p-4">
                      <strong className="block text-foreground">Stage Lighting &amp; Multimedia</strong>
                      Expert maintenance, troubleshooting, and repairs for stage lighting and multimedia
                      systems.
                    </li>
                    <li className="rounded-xl card p-4">
                      <strong className="block text-foreground">Research &amp; Publications</strong>
                      Cutting-edge research and impactful publications to drive knowledge and innovation.
                    </li>
                  </ul>
                </section>

                <section className="grid gap-6 lg:grid-cols-2">
                  <article className="rounded-2xl glass-panel p-6">
                    <h2 className="text-2xl font-black text-brand">Our Mission</h2>
                    <p className="mt-4 text-sm leading-7 text-muted">
                      To consistently deliver satisfying and unparalleled services while producing
                      naturally healthy, fresh, affordable, and sustainable palm oil and other food
                      products for homes locally and internationally.
                    </p>
                  </article>
                  <article className="rounded-2xl glass-panel p-6">
                    <h2 className="text-2xl font-black text-brand">Our Goal</h2>
                    <p className="mt-4 text-sm leading-7 text-muted">
                      To harness individual skills, expertise, and experiences, combining them into a
                      unified effort that achieves excellence, delivers quality services, and ensures
                      client satisfaction.
                    </p>
                  </article>
                </section>

                <section className="overflow-hidden rounded-2xl glass-panel">
                  <div className="grid lg:grid-cols-[0.72fr_1.28fr]">
                    <div className="relative min-h-80 bg-gradient-to-br from-brand/20 to-accent/20">
                      <Image src="/assets/AIBES MD.jpg" alt="Anthony Akpan — CEO / Managing Director" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                    </div>
                    <div className="p-6 sm:p-8">
                      <p className="section-kicker">Leadership</p>
                      <h2 className="mt-2 text-3xl font-black text-brand">Anthony Akpan</h2>
                      <p className="mt-2 text-sm font-bold text-foreground">
                        CEO / Managing Director / Stage Lighting Technician
                      </p>
                      <p className="mt-5 text-sm leading-7 text-muted">
                        Anthony Akpan leads Amacotech with a vision to revolutionize the world of
                        business by harmonizing skilled and experienced human capital. As a stage
                        lighting technician and career education advocate, he founded WEandHUMANITY,
                        the Career Education Advocacy and Empowerment Initiative, and authored
                        publications including <em>The Trinity of Love</em> and the
                        <em> Choosing a Career</em> series.
                      </p>
                      <p className="mt-4 text-sm leading-7 text-muted">
                        &ldquo;One way to know that you&apos;re in a wrong career path is when time
                        becomes the parameter for measuring your performance rather than results.&rdquo;
                      </p>
                      <Link href="/contact" className="mt-6 btn btn-primary">
                        Get in Touch
                      </Link>
                    </div>
                  </div>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Our Team &amp; Community</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    AIBES&apos; team constitutes experts in different fields who are guided by the
                    principle of excellence — supported by dedicated brand ambassadors, trainees, and
                    supporters across Nigeria and beyond.
                  </p>
                  <div className="mt-6 grid gap-5 sm:grid-cols-3">
                    <div className="rounded-xl border border-white/10 p-3">
                      <div className="relative aspect-[1.25] overflow-hidden rounded-lg">
                        <Image src="/assets/AIBES TEAM 1.jpg" alt="Amacotech Team — Brand Ambassadors" fill sizes="(min-width: 640px) 30vw, 80vw" className="object-cover" />
                      </div>
                      <h3 className="mt-3 text-sm font-bold">Amacotech Team</h3>
                      <p className="text-xs text-muted">Brand ambassadors</p>
                    </div>
                    <div className="rounded-xl border border-white/10 p-3">
                      <div className="relative aspect-[1.25] overflow-hidden rounded-lg">
                        <Image src="/assets/AIBES GROUP 1.jpg" alt="Amacotech Family — Trainees and Supporters" fill sizes="(min-width: 640px) 30vw, 80vw" className="object-cover" />
                      </div>
                      <h3 className="mt-3 text-sm font-bold">Amacotech Family</h3>
                      <p className="text-xs text-muted">Trainees and supporters</p>
                    </div>
                    <div className="rounded-xl border border-white/10 p-3">
                      <div className="relative aspect-[1.25] overflow-hidden rounded-lg">
                        <Image src="/assets/Brand ambassadors 1.jpg" alt="Amacotech Brand Ambassadors" fill sizes="(min-width: 640px) 30vw, 80vw" className="object-cover" />
                      </div>
                      <h3 className="mt-3 text-sm font-bold">Brand Ambassadors</h3>
                      <p className="text-xs text-muted">Our product representatives</p>
                    </div>
                  </div>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Our Brand</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    <strong className="text-foreground">AMACOTECH AKWA PALM OIL</strong> is a pure,
                    natural, and unrefined indigenous and international brand produced and packaged by
                    Amacotech Integrated Business and Event Services. Sustainably sourced, free from
                    additives and colorants, and processed under hygienic conditions — the product is{" "}
                    <strong className="text-foreground">NAFDAC-certified</strong> and trusted by
                    thousands for its unbeatable taste, superior quality, affordability, and 100%
                    value for money.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link href="/" className="btn btn-primary">
                      Learn About Our Products
                    </Link>
                    <Link href="/partners" className="btn btn-ghost border border-brand text-brand">
                      Our Partners
                    </Link>
                  </div>
                </section>
              </div>
            ) : null}
            {slug === "career" ? (
              <div className="mt-10 grid gap-8 text-left">
                <section className="rounded-2xl bg-surface p-6 sm:p-8">
                  <p className="section-kicker">Career Education</p>
                  <h2 className="mt-2 text-2xl font-black text-brand">Beyond Academic Success</h2>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    Our main focus here is to empower individuals to bridge the gap between academic
                    success and life success, thereby becoming informed, impactful, and fulfilled career
                    owners, capable of creating stronger societies that can build a better humanity
                    through structured career education advocacy, mentorship, and empowerment.
                  </p>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    All our career education information, programmes, and resources live on the
                    WEandHUMANITY initiative page.
                  </p>
                  <Link href="/weandhumanity" className="mt-5 inline-flex btn btn-primary">
                    Explore WEandHUMANITY
                  </Link>
                  <p className="mt-6 text-sm leading-7 text-muted">
                    Right career decisions give direction to talents, determine the productivity of
                    societies, and influence the future of humanity. Today offers a singular opportunity
                    to make one of life&apos;s most transforming decisions — the decision about your
                    career path.
                  </p>
                </section>
                <blockquote className="rounded-2xl border-l-4 border-brand bg-surface p-6 text-base leading-8 text-foreground">
                  One way to know that you&apos;re in a wrong <strong>CAREER PATH</strong> is when{" "}
                  <strong>TIME</strong> becomes the parameter for measuring your{" "}
                  <strong>PERFORMANCE</strong> rather than <strong>RESULTS</strong>.
                  <footer className="mt-4 text-sm font-bold text-brand">— Anthony A. A.</footer>
                </blockquote>
                <section className="grid gap-6 md:grid-cols-3">
                  {[
                    { title: "Advocacy", text: "Structured career education advocacy that helps students, parents, teachers, and professionals make informed career decisions." },
                    { title: "Mentorship", text: "Direct guidance from experienced mentors who support career owners in discovering and growing their paths." },
                    { title: "Empowerment", text: "Programmes, resources, and tools that equip individuals to take ownership of their careers and futures." },
                  ].map((item) => (
                    <article key={item.title} className="rounded-2xl glass-panel p-6">
                      <h3 className="text-lg font-black text-brand">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-muted">{item.text}</p>
                    </article>
                  ))}
                </section>
                <section className="overflow-hidden rounded-2xl glass-panel">
                  <div className="grid lg:grid-cols-[0.72fr_1.28fr]">
                    <div className="relative min-h-80 bg-gradient-to-br from-brand/20 to-accent/20">
                      <Image src="/assets/Career Advocacy outreach.jpeg" alt="WEandHUMANITY career education advocacy session" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                    </div>
                    <div className="p-6 sm:p-8">
                      <p className="section-kicker">Our Initiative</p>
                      <h2 className="mt-2 text-3xl font-black text-brand">WEandHUMANITY</h2>
                      <p className="mt-4 text-sm leading-7 text-muted">
                        <strong className="text-foreground">WEandHUMANITY</strong> is the Career
                        Education Advocacy and Empowerment Initiative founded by Anthony Alphonsus
                        Akpan. It champions the conviction that every generation must answer a defining
                        question — who am I, and what path should my life take?
                      </p>
                      <p className="mt-4 text-sm leading-7 text-muted">
                        Through school programmes, seminars, and publications, WEandHUMANITY guides
                        students, parents, teachers, mentors, and institutions toward conscious and
                        fulfilling career paths.
                      </p>
                      <Link href="/weandhumanity" className="mt-6 btn btn-primary">
                        Explore WEandHUMANITY
                      </Link>
                    </div>
                  </div>
                </section>
                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Good Career Choice Campaign</h2>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    In partnership with Educare Trust, Nigeria, Amacotech and Tactica Concepts Limited
                    run <strong className="text-foreground">Zero Naira (free) Career Seminars</strong> for
                    all private and government-owned secondary schools on the topic
                    &ldquo;Good Career Choice Campaign&rdquo;.
                  </p>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    These free sessions bring career education directly to classrooms, empowering the
                    next generation of students and youths to make informed choices about their futures.
                  </p>
                  <Link href="/contact" className="mt-6 btn btn-primary">
                    Invite Us to Your School
                  </Link>
                </section>
                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Careers in Our Communities</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Moments from career education outreach with students, schools, and young people
                    across our communities.
                  </p>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      { image: "/assets/Career Advocacy outreach.jpeg", alt: "Career education outreach" },
                      { image: "/assets/Career Advocacy outreach (2).jpeg", alt: "Career advocacy session" },
                      { image: "/assets/Career Advocacy outreach church.jpeg", alt: "Career outreach at a church" },
                      { image: "/assets/Choosing a career flyer.jpeg", alt: "Choosing a Career flyer" },
                    ].map((item) => (
                      <div key={item.image} className="relative aspect-[1.25] overflow-hidden rounded-xl">
                        <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                      </div>
                    ))}
                  </div>
                </section>
                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <div className="grid gap-8 sm:grid-cols-[0.75fr_1.25fr] sm:items-center">
                    <div className="relative mx-auto aspect-[0.75] w-full max-w-xs overflow-hidden rounded-xl">
                      <Image
                        src="/assets/choosing a career latest editions.jpeg"
                        alt="Choosing a Career: A Professional Guide"
                        fill
                        sizes="(min-width: 640px) 35vw, 80vw"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-brand">Choosing a Career: A Professional Guide</h2>
                      <p className="mt-4 text-sm leading-7 text-muted">
                        Our book series provides the guidance needed to make informed decisions, become
                        fulfilled career owners, and contribute meaningfully to society. Available in
                        Sciences and Arts editions, it welcomes students searching for direction,
                        parents guiding a child&apos;s future, teachers and school leaders shaping young
                        minds, and mentors and professionals inspiring the next generation.
                      </p>
                      <a href="https://selar.com/5799f1" target="_blank" rel="noopener noreferrer" className="mt-6 btn btn-primary">
                        Available on Selar
                      </a>
                    </div>
                  </div>
                </section>
              </div>
            ) : null}
            {slug === "career-education" ? (
              <div className="mt-10 grid gap-8 text-left">
                <section className="rounded-2xl bg-surface p-6 sm:p-8">
                  <p className="section-kicker">WEandHUMANITY</p>
                  <h2 className="mt-2 text-2xl font-black text-brand">
                    EMPOWERING You to <span className="text-brand-strong">KNOW YOURSELF</span>,{" "}
                    <span className="text-green-600">CHOOSE RIGHT</span>,{" "}
                    <span className="text-amber-500">FIND FULFILLMENT</span>, and{" "}
                    <span className="text-red-600">BECOME A GIFT TO THE WORLD</span>.
                  </h2>
                  <p className="mt-4 text-lg font-semibold italic text-muted">
                    Become More in Who You Are and What You Do!
                  </p>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    Career education bridges the gap between identity, passion, and purpose by aligning
                    who we are with what we do. Our initiative equips students, youths, and professionals
                    with the tools to explore, understand, and pursue meaningful careers; transforming
                    ambition into achievement and bridging the gap between academic success and life success.
                  </p>
                </section>

                <section className="overflow-hidden rounded-2xl glass-panel">
                  <div className="grid lg:grid-cols-[0.72fr_1.28fr]">
                    <div className="relative min-h-80 bg-gradient-to-br from-brand/20 to-accent/20">
                      <Image src="/assets/Career Advocacy outreach (2).jpeg" alt="WEandHUMANITY career education advocacy" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                    </div>
                    <div className="p-6 sm:p-8">
                      <p className="section-kicker">About Us</p>
                      <h2 className="mt-2 text-3xl font-black text-brand">MY LIFE, MY CAREER: Become A Career Owner</h2>
                      <p className="mt-4 text-sm leading-7 text-muted">
                        <strong className="text-foreground">Become a Career Owner</strong> is a
                        transformational career education and empowerment program designed to fulfill the
                        ultimate goal of career education: to produce career owners — individuals who take
                        charge of their career choices and development by understanding how their identity,
                        capabilities, aspirations, values, and strengths align with career paths.
                      </p>
                      <p className="mt-4 text-sm leading-7 text-muted">
                        Since 2018, this initiative has impacted over{" "}
                        <strong className="text-foreground">50,000 students and youths</strong> across
                        Africa through career campaign seminars, mentorship, and resource materials tailored
                        to three key categories:
                      </p>
                      <ul className="mt-4 grid gap-2 text-sm leading-7 text-muted">
                        <li>• Those who have chosen the right career path but need career management skills for growth and success.</li>
                        <li>• Those who have chosen the wrong career path and need guidance on realignment and transition.</li>
                        <li>• Those who are yet to make a career choice and require knowledge, self-discovery, and direction.</li>
                      </ul>
                    </div>
                  </div>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Our Vision</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    To raise a generation of career owners who understand their identity (who they are,
                    their being) and purpose, and use this understanding to make informed, fulfilling,
                    and impactful career choices.
                  </p>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Our Mission</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    To advocate and empower individuals, especially students and youths, through career
                    education, mentorship, policy engagement, and resource development that bridges the
                    gap between academic achievement and life success. Our initiative empowers individuals
                    with the skills, knowledge, tools, and strategies needed to:
                  </p>
                  <ul className="mt-4 grid gap-2 text-sm leading-7 text-muted">
                    <li>• Discern their purpose and align their passion with the right career path.</li>
                    <li>• Become career owners — individuals who make independent, intentional, informed, fulfilling, and impactful career decisions.</li>
                    <li>• Develop critical thinking and problem-solving skills.</li>
                    <li>• Acquire knowledge beyond classroom education.</li>
                    <li>• Strengthen self-education and reawaken the reading culture through the &ldquo;Read to Own Your Career&rdquo; Initiative.</li>
                    <li>• Access career-focused literature, mentorship, and career management tools.</li>
                  </ul>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Our Core Services</h2>
                  <ul className="mt-4 grid gap-4 text-sm leading-7 text-muted md:grid-cols-2">
                    <li><strong className="text-foreground">Career Education Seminars &amp; Workshops</strong> – Tailored career empowerment seminars across schools, communities, and institutions.</li>
                    <li><strong className="text-foreground">Career Ownership Training Programs</strong> – Structured programs that train individuals to make intentional, informed, and fulfilling career decisions.</li>
                    <li><strong className="text-foreground">Curriculum Advocacy &amp; Policy Engagement</strong> – Advocating for the integration of holistic career education into the national curriculum.</li>
                    <li><strong className="text-foreground">The &ldquo;Read to Own Your Career&rdquo; Initiative</strong> – Reviving the reading culture through career-focused literature and reading-based competitions.</li>
                    <li><strong className="text-foreground">Career Mentorship &amp; Scholarships</strong> – Connecting students and young professionals with seasoned mentors, counselors, and industry experts.</li>
                    <li><strong className="text-foreground">Talent Discovery &amp; Skills Development</strong> – Empowering youths with practical, life-ready skills for entrepreneurship and technical careers.</li>
                    <li><strong className="text-foreground">Research &amp; Publications</strong> – Books, manuals, and data-driven reports for students, parents, educators, and institutions.</li>
                  </ul>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Impact and Achievements</h2>
                  <ul className="mt-4 grid gap-2 text-sm leading-7 text-muted">
                    <li>• Over 100 private and public schools, socio-cultural groups, and religious institutions covered.</li>
                    <li>• More than 50,000 students and youths empowered through seminars, counseling, and mentorship.</li>
                    <li>• Career books for Arts, Sciences/Technology, Social Sciences, and Entrepreneurship, developed as professional guides.</li>
                    <li>• Testimonials from students, parents, and educators affirming life-changing transformations.</li>
                  </ul>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Why Partner With Us?</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Our goal is to scale this impact across all states in Nigeria and beyond — reaching
                    students and youths in both rural and urban areas, regardless of social, cultural,
                    religious, or economic background.
                  </p>
                  <ul className="mt-4 grid gap-2 text-sm leading-7 text-muted">
                    <li>• Partner with us to bring our career campaign seminars to more schools and communities.</li>
                    <li>• Sponsor a student or institution to receive career empowerment resources.</li>
                    <li>• Invite us to your school or organization for a customized career education seminar.</li>
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link href="/weandhumanity" className="btn btn-primary">
                      Explore WEandHUMANITY
                    </Link>
                    <Link href="/contact" className="btn btn-ghost border border-brand text-brand">
                      Contact Us
                    </Link>
                  </div>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">WEandHUMANITY Organogram</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    The WEandHUMANITY Organogram illustrates our governance and operational structure,
                    representing the collaborative frameworks that drive our advocacy, strategy, and
                    community impact.
                  </p>
                  <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
                    <Image src="/assets/weandhumanity-organogram.jpg" alt="WEandHUMANITY Organogram" width={1200} height={800} className="h-auto w-full object-cover" />
                  </div>
                </section>
              </div>
            ) : null}
            {slug === "food-production-processing" ? (
              <div className="mt-10 grid gap-8 text-left">
                <section className="overflow-hidden rounded-2xl glass-panel">
                  <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
                    <div className="relative min-h-80 bg-gradient-to-br from-brand/20 to-accent/20">
                      <Image src="/assets/Amacotech new honey bottles.jpeg" alt="Amacotech natural honey" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                    </div>
                    <div className="p-6 sm:p-8">
                      <p className="section-kicker">Food Production</p>
                      <h2 className="mt-2 text-3xl font-black text-brand">AMACOTECH HONEY</h2>
                      <p className="mt-4 text-sm leading-7 text-muted">
                        Our honey is processed directly from healthy and highly productive bees. Like every
                        other natural and unadulterated honey, our honey is of high nutritional and medicinal
                        values. The honey is filtered using modern techniques to keep the honey pure and neat
                        while retaining 100% pollens in the honey. No customer has ever regretted buying our honey.
                      </p>
                      <h3 className="mt-5 text-lg font-black text-foreground">Some of the health benefits of our pure and natural honey</h3>
                      <ul className="mt-3 grid gap-1.5 text-sm leading-7 text-muted sm:grid-cols-2">
                        <li>• Strengthens body immunity</li>
                        <li>• Treats cuts (wounds), burns, etc.</li>
                        <li>• Treats skin diseases and smoothens skin</li>
                        <li>• Energy and brain booster</li>
                        <li>• Soothes sore throat and coughs</li>
                        <li>• Improves eyesight</li>
                        <li>• Fights heart and kidney diseases</li>
                      </ul>
                      <h3 className="mt-5 text-lg font-black text-foreground">Available sizes</h3>
                      <p className="mt-2 text-sm leading-7 text-muted">
                        1 Litre • 750ml • 500ml • 450ml • 380ml • 300ml • 250ml
                      </p>
                    </div>
                  </div>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                    <div>
                      <h2 className="text-2xl font-black text-brand">AMACOTECH AKWA PALM OIL</h2>
                      <p className="mt-3 text-sm leading-7 text-muted">
                        Why should you choose AMACOTECH AKWA PALM OIL? Because it is:
                      </p>
                      <ul className="mt-4 grid gap-1.5 text-sm leading-7 text-muted sm:grid-cols-2">
                        <li>• Natural</li>
                        <li>• Fresh</li>
                        <li>• Affordable</li>
                        <li>• Pure</li>
                        <li>• Cholesterol free</li>
                        <li>• Ideal for cooking, frying and industrial uses</li>
                        <li>• Comes in different sizes to meet your budget</li>
                        <li>• Economical</li>
                        <li>• Healthy and tasty</li>
                        <li>• Naturally red</li>
                        <li>• The pride of every home</li>
                        <li>• Stable, reliable and sustainable</li>
                        <li>• Gives you 100% value for your money</li>
                        <li>• Respects your right to natural and healthy living</li>
                      </ul>
                      <h3 className="mt-6 text-lg font-black text-foreground">Available pack sizes for wholesale and retail</h3>
                      <ul className="mt-3 grid gap-1.5 text-sm leading-7 text-muted sm:grid-cols-2">
                        <li>• 5 litres</li>
                        <li>• 3.5 litres</li>
                        <li>• 2 litres</li>
                        <li>• 1 litre</li>
                        <li>• 750ml</li>
                        <li>• Bulk sizes on demand</li>
                      </ul>
                    </div>
                    <div className="grid gap-4">
                      <div className="relative aspect-[1.4] overflow-hidden rounded-xl">
                        <Image src="/assets/Amacotech Oil all litres.jpeg" alt="Amacotech Akwa Palm Oil" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                      </div>
                      <div className="relative aspect-[1.4] overflow-hidden rounded-xl">
                        <Image src="/assets/amacotech oil new flyer design.jpeg" alt="Amacotech Akwa Palm Oil bottles" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                      </div>
                    </div>
                  </div>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
                    <div>
                      <h2 className="text-2xl font-black text-brand">Order Our Food Products</h2>
                      <p className="mt-3 text-sm leading-7 text-muted">
                        Explore our natural honey and Akwa Palm Oil, available in various sizes for
                        wholesale and retail. Order via WhatsApp or visit our shop.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Link href="/shop" className="btn btn-primary">
                        Visit Our Shop
                      </Link>
                      <a href="tel:+2348076465550" className="btn btn-ghost border border-brand text-brand">
                        (+234) 8076465550
                      </a>
                    </div>
                  </div>
                </section>
              </div>
            ) : null}
            {slug === "ict-multimedia" ? (
              <div className="mt-10 grid gap-8 text-left">
                <section className="rounded-2xl bg-surface p-6 sm:p-8">
                  <p className="section-kicker">ICT &amp; Multimedia</p>
                  <h2 className="mt-2 text-2xl font-black text-brand">Skills the Modern Labour Market Requires</h2>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    Our ICT and multimedia unit takes you through an array of soft and hard skills under
                    experienced mentoring. Here, we equip all candidates with the necessary knowledge and
                    skills the modern labour market requires for them to succeed.
                  </p>
                </section>

                <section className="overflow-hidden rounded-2xl glass-panel">
                  <div className="grid lg:grid-cols-[0.72fr_1.28fr]">
                    <div className="relative min-h-80 bg-gradient-to-br from-brand/20 to-accent/20">
                      <Image src="/assets/ict_mult.jpeg" alt="Amacotech ICT and multimedia unit" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                    </div>
                    <div className="p-6 sm:p-8">
                      <h2 className="text-3xl font-black text-brand">What You Will Learn</h2>
                      <ul className="mt-5 grid gap-3 text-sm leading-7 text-muted sm:grid-cols-2">
                        <li>• Web development</li>
                        <li>• Graphic design</li>
                        <li>• Sound engineering</li>
                        <li>• Videography</li>
                        <li>• Stage lighting design, programming and control</li>
                        <li>• Developing and using software in data analysis and presentations</li>
                        <li>• Practical electronics and repairs</li>
                      </ul>
                      <p className="mt-5 text-sm leading-7 text-muted">
                        Knowledge and skills are readily available for those who are interested — under
                        experienced mentoring that prepares you for real-world application.
                      </p>
                      <Link href="/contact" className="mt-6 btn btn-primary">
                        Enquire About Training
                      </Link>
                    </div>
                  </div>
                </section>
              </div>
            ) : null}
            {slug === "trainings" ? (
              <div className="mt-10 grid gap-8 text-left">
                <section className="rounded-2xl bg-surface p-6 sm:p-8">
                  <p className="section-kicker">Trainings</p>
                  <h2 className="mt-2 text-2xl font-black text-brand">Practical and Vocational Skills</h2>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    The Training unit empowers and equips team members, workers, youths, and students with
                    various practical and vocational skills and knowledge in the areas of French language,
                    music, electronics, food processing, ICT, multimedia, stage lighting, and more.
                  </p>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    For our vocational trainings, we source for experts and professionals at home and abroad
                    to equip our personnel and applicants with the best theoretical and practical/technical
                    know-how and work skills for individual and corporate careers.
                  </p>
                </section>

                <section className="grid gap-5 sm:grid-cols-2">
                  {[
                    { image: "/assets/training.jpg", title: "Vocational & Technical Training" },
                    { image: "/assets/stacking tomatoes.jpg", title: "Hands-On Practical Sessions" },
                  ].map((item) => (
                    <div key={item.title} className="overflow-hidden rounded-2xl glass-panel">
                      <div className="relative aspect-[1.5]">
                        <Image src={item.image} alt={item.title} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                      </div>
                      <h3 className="p-5 text-base font-black">{item.title}</h3>
                    </div>
                  ))}
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Areas of Training</h2>
                  <ul className="mt-4 grid gap-3 text-sm leading-7 text-muted sm:grid-cols-2">
                    <li>• French language</li>
                    <li>• Music — theory and practical</li>
                    <li>• Practical electronics and schematic diagrams</li>
                    <li>• Food processing and sustainability</li>
                    <li>• ICT, multimedia and web design</li>
                    <li>• Stage lighting design, programming and control</li>
                    <li>• Youths training in vocational skills and empowerment</li>
                  </ul>
                  <Link href="/contact" className="mt-6 btn btn-primary">
                    Enquire About Our Trainings
                  </Link>
                </section>
              </div>
            ) : null}
            {slug === "stage-lighting-events" ? (
              <div className="mt-10 grid gap-8 text-left">
                <section className="rounded-2xl bg-surface p-6 sm:p-8">
                  <p className="section-kicker">Stage Lighting &amp; Events</p>
                  <h2 className="mt-2 text-2xl font-black text-brand">Colourful and Memorable Events</h2>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    The stage lighting and event unit specializes in stage and event management using portal
                    floor, stage lighting, stage, sound, fireworks, truss, etc. to animate and make our
                    clients&apos; events colourful and memorable.
                  </p>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    In addition, we train, maintain, service and repair all kinds of stage lighting
                    fixtures — such as moving heads lights, non-moving head lights, smoke machines,
                    follow spot, screens, and more — restoring them to 100% working condition.
                  </p>
                </section>

                <section className="overflow-hidden rounded-2xl glass-panel">
                  <div className="grid lg:grid-cols-[0.72fr_1.28fr]">
                    <div className="relative min-h-80 bg-gradient-to-br from-brand/20 to-accent/20">
                      <Image src="/assets/stage and lightnig.jpeg" alt="Stage lighting and event production" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                    </div>
                    <div className="p-6 sm:p-8">
                      <h2 className="text-3xl font-black text-brand">Our Services</h2>
                      <ul className="mt-5 grid gap-3 text-sm leading-7 text-muted sm:grid-cols-2">
                        <li>• Event rigging and stage management</li>
                        <li>• Lighting design and installation</li>
                        <li>• Sound reinforcement and multimedia</li>
                        <li>• Portal floor and event setups</li>
                        <li>• Fireworks, truss, and staging</li>
                        <li>• Maintenance and repair of lighting fixtures</li>
                        <li>• Programming and control of fixtures</li>
                        <li>• Technical production support</li>
                      </ul>
                    </div>
                  </div>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Equipment We Service and Repair</h2>
                  <ul className="mt-4 grid gap-3 text-sm leading-7 text-muted sm:grid-cols-2">
                    <li>• Moving head lights</li>
                    <li>• Non-moving head lights</li>
                    <li>• Smoke machines</li>
                    <li>• Follow spot lights</li>
                    <li>• LED screens and walls</li>
                    <li>• Sound systems</li>
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link href="/shop#stage-lighting-fixtures" className="btn btn-primary">
                      Shop Stage Lighting Fixtures
                    </Link>
                    <a href="tel:+2348076465550" className="btn btn-ghost border border-brand text-brand">
                      Book Our Services
                    </a>
                  </div>
                </section>

                <section className="overflow-hidden rounded-2xl glass-panel">
                  <div className="p-6 sm:p-8">
                    <p className="section-kicker">Amacotech Lighting Solutions</p>
                    <h2 className="mt-2 text-3xl font-black text-brand">
                      Stage Lighting Repairs &amp; PCB Schematic Reading and Diagnosis
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-muted">
                      <strong className="text-foreground">AMACOTECH LIGHTING SOLUTIONS</strong> —
                      our stage lighting repair clinic uses PCB schematic reading and diagnosis to
                      restore moving head lights, non-moving head lights, LED wall washers, smoke
                      machines, follow spots, and more to 100% working condition.
                    </p>
                    <p className="mt-4 text-sm leading-7 text-muted">
                      We diagnose faulted power supplies, lamp drivers, PCBs, stepper motor circuits,
                      encoders, and control sensors — reading circuit schematics to trace the exact
                      fault, replace the failed component, and return each fixture to professional
                      operating standard.
                    </p>
                  </div>
                  <div className="mt-2 grid gap-5 p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-3">
                    {[
                      { image: "/assets/lighting repairs.jpeg", name: "Stage Lighting Repairs & Diagnosis" },
                      { image: "/assets/lighting gallery 2.jpeg", name: "Amacotech Lighting Solutions" },
                      { image: "/assets/stage and lightnig.jpeg", name: "Live Event Lighting & Production" },
                      { image: "/assets/light_and_event.jpeg", name: "Performance Lighting Setup" },
                      { image: "/assets/Amacotech lighting component.jpeg", name: "PCB Schematic Reading & Component Repair" },
                      { image: "/assets/repair_and_maintenance.jpeg", name: "Lighting Fixture Maintenance" },
                    ].map((item) => (
                      <article key={item.name} className="overflow-hidden rounded-xl border border-white/10">
                        <div className="relative aspect-[1.4] overflow-hidden bg-surface">
                          <Image src={item.image} alt={item.name} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                        </div>
                        <h3 className="px-4 py-3 text-sm font-bold">{item.name}</h3>
                      </article>
                    ))}
                  </div>
                  <p className="px-6 pb-6 text-xs text-muted sm:px-8 sm:pb-8">
                    More AMACOTECH LIGHTING SOLUTIONS gallery photos coming soon.
                  </p>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <p className="section-kicker">Amacotech Publicity</p>
                  <h2 className="mt-2 text-2xl font-black text-brand">Lighting Clinic Videos</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Watch how our lighting clinic maintains, repairs, services, designs, programmes,
                    controls, trains, and restores stage lighting fixtures to 100% working condition.
                  </p>
                  <div className="mt-6 grid gap-5 md:grid-cols-3">
                    {sharedVideos.map((video) => (
                      <article key={video.url} className="overflow-hidden rounded-xl border border-white/10">
                        <div className="relative aspect-video">
                          <iframe
                            src={video.url}
                            title={video.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="absolute inset-0 h-full w-full border-0"
                          />
                        </div>
                        <h3 className="px-4 py-3 text-sm font-bold">{video.title}</h3>
                      </article>
                    ))}
                  </div>
                </section>
              </div>
            ) : null}
            {slug === "partners" ? (
              <div className="mt-10 grid gap-8 text-left">
                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <p className="section-kicker">Parent Company</p>
                  <h2 className="mt-2 text-2xl font-black text-brand">Amacotech Global Enterprise Network Ltd</h2>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    Every Amacotech subsidiary brand — Amacotech Foods (Akwa Palm Oil and Natural Honey),
                    Amacotech Lighting Solutions, Career Education, and our events and ICT services —
                    operates under the mother company{" "}
                    <strong className="text-foreground">Amacotech Global Enterprise Network Ltd</strong>.
                  </p>
                  <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
                    <Image src="/assets/amacotech global enterprise network parent brand.jpeg" alt="Amacotech Global Enterprise Network Ltd" width={1200} height={800} className="h-auto w-full object-cover" />
                  </div>
                </section>

                <People heading="Shareholders" people={shareholders} />
                <People heading="General Partners" people={generalPartners} />

                <section className="rounded-2xl bg-surface p-6 sm:p-8">
                  <p className="section-kicker">Our Partners</p>
                  <h2 className="mt-2 text-2xl font-black text-brand">Global, Goal and Result-Oriented</h2>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    To meet our goals is to meet our clients&apos; needs. Amacotech partners with global,
                    goal and result-oriented companies, Governmental agencies and NGOs to actualize its
                    objectives of serving our clients and meeting their needs.
                  </p>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Partner Organisations</h2>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    We partner with <strong className="text-foreground">The African Event Company (AEC)</strong>,{" "}
                    <strong className="text-foreground">GA Event Company</strong>,{" "}
                    <strong className="text-foreground">ETC Electronics, USA</strong>,{" "}
                    <strong className="text-foreground">Pea Soup, UK</strong>, amongst others to give
                    our clients the best services and products in the area of multimedia, lighting,
                    stage management and events.
                  </p>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    We partner with <strong className="text-foreground">United Human Services Center (UHSC), Chicago, USA</strong>{" "}
                    amongst others to give you quality services and products in the area of food and
                    agriculture. We partner with <strong className="text-foreground">Educare Trust, Nigeria</strong>{" "}
                    to empower youths and students across Nigeria, Africa and beyond via Career Education.
                  </p>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    For our Vocational trainings, we source for experts and professionals at home and
                    abroad to equip our personnel and applicants with the best theoretical and
                    practical/technical know-how and work skills for individual and corporate careers.
                  </p>
                  <a href="tel:+2348076465550" className="neo-card mt-6 inline-flex rounded-2xl bg-sky-300 px-7 py-5 text-2xl font-black text-white">
                    (+234) 8076465550
                  </a>
                </section>

                <section className="overflow-hidden rounded-2xl glass-panel">
                  <div className="grid lg:grid-cols-[0.72fr_1.28fr]">
                    <div className="relative min-h-80 bg-gradient-to-br from-brand/20 to-accent/20">
                      <Image src="/assets/tactical.jpeg" alt="Tactica Concepts Limited and Educare Trust - Good Career Choice Campaign" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover object-top" />
                    </div>
                    <div className="p-6 sm:p-8">
                      <p className="section-kicker">Partner Initiative</p>
                      <h2 className="mt-2 text-3xl font-black text-brand">Tactica Concepts Limited</h2>
                      <p className="mt-4 text-sm leading-7 text-muted">
                        We at Tactica Concepts Ltd in partnership with Educare Trust, Nigeria, are
                        currently running a <strong className="text-foreground">Zero Naira (free) Career Seminars</strong>{" "}
                        for all private and government-owned secondary schools on the topic
                        &ldquo;Good Career Choice Campaign&rdquo;.
                      </p>
                      <blockquote className="mt-6 rounded-2xl border-l-4 border-brand bg-surface p-5 text-sm leading-7 text-foreground">
                        One way to know that you&apos;re in a wrong career path is when time becomes the
                        parameter for measuring your performance rather than results.
                        <footer className="mt-3 text-sm font-bold text-brand">— Anthony A. A.</footer>
                      </blockquote>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <Link href="/career" className="btn btn-primary">
                          Explore Career Education
                        </Link>
                        <Link href="/contact" className="btn btn-ghost border border-brand text-brand">
                          Partner With Us
                        </Link>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            ) : null}
            {slug === "subscription" ? (
              <section className="rounded-2xl glass-panel p-6 text-left sm:p-9">
                <p className="section-kicker">Subscription overview</p>
                <h2 className="mt-3 text-3xl font-black">How the plan works</h2>
                <ol className="my-7 grid gap-5 sm:grid-cols-3">
                  {[
                    ["Compare plans", "Review the current palm oil packages, costs and terms on the subscriber portal."],
                    ["Subscribe", "Choose a plan and follow the registration steps on the portal."],
                    ["Track your plan", "Sign in to check your subscription status and follow updates."],
                  ].map(([title, description], index) => (
                    <li key={title} className="border-t border-white/15 pt-4">
                      <span className="font-mono text-accent">0{index + 1}</span>
                      <h3 className="mt-2 font-bold">{title}</h3>
                      <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
                    </li>
                  ))}
                </ol>
                <a href="https://www.invest.amacotechglobal.com" className="btn btn-primary">Open subscriber portal</a>
                <p className="mt-4 text-sm text-muted">
                  Need help accessing the portal?{" "}
                  <Link href="/contact" className="font-bold underline underline-offset-4">Contact Amacotech</Link>
                </p>
              </section>
            ) : null}
            {slug === "shop" ? (
              <div className="mt-10 grid gap-8 text-left">
                <section className="rounded-2xl bg-surface p-6 sm:p-8">
                  <p className="section-kicker">Our Shop</p>
                  <h2 className="mt-2 text-2xl font-black text-brand">Check Out Our Products</h2>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    Explore Amacotech products across food, books, and stage-lighting solutions. We
                    deliver natural, NAFDAC-certified palm oil and honey, career education books, and
                    professional stage lighting equipment.
                  </p>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    Order via WhatsApp at (+234) 8076465550 or visit our online shop for the full
                    catalogue.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a href="https://shop.amacotechaibes.com/" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                      Visit Online Shop
                    </a>
                    <a href="https://wa.me/+2348076465550" target="_blank" rel="noopener noreferrer" className="btn btn-ghost border border-brand text-brand">
                      Order via WhatsApp
                    </a>
                  </div>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Shop Categories</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Browse by main category, subcategory, and specific product range.
                  </p>
                  <div className="mt-6">
                    <CategoryBranch nodes={shopCategoryTree} />
                  </div>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <p className="section-kicker">Food › Edible Oil</p>
                  <h2 className="text-2xl font-black text-brand">Amacotech Akwa Palm Oil</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Produced and packaged fresh, certified by NAFDAC. Natural and healthy, without
                    colourants, rich in vitamins A and E with an unbeatable taste, price, and value for
                    your money. Sustainably sourced and processed under hygienic conditions.
                  </p>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                      { image: "/assets/amacotech oil bottle  5 litres.jpeg", name: "5 Litres Akwa Palm Oil", price: "₦13,000", detail: "New brand packaging" },
                      { image: "/assets/Amacotech oil bottle 3.5ltr.jpeg", name: "3.5 Litres Akwa Palm Oil", price: "₦11,500", detail: "New brand packaging" },
                      { image: "/assets/Amacotech bottle oil 2ltr.jpeg", name: "2 Litres Akwa Palm Oil", price: "₦6,000", detail: "New brand packaging" },
                      { image: "/assets/amacotech oil bottles 1ltre.jpeg", name: "1 Litre Akwa Palm Oil", price: "₦3,500", detail: "New brand packaging" },
                      { image: "/assets/Amacotech new oil bottles 750ml.jpeg", name: "750ml Akwa Palm Oil", price: "₦2,600", detail: "New brand packaging" },
                    ].map((product) => (
                      <article key={product.name} className="glass-panel rounded-2xl p-4 text-center">
                        <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-xl card">
                          <Image src={product.image} alt={product.name} fill sizes="(min-width: 640px) 33vw, (min-width: 1024px) 25vw, 100vw" className="object-cover" />
                        </div>
                        <h3 className="mt-4 text-sm font-bold leading-tight">{product.name}</h3>
                        <p className="mt-2 text-lg font-black text-accent">{product.price}</p>
                        <p className="mt-1 text-xs text-muted">{product.detail}</p>
                        <a href="https://wa.me/+2348076465550" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block btn btn-primary">
                          Order via WhatsApp
                        </a>
                      </article>
                    ))}
                  </div>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <p className="section-kicker">Food › Natural Honey</p>
                  <h2 className="text-2xl font-black text-brand">Amacotech Natural Honey</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Processed directly from healthy and highly productive bees. Our honey is of high
                    nutritional and medicinal values, filtered using modern techniques to keep it pure
                    while retaining 100% pollens. No customer has ever regretted buying our honey.
                  </p>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Available sizes: 1 Litre, 750ml, 500ml, 450ml, 380ml, 300ml, 250ml
                  </p>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    {[
                      { image: "/assets/Amacotech new honey bottles.jpeg", name: "Amacotech Natural Honey (Large)", price: "₦1,850" },
                      { image: "/assets/Amacotech new honey bottles.jpeg", name: "Amacotech Natural Honey (Small)", price: "₦1,200" },
                    ].map((product) => (
                      <article key={product.name} className="glass-panel rounded-2xl p-4 text-center">
                        <div className="relative mx-auto aspect-square w-full max-w-[200px] overflow-hidden rounded-xl card">
                          <Image src={product.image} alt={product.name} fill sizes="(min-width: 640px) 40vw, 100vw" className="object-cover" />
                        </div>
                        <h3 className="mt-4 text-sm font-bold leading-tight">{product.name}</h3>
                        <p className="mt-2 text-lg font-black text-accent">{product.price}</p>
                        <a href="https://wa.me/+2348076465550" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block btn btn-primary">
                          Order via WhatsApp
                        </a>
                      </article>
                    ))}
                  </div>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <p className="section-kicker">Books › Choosing a Career Series</p>
                  <h2 className="text-2xl font-black text-brand">Career Education Books</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Professional career guides for students, parents, teachers, and mentors. Categorized
                    into Arts, Sciences, and Social Sciences, providing a comprehensive array of career
                    options in each category.
                  </p>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                      { image: "/assets/choosing a career latest editions.jpeg", name: "Choosing a Career: Sciences", price: "₦1,800" },
                      { image: "/assets/choosing a career latest editions.jpeg", name: "Choosing a Career: Arts", price: "₦1,300" },
                      { image: "/assets/choosing a career latest edition backcover.jpeg", name: "Choosing a Career: Social Sciences", price: "₦1,300" },
                    ].map((product) => (
                      <article key={product.name} className="glass-panel rounded-2xl p-4 text-center">
                        <div className="relative mx-auto aspect-[0.75] w-full max-w-[180px] overflow-hidden rounded-xl card">
                          <Image src={product.image} alt={product.name} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
                        </div>
                        <h3 className="mt-4 text-sm font-bold leading-tight">{product.name}</h3>
                        <p className="mt-2 text-lg font-black text-accent">{product.price}</p>
                        <a href="https://selar.com/5799f1" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block btn btn-primary">
                          Buy on Selar
                        </a>
                      </article>
                    ))}
                  </div>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <p id="stage-lighting-fixtures" className="section-kicker scroll-mt-28">Electronics › Stage Lighting Fixtures</p>
                  <h2 className="text-2xl font-black text-brand">Stage Lighting Fixtures</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Professional stage lighting fixtures for events, concerts, and productions. We
                    also design, programme, control, and restore all kinds of stage lighting to 100%
                    working condition.
                  </p>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                      { image: "/assets/light_and_event.jpeg", name: "VP L200 Outdoor LED Wall Washer", price: "Contact us" },
                      { image: "/assets/light_and_event.jpeg", name: "280W Beam & Spot Gobo MH", price: "Contact us" },
                      { image: "/assets/light_and_event.jpeg", name: "LED Wash 36 Eyes Zoom", price: "Contact us" },
                      { image: "/assets/light_and_event.jpeg", name: "Beam 230", price: "Contact us" },
                      { image: "/assets/light_and_event.jpeg", name: "17R Beam Spot Wash 3in1", price: "Contact us" },
                      { image: "/assets/light_and_event.jpeg", name: "Smoke Machine", price: "Contact us" },
                    ].map((product) => (
                      <article key={product.name} className="glass-panel rounded-2xl p-4 text-center">
                        <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-xl card">
                          <Image src={product.image} alt={product.name} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
                        </div>
                        <h3 className="mt-4 text-sm font-bold leading-tight">{product.name}</h3>
                        <p className="mt-2 text-lg font-black text-accent">{product.price}</p>
                        <a href="https://wa.me/+2348076465550" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block btn btn-primary">
                          Enquire via WhatsApp
                        </a>
                      </article>
                    ))}
                  </div>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
                    <div>
                      <h2 className="text-2xl font-black text-brand">Ready to Order?</h2>
                      <p className="mt-3 text-sm leading-7 text-muted">
                        Order via WhatsApp, visit our online shop, or contact us directly for bulk
                        orders, distributorship enquiries, and subscription plans.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <a href="https://shop.amacotechaibes.com/" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                        Online Shop
                      </a>
                      <a href="https://wa.me/+2348076465550" target="_blank" rel="noopener noreferrer" className="btn btn-ghost border border-brand text-brand">
                        WhatsApp
                      </a>
                      <Link href="/subscription" className="btn btn-ghost border border-brand text-brand">
                        Subscription Plans
                      </Link>
                    </div>
                  </div>
                </section>
              </div>
            ) : null}
            {slug === "distributorship" ? (
              <div className="mt-10 grid gap-8 text-left">
                <section className="rounded-2xl bg-surface p-6 sm:p-8">
                  <p className="section-kicker">Be a Distributor</p>
                  <h2 className="mt-2 text-2xl font-black text-brand">Partner With the Amacotech Akwa Palm Oil Brand</h2>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    <strong className="text-foreground">Amacotech Foods</strong> — a division of
                    Amacotech Integrated Business and Event Services — appoints certified distributors
                    to market, sell, and distribute premium, NAFDAC-certified AMACOTECH AKWA PALM OIL
                    within designated territories across Nigeria and beyond.
                  </p>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    As a distributor you get access to high-quality Akwa Palm Oil at competitive
                    distributor pricing, marketing and branding support, exclusive distribution rights
                    within your territory, and volume-based discounts and incentives.
                  </p>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Eligibility Requirements</h2>
                  <ul className="mt-4 grid gap-3 text-sm leading-7 text-muted sm:grid-cols-2">
                    <li>• Must be a registered business entity or an individual with a verifiable business location.</li>
                    <li>• Must demonstrate the financial capacity to handle product distribution.</li>
                    <li>• Must have experience in food product distribution or retail business.</li>
                    <li>• Must maintain a minimum monthly order of 200 cartons.</li>
                  </ul>
                  <h3 className="mt-6 text-lg font-black text-foreground">Required Documents</h3>
                  <ul className="mt-3 grid gap-3 text-sm leading-7 text-muted sm:grid-cols-2">
                    <li>• Application for expression of interest — a signed document stating your intent to become a distributor.</li>
                    <li>• Passport/ID — a valid government-issued identification document.</li>
                    <li>• Photocopy of certificate of incorporation — required for business entities.</li>
                    <li>• All documents submitted electronically via the application form or physically at our office.</li>
                  </ul>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Distributor Benefits</h2>
                  <ul className="mt-4 grid gap-3 text-sm leading-7 text-muted sm:grid-cols-2">
                    <li>• Access to high-quality Amacotech Akwa Palm Oil at competitive distributor pricing.</li>
                    <li>• Marketing and branding support from Amacotech Foods.</li>
                    <li>• Exclusive distribution rights within assigned territories.</li>
                    <li>• Potential for volume-based discounts and incentives.</li>
                    <li>• Promotional support and new-bottle brand activation.</li>
                    <li>• Backing of the Amacotech Global Enterprise Network Ltd brand.</li>
                  </ul>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Obligations &amp; Terms</h2>
                  <ul className="mt-4 grid gap-3 text-sm leading-7 text-muted sm:grid-cols-2">
                    <li>• Promote and distribute Amacotech Akwa Palm Oil in a professional manner.</li>
                    <li>• Comply with all relevant laws governing food distribution in Nigeria.</li>
                    <li>• Not engage in the sale of counterfeit or adulterated versions of the product.</li>
                    <li>• Provide periodic sales reports to the Company upon request.</li>
                    <li>• All payments made in full before delivery, or part payment of not less than 70% if agreed.</li>
                    <li>• Orders placed in writing are processed within 7–14 business days.</li>
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href="https://wa.me/+2348076465550" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                      Enquire via WhatsApp
                    </a>
                    <a href="https://amacotechglobal.com/distributorship-terms.php" className="btn btn-primary">
                      Review Terms and Apply
                    </a>
                    <Link href="/contact" className="btn btn-ghost border border-brand text-brand">
                      Contact Us
                    </Link>
                  </div>
                </section>
              </div>
            ) : null}
            {slug === "news" ? (
              <div className="mt-10 grid gap-8 text-left">
                <section className="rounded-2xl bg-surface p-6 sm:p-8">
                  <p className="section-kicker">News &amp; Updates</p>
                  <h2 className="mt-2 text-2xl font-black text-brand">Read some of our Recent News</h2>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    Follow Amacotech news, announcements, project stories, and practical insights
                    from technology, research, security, and industry.
                  </p>
                </section>

                <div className="grid gap-7">
                  <article className="overflow-hidden rounded-2xl glass-panel shadow-xl">
                    <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
                      <div className="relative aspect-[2.05] lg:aspect-auto">
                        <Image src="/assets/food processing.jpeg" alt="Hacker Tried to Poison Water Treatment Plan" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                      </div>
                      <div className="p-6 sm:p-8">
                        <p className="inline-flex rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand-strong">
                          Sat, 19-Jun-2021
                        </p>
                        <h3 className="mt-4 text-xl font-black leading-tight sm:text-2xl">
                          Hacker Tried to Poison Water Treatment Plan That Serves San Francisco Bay Area in US: Report
                        </h3>
                        <p className="mt-2 text-xs text-muted">By NBC News</p>
                        <p className="mt-4 text-sm leading-7 text-muted">
                          A hacker had accessed a water treatment plant in the San Francisco Bay Area in
                          January and deleted programs that were used to treat drinking water, the US
                          media reported. In the latest cyberattack to come to light on an American
                          facility, the hacker used the username and password of a former employee to log
                          into the system and altered the settings.
                        </p>
                        <p className="mt-4 text-sm leading-7 text-muted">
                          The security breach was detected the next day, and the California facility
                          changed the protocols and reinstalled the programs. The hacker, whose name and
                          motives are yet unknown, tried to poison the water of an area close to Silicon
                          Valley, the global centre of high technology and software innovations.
                        </p>
                      </div>
                    </div>
                  </article>

                  <article className="overflow-hidden rounded-2xl glass-panel shadow-xl">
                    <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
                      <div className="relative aspect-[2.05] lg:aspect-auto">
                        <Image src="/assets/publication.jpg" alt="Second Round Of Grant Funding Awarded To Researchers" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                      </div>
                      <div className="p-6 sm:p-8">
                        <p className="inline-flex rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand-strong">
                          Fri, 18-Jun-2021
                        </p>
                        <h3 className="mt-4 text-xl font-black leading-tight sm:text-2xl">
                          Second Round Of Grant Funding Awarded To Researchers Studying The Future Of The Internet
                        </h3>
                        <p className="mt-2 text-xs text-muted">By Mabel Gunda</p>
                        <p className="mt-4 text-sm leading-7 text-muted">
                          From the environment to the economy, the Internet is reshaping several sectors
                          of our society. What might future patterns of disruption look like? How will
                          these changes affect all of us? At the Internet Society Foundation, we believe
                          the answers to these questions and many others can be found in research.
                        </p>
                        <p className="mt-4 text-sm leading-7 text-muted">
                          The second cohort of research grant recipients will examine important issues
                          around the Internet&apos;s relationship to society — such as the impact of
                          climate change on Internet infrastructure, the role of blockchain economics in
                          the Internet economy, how best to advance climate justice, and more.
                        </p>
                      </div>
                    </div>
                  </article>
                </div>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
                    <div>
                      <h2 className="text-2xl font-black text-brand">Follow Amacotech News</h2>
                      <p className="mt-3 text-sm leading-7 text-muted">
                        Stay updated with our latest announcements, projects, and practical insights.
                        New reports and publications will be published here as they are approved for release.
                      </p>
                    </div>
                    <Link href="/contact" className="btn btn-primary">
                      Contact Us
                    </Link>
                  </div>
                </section>
              </div>
            ) : null}
          </Container>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
