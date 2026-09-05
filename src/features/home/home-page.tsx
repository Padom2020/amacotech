"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { Container } from "@/components/ui/container";
import { galleryItems } from "@/config/gallery-items";

const heroSlides = [
  { title: "FOOD PROCESSING", image: "/assets/AIBES FOOD PROCESSING 4.png", link: "/food-production-processing" },
  { title: "ICT & MULTIMEDIA", image: "/assets/ict_mult.jpeg", link: "/ict-multimedia" },
  { title: "CAREER EDUCATION", image: "/assets/career_education.jpg", link: "/career-education" },
  { title: "TRAINING", image: "/assets/training.jpg", link: "/trainings" },
  { title: "PUBLICATIONS", image: "/assets/publication.jpg", link: "/publications" },
  { title: "LIGHTING & EVENTS", image: "/assets/light_and_event.jpeg", link: "/stage-lighting-events" },
];

const domains = [
  { title: "Food Production & Processing", description: "Fresh farm produce, palm oil, honey, and packaging.", image: "/assets/AIBES FOOD PROCESSING 4.png", link: "/food-production-processing" },
  { title: "ICT & Multimedia", description: "Stage media, production technology, and digital systems.", image: "/assets/ict_mult.jpeg", link: "/ict-multimedia" },
  { title: "Career Education", description: "Practical learning, talks, and human capacity training.", image: "/assets/career_education.jpg", link: "/career-education" },
  { title: "Trainings", description: "Hands-on programs for young people and professionals.", image: "/assets/training.jpg", link: "/trainings" },
  { title: "Research & Publication", description: "Knowledge products, books, reports, and field research.", image: "/assets/publication.jpg", link: "#publications" },
  { title: "Stage Lighting & Event", description: "Lighting fixtures, rentals, repairs, and event execution.", image: "/assets/light_and_event.jpeg", link: "/stage-lighting-events" },
];

const products = [
  { name: "CHOOSING A CAREER: SCIENCES", price: "₦1,800.00", image: "/assets/choosing a career latest editions.jpeg" },
  { name: "CHOOSING A CAREER: ARTS", price: "₦1,300.00", image: "/assets/choosing a career latest editions.jpeg" },
  { name: "5 Litres Akwa Palm Oil", price: "₦6,700.00", image: "/assets/AmacotechPalmOil2.jpg" },
  { name: "3.5 Litres Akwa Palm Oil", price: "₦4,900.00", image: "/assets/AmacotechPalmOil1.jpg" },
  { name: "2 Litres Akwa Palm Oil", price: "₦3,000.00", image: "/assets/AmacotechPalmOil3.jpg" },
  { name: "Amacotech Natural Honey", price: "₦1,850.00", image: "/assets/AmacotechHoney1.jpg" },
  { name: "Vp L200 Outdoor LED Wall Washer", price: "₦0.00", image: "/assets/light_and_event.jpeg" },
  { name: "280W Beam & Spot Gobo MH", price: "₦0.00", image: "/assets/light_and_event.jpeg" },
  { name: "LED Wash 36 Eyes Zoom", price: "₦0.00", image: "/assets/light_and_event.jpeg" },
  { name: "Beam 230", price: "₦0.00", image: "/assets/light_and_event.jpeg" },
];

const shopCategories = [
  { name: "Food", detail: "Edible oil, natural honey, and food products" },
  { name: "Electronics", detail: "Stage lighting fixtures and accessories" },
  { name: "Moving Heads", detail: "Stage-lighting subcategory — 280W beam & spot gobo, 17r beam spot wash 3in1, Beam 230" },
  { name: "Non-moving Heads", detail: "Stage-lighting subcategory — LED wall washers and wash fixtures" },
];

const projects = [
  { title: "Transform Events With Colourful Portal Floor", description: "Outdoor event ambience and crowd-flow setup.", image: "/assets/events.jpg" },
  { title: "Read Electronic Schematic Diagrams", description: "Practical electronics training and repair literacy.", image: "/assets/repair.jpg" },
  { title: "Design, Programme & Repair Lighting Fixtures", description: "Stage lighting diagnostics, repair, and deployment.", image: "/assets/ict_mult.jpeg" },
];

const team = [
  {
    name: "Anthony Akpan",
    role: "Managing Partner / Stage Lighting Technician",
    image: "/assets/AIBES MD.jpg",
    imagePosition: "center 32%",
  },
  {
    name: "Amacotech Team",
    role: "Brand ambassadors",
    image: "/assets/AIBES TEAM 1.jpg",
    imagePosition: "center",
  },
  {
    name: "Amacotech Family",
    role: "Trainees and supporters",
    image: "/assets/AIBES GROUP 1.jpg",
    imagePosition: "center",
  },
];

const testimonials = [
  {
    text: "AMACOTECH career education has helped students and youths to build determination, honesty and self-discipline towards a healthy and fulfilling career lifestyle.",
    author: "Sr. Felicia Gyang",
    role: "Religious at O.L.A.",
  },
  {
    text: "'Choosing a career: A professional guide' is an invaluable handbook for schools. I have had cause to refer to it often especially when directing and guiding students on possible career paths.",
    author: "Rev. Sr. Mary Frances O.",
    role: "Principal, Regina Caeli Secondary School, Ibadan",
  },
  {
    text: "Amacotech Akwa palm oil is a very good oil which I have used for my cooking and frying. They love the palm oil such that they even bring me more customers.",
    author: "Mrs Mary Jonathan KYARI",
    role: "Dealer at Kaduna State",
  },
  {
    text: "I am one of the distributors of Amacotech Akwa Palm oil. I have used it and made a lot of sales from it. The oil does not have any colouring agents in it.",
    author: "Mummy AYO",
    role: "Dealer at UI 2nd Gate",
  },
  {
    text: "Amacotech Akwa palm oil is natural; no fuming, and no staining. It is just the best.",
    author: "Mrs CEO",
    role: "Zooma Supermarket",
  },
  {
    text: "My wife cannot cook soup or beans without using Amacotech Akwa palm oil. She must notify me two weeks before the oil finishes. The oil is so nice and tastes very natural.",
    author: "Mr Wale",
    role: "Sound Engineer at AEC",
  },
];

function SectionHeading({
  eyebrow,
  title,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? <p className="section-kicker">{eyebrow}</p> : null}
      <h2 className="mt-2 text-3xl font-black tracking-tight text-brand sm:text-4xl">
        {title}
      </h2>
      <div className={center ? "mx-auto mt-3 h-1 w-16 rounded-full bg-accent" : "mt-3 h-1 w-16 rounded-full bg-accent"} />
    </div>
  );
}

function HeroMast() {
  return (
    <section className="hero-mast">
      <Container className="relative">
        <div className="hero-content">
          <p className="section-kicker">Amacotech Integrated Business and Event Services</p>
          <h1 className="mt-4 font-black gradient-text">Next Level Digital Agency</h1>
          <p className="mt-6 text-lg text-muted max-w-xl">
            We help businesses bring products to life through design, multimedia, and practical services.
          </p>
          <a href="/about" className="mt-8 hero-cta inline-block">
            Get Started
          </a>
        </div>

        <div className="hero-card">
          <div className="hero-badge">Set your thoughts to explore new world</div>
          <div className="hero-figure">
            <Image src={heroSlides[0].image} alt={heroSlides[0].title} fill className="object-cover" />
          </div>
        </div>
      </Container>
    </section>
  );
}

function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-[500px] overflow-hidden bg-black sm:h-[560px]">
      {heroSlides.map((slide, i) => (
        <div
          key={slide.title}
          className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            sizes="100vw"
            loading={i === 0 ? "eager" : "lazy"}
            className="object-cover"
            priority={i === 0}
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
      ))}

      <Container className="relative flex h-full items-center justify-center py-20 text-center">
        <div className="max-w-3xl text-white">
          <p className="section-kicker text-brand">Amacotech Integrated Business and Event Services</p>
          <h1 className="mt-5 text-5xl font-black uppercase leading-none sm:text-7xl">
            Amacotech
            <span className="block text-white">{heroSlides[current].title}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-white/82">
            We harmonize skilled and experienced human capital with dependable services across events,
            multimedia, food production, training, research, and career education.
          </p>
          <a href={heroSlides[current].link} className="mt-8 btn btn-primary">Learn more</a>
        </div>
      </Container>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {heroSlides.map((slide, i) => (
          <button
            key={slide.title}
            onClick={() => setCurrent(i)}
            className={`size-3 rounded-full transition-colors ${i === current ? "bg-brand" : "bg-white/20"}`}
            aria-label={`Go to ${slide.title}`}
          />
        ))}
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <main id="main-content" className="flex-1 overflow-hidden">
      <HeroSlider />

      <section id="about" className="bg-background py-20">
        <Container className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand/20 to-accent/20" />
            <div className="relative overflow-hidden rounded-3xl">
              <Image
                src="/assets/AIBES MD.jpg"
                alt="Anthony Akpan - Managing Partner"
                width={600}
                height={700}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
          </div>
          <div>
            <div className="rounded-2xl bg-gradient-to-br from-brand to-brand-strong p-8">
              <p className="text-4xl font-black uppercase text-white">Welcome To</p>
              <h2 className="mt-3 text-xl font-bold uppercase leading-8 text-white">
                Amacotech Integrated Business and Event Services (AIBES) - The Home of Solutions
              </h2>
            </div>
            <p className="mt-8 text-sm leading-7 text-muted">
              At Amacotech Integrated Business and Event Services, we are committed to transforming
              the business landscape through innovation, expertise, and excellence. Our enterprise is
              built on the foundation of harmonizing skilled and experienced human capital to deliver
              tailored solutions that exceed expectations.
            </p>
            <div className="mt-6">
              <p className="text-sm font-bold text-brand">What We Offer:</p>
              <ul className="mt-3 grid gap-2 text-sm leading-7 text-muted">
                <li><strong className="text-foreground">Food Processing and Sustainability:</strong> Premium palm oil production, packaging, distribution, and sustainable oil palm biomass recycling practices.</li>
                <li><strong className="text-foreground">Career Education:</strong> Empowering individuals with professional guidance and resources for successful career paths.</li>
                <li><strong className="text-foreground">Stage Lighting and Multimedia:</strong> Expert maintenance, troubleshooting, and repairs for stage lighting and multimedia systems.</li>
                <li><strong className="text-foreground">Research and Publications:</strong> Cutting-edge research and impactful publications to drive knowledge and innovation.</li>
              </ul>
            </div>
            <p className="mt-6 text-sm leading-7 text-muted">
              Our products and services are designed with a global outlook to meet the demands of
              today&apos;s dynamic world. Whether you are looking for reliable solutions in food
              production, technical support for multimedia systems, or guidance in career development,
              we are here to provide unmatched value and satisfaction.
            </p>
            <p className="mt-6 text-sm font-semibold text-brand">Managing Partner</p>
            <p className="text-sm font-bold">Anthony A. Akpan</p>
            <a href="/about" className="mt-6 inline-flex text-sm font-bold text-brand underline underline-offset-4">
              Meet our stakeholders
            </a>
          </div>
        </Container>

        <Container className="mt-16 grid gap-10 md:grid-cols-2">
          <article>
            <h2 className="text-3xl font-black text-brand">Our Mission</h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              To consistently deliver satisfying and unparalleled services while producing naturally
              healthy, fresh, affordable, and sustainable palm oil and other food products for homes
              locally and internationally.
            </p>
          </article>
          <article>
            <h2 className="text-3xl font-black text-brand">Our Goal</h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              To harness individual skills, expertise, and experiences, combining them into a unified
              effort that achieves excellence, delivers quality services, and ensures client satisfaction.
            </p>
          </article>
        </Container>
      </section>

      <section id="career" className="bg-surface py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="relative aspect-[1.3] overflow-hidden rounded-2xl shadow-xl">
            <Image src="/assets/OPICC1.jpg" alt="Career education advocacy session" fill sizes="(min-width: 1024px) 40vw, 100vw" loading="lazy" className="object-cover" />
          </div>
          <div id="career-ed">
            <SectionHeading eyebrow="Career Education" title="Building fulfilled career owners" center={false} />
            <p className="mt-5 text-sm leading-7 text-muted">
              We empower individuals to bridge the gap between academic success and life success,
              becoming informed, impactful, and fulfilled career owners capable of creating stronger
              societies and building a better humanity.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              Our work centres on structured career education advocacy, mentorship, and empowerment.
            </p>
            <a href="/weandhumanity" className="mt-7 inline-flex btn btn-primary">
              Explore WEandHUMANITY
            </a>
          </div>
        </Container>
      </section>

      <section id="services" className="bg-surface py-20">
        <Container>
          <SectionHeading title="Our Key Domains" />
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {domains.map((domain) => (
              <article
                key={domain.title}
                className="group glass-panel rounded-2xl p-5 transition-all hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(24,166,58,0.15)]"
              >
                <div className="relative aspect-[1.45] overflow-hidden rounded-xl border-2 border-white/10">
                  <Image
                    src={domain.image}
                    alt={domain.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-5 text-center text-lg font-black uppercase">{domain.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-center text-sm leading-6 text-muted">{domain.description}</p>
                <div className="mt-5 text-center">
                  <a className="btn btn-primary" href={domain.link}>Know More</a>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-background py-20">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-black uppercase">Brand Overview</h2>
            <p className="mt-5 text-sm leading-7 text-muted">
              <strong className="text-foreground">AMACOTECH AKWA PALM OIL</strong> is a pure, natural,
              and unrefined indigenous and international brand, proudly produced and packaged by
              AMACOTECH INTEGRATED BUSINESS AND EVENT SERVICES. This product is sustainably sourced,
              free from additives and colorants, and processed under hygienic conditions to ensure it
              remains safe, natural, healthy, and ideal for every home that values good health.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              Thousands trust <strong className="text-foreground">AMACOTECH AKWA PALM OIL</strong> for
              its unbeatable taste, superior quality, affordability, and 100% value for money. Moreover,
              the product is <strong className="text-foreground">NAFDAC-certified</strong>, offering
              consumers confidence in its safety and quality standards.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a href="#subscription" className="btn btn-primary">Become A Subscriber</a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-brand/20 to-accent/20" />
            <div className="relative overflow-hidden rounded-2xl">
              <Image
                src="/assets/advert-2.jpeg"
                alt="Amacotech Akwa Palm Oil - NAFDAC Approved"
                width={600}
                height={700}
                className="h-auto w-full object-cover"
              />
            </div>
            <a href="#contact" className="btn btn-primary relative z-10 mt-4">Become Our Distributor Partner</a>
          </div>
        </Container>
      </section>

      <section id="shop" className="bg-surface py-20">
        <Container>
          <SectionHeading eyebrow="Check Out Some of Our Products" title="Our Shop" />
          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {shopCategories.map((category) => (
              <div key={category.name} className="glass-panel rounded-xl p-4">
                <h3 className="font-bold text-brand">{category.name}</h3>
                <p className="mt-1 text-xs leading-5 text-muted">{category.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {products.map((product) => (
              <article key={product.name} className="glass-panel rounded-2xl p-4 text-center">
                <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-xl bg-surface">
                  <Image src={product.image} alt={product.name} fill sizes="(min-width: 1024px) 18vw, (min-width: 640px) 33vw, 100vw" loading="lazy" className="object-cover" />
                </div>
                <h3 className="mt-4 text-sm font-bold leading-tight">{product.name}</h3>
                <p className="mt-2 text-lg font-black text-accent">{product.price}</p>
                <a
                  href="/shop"
                  className="mt-2 inline-block text-xs text-brand font-semibold"
                >
                  Click to order
                </a>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a href="/shop" className="btn btn-primary">Discover more products</a>
          </div>
        </Container>
      </section>

      <section id="publications" className="bg-surface py-20">
        <Container>
          <SectionHeading eyebrow="Our Books & Publications" title="Publications" />
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <article className="overflow-hidden rounded-2xl glass-panel shadow-xl">
              <div className="grid sm:grid-cols-[0.7fr_1.3fr]">
                <div className="relative min-h-72 bg-gradient-to-br from-brand/20 to-accent/20">
                  <Image
                    src="/assets/The Trinity of love book.jpeg"
                    alt="The Trinity of Love by Anthony Alphonsus Akpan"
                    fill
                    sizes="(min-width: 640px) 35vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <p className="section-kicker">Featured Book</p>
                  <h3 className="mt-2 text-2xl font-black text-brand">The Trinity of Love</h3>
                  <p className="mt-4 text-base font-bold text-foreground">Love Is an A.C.T.</p>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Love is an ACT. Love Actively, Love Consciously, Love Totally. That&apos;s what
                    it truly means when The Trinity of Love says: &ldquo;It takes three to love.&rdquo;
                    Because love isn&apos;t passive emotion, it&apos;s active participation. And when
                    God, yourself, and others are part of that ACT, love becomes ENOUGH.
                  </p>
                  <p className="mt-4 text-xs italic leading-6 text-muted">
                    Culled from The Trinity of Love by Anthony Alphonsus Akpan, Founder,
                    WEandHUMANITY Career Education Advocacy and Empowerment Initiative.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href="https://selar.com/u73714" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                      Available on Selar
                    </a>
                    <a href="tel:+2348076465550" className="rounded-full border border-brand px-6 py-2.5 text-xs font-bold text-brand">
                      Bulk Orders &amp; Enquiries
                    </a>
                  </div>
                </div>
              </div>
            </article>

            <article className="overflow-hidden rounded-2xl glass-panel shadow-xl">
              <div className="grid sm:grid-cols-[0.7fr_1.3fr]">
                <div className="relative min-h-72 bg-brand-soft">
                  <Image
                    src="/assets/choosing a career book.jpeg"
                    alt="Choosing a Career: A Professional Guide"
                    fill
                    sizes="(min-width: 640px) 35vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <p className="section-kicker">Career Guide</p>
                  <h3 className="mt-2 text-2xl font-black text-brand">Choosing a Career</h3>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    A professional guide that helps students, parents, teachers, and mentors navigate
                    career decisions with clarity, confidence, and competence. Categorized into Arts,
                    Sciences, and Commercial, it is an invaluable handbook for career counselling in
                    schools and beyond.
                  </p>
                  <p className="mt-4 text-sm italic leading-7 text-muted">
                    Engage with this book series to make informed decisions, become fulfilled career
                    owners, and contribute meaningfully to society.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href="https://selar.com/5799f1" target="_blank" rel="noopener noreferrer" className="rounded-full bg-gradient-to-r from-brand to-brand-strong px-6 py-2.5 text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(24,166,58,0.4)]">
                      Buy on Selar
                    </a>
                    <a href="tel:+2348076465550" className="rounded-full border border-brand px-6 py-2.5 text-xs font-bold text-brand">
                      Call or WhatsApp us
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </div>
          <div className="mt-10 rounded-2xl bg-brand-soft p-6 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <h3 className="text-xl font-black text-brand">Become an Ambassador</h3>
                <p className="mt-2 text-sm leading-7 text-muted">
                  Promote our books, earn income, and inspire others. Join the movement to build a
                  generation of fulfilled career owners and love-driven changemakers.
                </p>
              </div>
              <a href="https://selar.com/u73714" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Explore Our Publications
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section id="partners" className="bg-background py-20">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-4xl font-black">Our Partners</h2>
            <p className="mt-4 text-lg font-semibold text-brand">
              The African Event Company(AEC), GA Event Company, ETC Electronics ...
            </p>
            <p className="mt-5 text-sm leading-7 text-muted">
              To meet our goals is to meet our clients needs. Amacotech partners with global, goal
              and result-oriented companies, Governmental and NGOs to actualize its objectives of
              serving her clients and meeting their needs.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              We partner with The African Event Company(AEC), GA Event Company, ETC Electronics, USA,
              Pea Soup, UK, amongst others to give our clients the best services and products in the
              area of multimedia, lighting, stage management and events.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              We partner with United Human Services Center (UHSC), Chicago, USA amongst others to give
              you quality services and products in the area of food and agriculture. We partner with
              Educare Trust, Nigeria to empower youths and students across Nigeria, Africa and beyond
              via Career Education.
            </p>
            <a
              href="tel:+2348076465550"
              className="neo-card mt-8 inline-flex rounded-2xl bg-brand px-7 py-5 text-2xl font-black text-white transition-all hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(24,166,58,0.3)]"
            >
              (+234) 8076465550
            </a>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-brand/20 to-accent/20" />
            <div className="relative overflow-hidden rounded-2xl">
              <Image
                src="/assets/advert-3.jpeg"
                alt="Amacotech Akwa Palm Oil - Our Partners"
                width={600}
                height={700}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20">
        <Container>
          <SectionHeading title="Check Out Other Partners" />
          <div className="mt-12 grid gap-7 lg:grid-cols-[1.4fr_0.8fr_0.8fr] lg:items-center">
            <div className="relative aspect-[1.75] overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="/assets/tactical.jpeg"
                alt="Tactica Concepts Limited - Career Education Partner"
                fill
                className="object-cover object-top"
              />
            </div>
            <blockquote className="glass-panel rounded-2xl p-7 text-sm leading-7 text-muted">
              We at Tactica Concepts Ltd in partnership with Educare Trust, Nigeria, are currently
              running a Zero Naira (free) Career Seminars for all private and government owned
              secondary schools on the topic &ldquo;Good Career Choice Campaign&rdquo;
            </blockquote>
            <blockquote className="glass-panel rounded-2xl p-7 text-sm leading-7 text-muted">
              One Way to know that you&apos;re in a wrong CAREER PATH is when TIME becomes the
              parameter for measuring your PERFORMANCE rather than RESULTS.
              <strong className="mt-3 block text-foreground">— Anthony A. A.</strong>
            </blockquote>
          </div>
        </Container>
      </section>

      <section id="projects" className="bg-surface py-20">
        <Container>
          <SectionHeading eyebrow="Some of our popular projects" title="Check Out Our Popular Projects" />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {projects.map((project) => (
              <article key={project.title}>
                <div className="relative aspect-[1.55] overflow-hidden rounded-xl">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-4 text-base font-black">{project.title}</h3>
                <p className="mt-2 text-sm text-muted">{project.description}</p>
                <a className="mt-4 inline-flex rounded-md bg-brand px-4 py-2 text-xs font-bold text-white" href="#contact">
                  Read More ...
                </a>
              </article>
            ))}
          </div>
          <div className="mt-16">
            <SectionHeading eyebrow="Check some of our ongoing projects" title="Ongoing Projects" />
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { image: "/assets/events.jpg", alt: "Ongoing event setup project" },
              { image: "/assets/light_and_event.jpeg", alt: "Ongoing lighting installation" },
              { image: "/assets/training.jpg", alt: "Ongoing training program" },
              { image: "/assets/career_education.jpg", alt: "Ongoing career education initiative" },
            ].map((project) => (
              <div key={project.alt} className="relative aspect-[1.45] overflow-hidden rounded-xl">
                <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    className="object-cover"
                  />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="news" className="bg-surface py-20">
        <Container>
          <SectionHeading eyebrow="Read our news and updates" title="Recent News" />
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {[
              { title: "Hacker Tried to Poison Water Treatment Plan That Serves San Francisco Bay Area in US: Report", date: "Sat, 19-Jun-2021", author: "NBC News", image: "/assets/food processing.jpeg" },
              { title: "Second Round Of Grant Funding Awarded To Researchers Studying The Future Of The Internet", date: "Fri, 18-Jun-2021", author: "Mabel Gunda", image: "/assets/publication.jpg" },
            ].map((news) => (
              <article key={news.title} className="overflow-hidden rounded-2xl glass-panel shadow-xl">
                <div className="relative aspect-[2.05]">
                  <Image
                    src={news.image}
                    alt={news.title}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    loading="lazy"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="inline-flex rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand-strong">
                    {news.date}
                  </p>
                  <h3 className="mt-4 text-xl font-black leading-tight">{news.title}</h3>
                  <p className="mt-2 text-xs text-muted">By {news.author}</p>
                  <a className="mt-4 inline-flex text-sm font-semibold text-brand" href="#news">
                    Read More
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-background py-20">
        <Container>
          <SectionHeading eyebrow="Amacotech recent publicity" title="Recent Video" />
          <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-7 text-muted">
            @ AMACOTECH LIGHTING CLINIQUE, WE MAINTAIN, REPAIR, SERVICE, DESIGN, PROGRAM, CONTROL,
            TRAIN AND RESTORE STAGE LIGHTING FIXTURES TO 100% WORKING CONDITION
          </p>
          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {[
              { url: "https://www.youtube.com/embed/xnPy_tTj5qo", title: "Amacotech Lighting Clinic" },
              { url: "https://www.youtube.com/embed/1z43ClUjlvk", title: "Amacotech Publicity" },
              { url: "https://www.youtube.com/embed/tublLgelGbY", title: "Amacotech Brand Video" },
            ].map((video) => (
              <article key={video.url} className="overflow-hidden rounded-2xl glass-panel shadow-lg">
                <div className="relative aspect-video">
                  <iframe
                    src={video.url}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full border-0"
                  />
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="stakeholders" className="bg-surface py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
          <div>
            <SectionHeading title="Our Leadership & Stakeholders" center={false} />
            <p className="mt-5 text-sm leading-7 text-muted">
              AIBES&apos; team constitutes experts in different fields who are guided by the
              principle of excellence
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {team.map((member) => (
              <article key={member.name} className="glass-panel rounded-2xl p-3 shadow-lg">
                <div className="relative aspect-[1.45] overflow-hidden rounded-xl">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(min-width: 768px) 33vw, 90vw"
                    className="object-cover"
                    style={{ objectPosition: member.imagePosition }}
                  />
                </div>
                <h3 className="mt-4 font-bold">{member.name}</h3>
                <p className="text-sm text-muted">{member.role}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-background py-20">
        <Container>
          <SectionHeading eyebrow="Check out what some of our customers/clients say" title="What Customers/Clients Say" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote key={t.author} className="glass-panel rounded-2xl p-6">
                <p className="text-sm leading-7 text-muted italic">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-4 border-t border-surface-strong pt-4">
                  <strong className="block text-sm text-foreground">{t.author}</strong>
                  <span className="text-xs text-muted">{t.role}</span>
                </div>
              </blockquote>
            ))}
          </div>
        </Container>
      </section>

      <section id="gallery" className="bg-surface py-20">
        <Container className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
          <div>
            <SectionHeading title="Amacotech Gallery" center={false} />
            <p className="mt-5 text-sm leading-7 text-muted">
              AIBES is a customer-oriented enterprise. As an integrated business, it provides various
              services to various sectors of the society through rigorous and progressive research
              programmes that are in line with local and international demands based on the dynamic
              nature and supercomplexity of the labour market.
            </p>
            <a className="mt-6 inline-flex rounded-md bg-brand px-5 py-3 text-sm font-bold text-white" href="/gallery">
              Explore Our Gallery
            </a>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {galleryItems.slice(0, 4).map((item) => (
              <div
                key={item.image}
                className="relative aspect-[1.25] overflow-hidden rounded-2xl"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
