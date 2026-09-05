import Image from "next/image";
import Link from "next/link";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Container } from "@/components/ui/container";
import { galleryItems } from "@/config/gallery-items";
import { ContactForm } from "@/features/site/contact-form";

const pages = {
  about: { title: "About Amacotech", image: "/assets/AIBES MD.jpg", intro: "Amacotech Integrated Business and Event Services (AIBES) — The Home of Solutions — brings skilled people, practical solutions, and a commitment to excellence together.", details: "" },
  career: { title: "Career", image: "/assets/OPICC1.jpg", intro: "We help people bridge the gap between academic success and life success.", details: "Through structured career education advocacy, mentorship, and empowerment, we support informed, impactful, and fulfilled career owners who can build stronger societies. Explore the WEandHUMANITY initiative, our Good Career Choice Campaign, and the Choosing a Career book series below." },
  partners: { title: "Our Partners", image: "/assets/tactical.jpeg", intro: "We work with organisations and communities to deliver meaningful results.", details: "Amacotech partners with global, goal and result-oriented companies, governmental agencies and NGOs to actualize its objectives of serving our clients and meeting their needs. Meet our general partners and partner organisations below." },
  subscription: { title: "Subscription", image: "/assets/sub-plan (1).jpeg", intro: "Invest in palm oil, earn structured profits, and secure your financial future.", details: "Buy palm oil at discounted rates, choose between self-selling or passive investment, and grow your returns with full transparency. Explore our packages and subscribe below." },
  gallery: { title: "Amacotech Gallery", image: "/assets/AIBES GROUP 1.jpg", intro: "Explore moments from our products, programmes, partnerships, and communities.", details: "" },
  contact: { title: "Contact Us", image: "/assets/Brand ambassadors 1.jpg", intro: "Talk to Amacotech about products, services, training, partnerships, or career education.", details: "Phone: (+234) 8076465550. Email: info@amacotechaibes.com. Visit us at No 6a/3051 Adeboye House, Sango-Eleyele express Road, Alabama bus stop, Ibadan, Oyo State, Nigeria." },
  news: { title: "News & Updates", image: "/assets/publication.jpg", intro: "Follow Amacotech news, announcements, project stories, and practical insights.", details: "Read our news and updates — from technology and research to security and industry reports." },
  "food-production-processing": { title: "Food Production & Processing", image: "/assets/AIBES FOOD PROCESSING 4.png", intro: "Natural food products, responsible processing, and sustainable value creation.", details: "From premium honey and Akwa Palm Oil to responsible production practices, our food unit delivers natural, healthy, and sustainable products for homes and industry." },
  "ict-multimedia": { title: "ICT & Multimedia", image: "/assets/ict_mult.jpeg", intro: "Practical ICT, multimedia, and technical production solutions.", details: "Our ICT and multimedia unit takes you through an array of soft and hard skills under experienced mentoring, equipping candidates with the knowledge and skills the modern labour market requires." },
  "career-education": { title: "Career Education", image: "/assets/career_education.jpg", intro: "Career education advocacy, mentorship, and empowerment for life beyond academic achievement.", details: "The WEandHUMANITY Career Education Advocacy and Empowerment Initiative equips students and youths across Africa and beyond with the tools to become true career owners." },
  trainings: { title: "Trainings", image: "/assets/training.jpg", intro: "Hands-on learning programmes for people, teams, and communities.", details: "Amacotech delivers practical vocational and technical trainings in food processing, electronics, ICT, multimedia, stage lighting, French language, and music — equipping team members, workers, youths, and students with real-world skills." },
  publications: { title: "Publications", image: "/assets/publication.jpg", intro: "Research, guides, and knowledge resources designed for practical impact.", details: "Explore our published books and resources, including The Trinity of Love and the Choosing a Career series." },
  "stage-lighting-events": { title: "Stage Lighting & Events", image: "/assets/light_and_event.jpeg", intro: "Stage lighting, event technical support, maintenance, repair, and production expertise.", details: "We maintain, repair, service, design, programme, control, and restore stage lighting fixtures to 100% working condition. Services include event rigging, stage management, lighting design and installation, and technical production support." },
  shop: { title: "Our Shop", image: "/assets/AmacotechPalmOil2.jpg", intro: "Explore Amacotech products across food, electronics, and stage-lighting solutions.", details: "Shop categories include Food — edible oil and natural honey; Electronics — stage lighting fixtures; and specialist lighting ranges such as moving heads and non-moving heads. Order via WhatsApp at (+234) 8076465550 or browse our online shop." },
  weandhumanity: { title: "WEandHUMANITY", image: "/assets/Trinity of LoveF.png", intro: "Career Education Advocacy and Empowerment Initiative", details: "The first edition of the ‘Read to Renew and Enrich Your Mind’ initiative — The Trinity of Love Book Review Competition — is organised by WEandHUMANITY." },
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
      <main className="flex-1">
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
            {slug === "gallery" ? (
              <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {galleryItems.map((item) => (
                  <div key={item.image} className="relative aspect-[1.25] overflow-hidden rounded-2xl shadow-lg">
                    <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                ))}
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
                        src="/assets/choosing a career book.jpeg"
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
                        src="/assets/choosing a career book.jpeg"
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
                      <Image src="/assets/AIBES MD.jpg" alt="Anthony A. Akpan — Managing Partner" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                    </div>
                    <div className="p-6 sm:p-8">
                      <p className="section-kicker">Leadership</p>
                      <h2 className="mt-2 text-3xl font-black text-brand">Anthony A. Akpan</h2>
                      <p className="mt-2 text-sm font-bold text-foreground">
                        Managing Partner / Stage Lighting Technician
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
                      <a href="/contact" className="mt-6 btn btn-primary">
                        Get in Touch
                      </a>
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
                    <a href="/" className="btn btn-primary">
                      Learn About Our Products
                    </a>
                    <a href="/partners" className="btn btn-ghost border border-brand text-brand">
                      Our Partners
                    </a>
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
                    We empower individuals to bridge the gap between academic success and life success,
                    becoming informed, impactful, and fulfilled career owners capable of creating
                    stronger societies and building a better humanity.
                  </p>
                  <p className="mt-4 text-sm leading-7 text-muted">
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
                      <Image src="/assets/OPICC1.jpg" alt="WEandHUMANITY career education advocacy session" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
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
                      <a href="/weandhumanity" className="mt-6 btn btn-primary">
                        Explore WEandHUMANITY
                      </a>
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
                  <a href="/contact" className="mt-6 btn btn-primary">
                    Invite Us to Your School
                  </a>
                </section>
                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Careers in Our Communities</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Moments from career education outreach with students, schools, and young people
                    across our communities.
                  </p>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      { image: "/assets/career regina ceali 1.jpg", alt: "Career education outreach with students" },
                      { image: "/assets/career school 1.jpg", alt: "Career education school group" },
                      { image: "/assets/Career st Anthony 1.jpg", alt: "Career education presentation at a school" },
                      { image: "/assets/career st colu,ba youths 1.jpg", alt: "Career education programme with young people" },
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
                        src="/assets/choosing a career book.jpeg"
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
                      <Image src="/assets/career_education.jpg" alt="WEandHUMANITY career education advocacy" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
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
                    <a href="/weandhumanity" className="btn btn-primary">
                      Explore WEandHUMANITY
                    </a>
                    <a href="/contact" className="btn btn-ghost border border-brand text-brand">
                      Contact Us
                    </a>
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
                      <Image src="/assets/AIBES FOOD PROCESSING 4.png" alt="Amacotech food production and processing" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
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
                        <li>• 5 litres – 6pcs per carton</li>
                        <li>• 3.5 litres – 6pcs per carton</li>
                        <li>• 3 litres – 6pcs per carton</li>
                        <li>• 2 litres – 6pcs per carton</li>
                        <li>• 1000ml – 16pcs per carton</li>
                        <li>• 750ml – 16pcs per carton</li>
                        <li>• 25 litres on demand</li>
                      </ul>
                    </div>
                    <div className="grid gap-4">
                      <div className="relative aspect-[1.4] overflow-hidden rounded-xl">
                        <Image src="/assets/AmacotechPalmOil2.jpg" alt="Amacotech Akwa Palm Oil" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                      </div>
                      <div className="relative aspect-[1.4] overflow-hidden rounded-xl">
                        <Image src="/assets/palm oil.jpg" alt="Palm oil production" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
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
                      <a href="/shop" className="btn btn-primary">
                        Visit Our Shop
                      </a>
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
                      <a href="/contact" className="mt-6 btn btn-primary">
                        Enquire About Training
                      </a>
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
                    { image: "/assets/stacking tomatoes 1.jpg", title: "Hands-On Practical Sessions" },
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
                  <a href="/contact" className="mt-6 btn btn-primary">
                    Enquire About Our Trainings
                  </a>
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
                    <a href="/shop" className="btn btn-primary">
                      Shop Lighting Fixtures
                    </a>
                    <a href="tel:+2348076465550" className="btn btn-ghost border border-brand text-brand">
                      Book Our Services
                    </a>
                  </div>
                </section>
              </div>
            ) : null}
            {slug === "partners" ? (
              <div className="mt-10 grid gap-8 text-left">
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

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Our General Partners</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    The people who help drive our products, services, and community programmes forward.
                  </p>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                      { image: "/assets/Oladejo.jpeg", name: "Oladejo Augustine Bimbola", role: "Sales Manager / General Partner", bio: "Engineer and entrepreneur in poultry farming for egg and meat production." },
                      { image: "/assets/Godwin akpan.jpg", name: "Godwin Akpan", role: "International Business Manager / General Partner", bio: "CEO, Community Farmers Multi-Purpose Cooperative Society Ltd / United Human Services Center, Illinois, Chicago, USA." },
                      { image: "/assets/dr patric uko.jpg", name: "Dr Patrick J. Uko", role: "Logistic Manager / General Partner", bio: "CEO, Credo farms MPCS, Oku-Abak, Abak, Akwa Ibom State." },
                      { image: "/assets/Bassey.jpg", name: "Mr Eugene Bassey", role: "ICT / Web Development Manager / General Partner", bio: "Overseeing Amacotech's ICT and web presence." },
                      { image: "/assets/eigbedion.jpeg", name: "Eigbedion Gregory", role: "Sales Manager / General Partner", bio: "Strategic Economist." },
                    ].map((partner) => (
                      <article key={partner.name} className="rounded-xl border border-white/10 p-3">
                        <div className="relative aspect-[1.1] overflow-hidden rounded-lg">
                          <Image src={partner.image} alt={partner.name} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                        </div>
                        <h3 className="mt-3 text-sm font-bold">{partner.name}</h3>
                        <p className="mt-1 text-xs font-semibold text-brand">{partner.role}</p>
                        <p className="mt-2 text-xs leading-6 text-muted">{partner.bio}</p>
                      </article>
                    ))}
                  </div>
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
                        <a href="/career" className="btn btn-primary">
                          Explore Career Education
                        </a>
                        <a href="/contact" className="btn btn-ghost border border-brand text-brand">
                          Partner With Us
                        </a>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            ) : null}
            {slug === "subscription" ? (
              <div className="mt-10 grid gap-8 text-left">
                <section className="rounded-2xl bg-surface p-6 sm:p-8">
                  <p className="section-kicker">Amacotech Akwa Palm Oil</p>
                  <h2 className="mt-2 text-2xl font-black text-brand">Why Invest in the Amacotech Subscription Plan?</h2>
                  <ul className="mt-5 grid gap-3 text-sm leading-7 text-muted sm:grid-cols-2">
                    <li>Buy palm oil at discounted rates and increase your profit margin.</li>
                    <li>Choose between self-selling or passive investment.</li>
                    <li>Earn 2% monthly interest on reinvested savings.</li>
                    <li>Track your investment with full transparency.</li>
                    <li>Backed by legal agreements and secure transactions.</li>
                  </ul>
                </section>

                <section className="overflow-hidden rounded-2xl glass-panel">
                  <div className="grid lg:grid-cols-[0.72fr_1.28fr]">
                    <div className="relative min-h-80 bg-gradient-to-br from-brand/20 to-accent/20">
                      <Image src="/assets/sub-plan (2).jpeg" alt="Amacotech Akwa Palm Oil subscription plan" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                    </div>
                    <div className="p-6 sm:p-8">
                      <p className="section-kicker">How It Works</p>
                      <h2 className="mt-2 text-3xl font-black text-brand">A Simple and Transparent Process</h2>
                      <ol className="mt-5 grid gap-3 text-sm leading-7 text-muted">
                        <li><strong className="text-foreground">Choose Your Subscription Package</strong> – Select a plan that fits your budget.</li>
                        <li><strong className="text-foreground">Make a Secure Payment</strong> – Complete your payment and receive confirmation.</li>
                        <li><strong className="text-foreground">Get Your Allocated Palm Oil</strong> – Your oil is stored and available for collection or resale.</li>
                        <li><strong className="text-foreground">Sell &amp; Earn</strong> – Sell the oil yourself or let Amacotech handle it.</li>
                        <li><strong className="text-foreground">Save &amp; Reinvest</strong> – Keep part of your earnings and earn 2% interest monthly.</li>
                        <li><strong className="text-foreground">Track Your Investment</strong> – Monitor transactions via our dashboard.</li>
                        <li><strong className="text-foreground">Enjoy Transparent Payouts</strong> – Receive monthly earnings securely.</li>
                      </ol>
                    </div>
                  </div>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Subscription Packages &amp; Benefits</h2>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    {[
                      { plan: "₦50,000", qty: "16L", discount: "₦15/L", profit: "₦800", roi: "₦3,750" },
                      { plan: "₦100,000", qty: "33L", discount: "₦15/L", profit: "₦1,650", roi: "₦7,575" },
                    ].map((pkg) => (
                      <article key={pkg.plan} className="rounded-xl border border-white/10 bg-surface p-6">
                        <p className="text-3xl font-black text-brand">{pkg.plan}</p>
                        <dl className="mt-4 grid gap-2 text-sm text-muted">
                          <div className="flex justify-between"><dt>Oil Quantity</dt><dd className="font-bold text-foreground">{pkg.qty}</dd></div>
                          <div className="flex justify-between"><dt>Discount</dt><dd className="font-bold text-foreground">{pkg.discount}</dd></div>
                          <div className="flex justify-between"><dt>Profit from Resale</dt><dd className="font-bold text-foreground">{pkg.profit}</dd></div>
                          <div className="flex justify-between"><dt>Total ROI</dt><dd className="font-bold text-foreground">{pkg.roi}</dd></div>
                        </dl>
                      </article>
                    ))}
                  </div>
                  <p className="mt-5 text-xs text-muted">
                    Investment packages can be upgraded anytime. Contact us for the full schedule and current availability.
                  </p>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Investment Security &amp; Protection</h2>
                  <ul className="mt-5 grid gap-3 text-sm leading-7 text-muted sm:grid-cols-2">
                    <li><strong className="text-foreground">Legal Agreements</strong> – Every investor signs a binding contract.</li>
                    <li><strong className="text-foreground">Trackable Transactions</strong> – View real-time earnings and reports.</li>
                    <li><strong className="text-foreground">Secure Payment System</strong> – All payments are processed safely.</li>
                    <li><strong className="text-foreground">Customer Support</strong> – Our team is always available to assist.</li>
                  </ul>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">What Our Investors Say</h2>
                  <div className="mt-6 grid gap-5 md:grid-cols-3">
                    <blockquote className="rounded-xl border-l-4 border-brand bg-surface p-5 text-sm leading-7 text-muted">
                      &ldquo;I made my first profit in just one month!&rdquo;
                      <footer className="mt-3 text-sm font-bold text-brand">— A. Johnson</footer>
                    </blockquote>
                    <blockquote className="rounded-xl border-l-4 border-brand bg-surface p-5 text-sm leading-7 text-muted">
                      &ldquo;Amacotech&apos;s resale option gave me stress-free earnings!&rdquo;
                      <footer className="mt-3 text-sm font-bold text-brand">— R. Emmanuel</footer>
                    </blockquote>
                    <blockquote className="rounded-xl border-l-4 border-brand bg-surface p-5 text-sm leading-7 text-muted">
                      &ldquo;This is the best investment decision I&apos;ve made!&rdquo;
                      <footer className="mt-3 text-sm font-bold text-brand">— C. Okechukwu</footer>
                    </blockquote>
                  </div>
                </section>

                <section className="overflow-hidden rounded-2xl glass-panel">
                  <div className="grid lg:grid-cols-[0.72fr_1.28fr]">
                    <div className="relative min-h-80 bg-gradient-to-br from-brand/20 to-accent/20">
                      <Image src="/assets/subsrciption form.jpeg" alt="Amacotech subscription form" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                    </div>
                    <div className="p-6 sm:p-8">
                      <p className="section-kicker">Get Started</p>
                      <h2 className="mt-2 text-3xl font-black text-brand">Subscribe Now</h2>
                      <p className="mt-4 text-sm leading-7 text-muted">
                        Complete our subscription form to start your investment journey. Kindly fill the
                        form — check the contact address for details. We welcome you to a smarter way of
                        buying, selling, and saving with AMACOTECH AKWA PALM OIL.
                      </p>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <a href="/contact" className="btn btn-primary">
                          Fill the Subscription Form
                        </a>
                        <a href="tel:+2348076465550" className="btn btn-ghost border border-brand text-brand">
                          (+234) 8076465550
                        </a>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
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
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      { name: "Food", detail: "Akwa Palm Oil and Natural Honey — edible oil and natural food products" },
                      { name: "Books", detail: "Career education, motivational, and leadership books" },
                      { name: "Stage Lighting Fixtures", detail: "Moving heads, non-moving heads, LED washers, and beam fixtures" },
                      { name: "Stage Lighting Spares", detail: "SMPS, lamp drivers, PCBs, stepper motors, encoders, lamps, and sensors" },
                    ].map((cat) => (
                      <div key={cat.name} className="rounded-xl border border-white/10 bg-surface p-4">
                        <h3 className="font-bold text-brand">{cat.name}</h3>
                        <p className="mt-1 text-xs leading-5 text-muted">{cat.detail}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="rounded-2xl glass-panel p-6 sm:p-8">
                  <h2 className="text-2xl font-black text-brand">Amacotech Akwa Palm Oil</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Produced and packaged fresh, certified by NAFDAC. Natural and healthy, without
                    colourants, rich in vitamins A and E with an unbeatable taste, price, and value for
                    your money. Sustainably sourced and processed under hygienic conditions.
                  </p>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                      { image: "/assets/AmacotechPalmOil2.jpg", name: "5 Litres Akwa Palm Oil", price: "₦6,700", detail: "6 pieces per carton" },
                      { image: "/assets/AmacotechPalmOil1.jpg", name: "3.5 Litres Akwa Palm Oil", price: "₦4,900", detail: "6 pieces per carton" },
                      { image: "/assets/AmacotechPalmOil4.jpg", name: "3 Litres Akwa Palm Oil", price: "₦4,500", detail: "6 pieces per carton" },
                      { image: "/assets/AmacotechPalmOil3.jpg", name: "2 Litres Akwa Palm Oil", price: "₦3,000", detail: "6 pieces per carton" },
                      { image: "/assets/amacotechAKWApalmOIL.jpg", name: "1 Litre Akwa Palm Oil", price: "₦1,420", detail: "16 pieces per carton" },
                      { image: "/assets/AmacotechPalmOil2.jpg", name: "750ml Akwa Palm Oil", price: "₦1,200", detail: "16 pieces per carton" },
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
                      { image: "/assets/AmacotechHoney1.jpg", name: "Amacotech Natural Honey (Large)", price: "₦1,850" },
                      { image: "/assets/AmacotechHoney2.jpg", name: "Amacotech Natural Honey (Small)", price: "₦1,200" },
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
                      { image: "/assets/choosing a career latest editions.jpeg", name: "Choosing a Career: Social Sciences", price: "₦1,300" },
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
                      <a href="/subscription" className="btn btn-ghost border border-brand text-brand">
                        Subscription Plans
                      </a>
                    </div>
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
                    <a href="/contact" className="btn btn-primary">
                      Contact Us
                    </a>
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
