import Image from "next/image";

import { Container } from "@/components/ui/container";

const referenceImage = "/assets/amacotech-reference.png";

const domains = [
  ["Food Production & Processing", "Fresh farm produce, palm oil, honey, and packaging.", "50% 32%"],
  ["ICT & Multimedia", "Stage media, production technology, and digital systems.", "50% 10%"],
  ["Career Education", "Practical learning, talks, and human capacity training.", "50% 34%"],
  ["Trainings", "Hands-on programs for young people and professionals.", "30% 39%"],
  ["Research & Publication", "Knowledge products, books, reports, and field research.", "50% 36%"],
  ["Stage Lighting & Event", "Lighting fixtures, rentals, repairs, and event execution.", "80% 36%"],
];

const products = [
  ["450ml Amacotech Natural Honey", "N1,850.00", "42% 44%"],
  ["1 Litre Amacotech Akwa Palm Oil", "N1,000.00", "82% 39%"],
  ["250ml Amacotech Natural Honey", "N1,250.00", "43% 44%"],
  ["3.5 Litres Amacotech Akwa Palm Oil", "N3,500.00", "78% 45%"],
];

const projects = [
  ["Transform Events With Colourful Portal Floor", "Outdoor event ambience and crowd-flow setup.", "30% 58%"],
  ["Read Electronic Schematic Diagrams", "Practical electronics training and repair literacy.", "50% 56%"],
  ["Design, Programme & Repair Lighting Fixtures", "Stage lighting diagnostics, repair, and deployment.", "80% 56%"],
];

const videos = [
  "Lighting clique maintenance and repairs with stage fixtures restored to working condition.",
  "Amacotech publicity report for honey, palm oil, and industrial use cases.",
  "Brand awareness video for customers and subscribers.",
];

const team = [
  ["Anthony Akpan", "Managing Partner / Stage Lighting Technician", "34% 18%"],
  ["Amacotech Team", "Brand ambassadors", "72% 17%"],
  ["Amacotech Family", "Trainees and supporters", "75% 70%"],
];

function ReferenceImage({
  alt,
  className,
  position = "50% 50%",
  priority = false,
}: {
  alt: string;
  className?: string;
  position?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={referenceImage}
      alt={alt}
      fill
      priority={priority}
      sizes="(min-width: 1024px) 33vw, 90vw"
      className={className}
      style={{ objectFit: "cover", objectPosition: position }}
    />
  );
}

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

export function HomePage() {
  return (
    <main id="main-content" className="flex-1 overflow-hidden">
      <section id="home" className="relative isolate min-h-[560px] bg-black">
        <ReferenceImage
          alt="Amacotech ICT and multimedia stage production"
          className="opacity-55"
          position="50% 8%"
          priority
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.82),rgba(0,0,0,0.22),rgba(0,0,0,0.72))]" />
        <Container className="relative flex min-h-[560px] items-center py-20">
          <div className="glass-panel liquid-card max-w-3xl p-7 text-white sm:p-10">
            <p className="section-kicker text-brand">Amacotech Integrated Business and Event Services</p>
            <h1 className="mt-5 text-5xl font-black uppercase leading-none sm:text-7xl">
              Amacotech
              <span className="block text-white">ICT & Multimedia</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/82">
              We harmonize skilled and experienced human capital with dependable services across events,
              multimedia, food production, training, research, and career education.
            </p>
            <a
              href="#about"
              className="mt-8 inline-flex min-h-12 items-center rounded-full bg-brand px-7 text-sm font-bold text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.35),0_8px_0_#0b6f27] transition-transform hover:-translate-y-0.5"
            >
              Know More
            </a>
          </div>
        </Container>
      </section>

      <section id="about" className="bg-background py-20">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative mx-auto aspect-[1.28] w-full max-w-lg">
            <div className="absolute inset-8 rounded-[2rem] bg-sky-300 shadow-[14px_14px_0_#16a34a]" />
            <div className="neo-card absolute inset-x-0 top-0 aspect-[1.45] overflow-hidden rounded-3xl bg-white">
              <ReferenceImage alt="Amacotech welcome portrait" position="36% 18%" />
            </div>
          </div>
          <div>
            <div className="glass-panel rounded-2xl bg-sky-300/80 p-7">
              <p className="text-3xl font-black uppercase text-white">Welcome To</p>
              <h2 className="mt-2 max-w-md text-xl font-bold uppercase leading-8 text-white">
                Amacotech Integrated Business and Event Services (AIBES)
              </h2>
            </div>
            <p className="mt-8 text-sm leading-7 text-muted">
              Amacotech welcomes you to the home of solutions. We are an integrated enterprise
              incorporated to revolutionize the world of business through harmonized skilled and
              experienced human capital.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              Our services are designed with a global mindset and a spirit of time. Contact us and
              we will give value for your money across multimedia, events, vocational training,
              personnel outsourcing, maintenance, repairs, and agriculture.
            </p>
            <p className="mt-6 text-sm font-semibold">Director: Anthony A. Akpan</p>
          </div>
        </Container>

        <Container className="mt-16 grid gap-10 md:grid-cols-2">
          <article>
            <h2 className="text-3xl font-black text-brand">Our Mission</h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              To consistently provide satisfying and unbeatable services, and produce naturally
              healthy, fresh, affordable and sustainable palm oil and other foods for all homes here
              and abroad.
            </p>
          </article>
          <article>
            <h2 className="text-3xl font-black text-brand">Our Goal</h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              To combine individual skills, expertise, and experiences into a whole that brings
              excellence, quality service, and client satisfaction.
            </p>
          </article>
        </Container>
      </section>

      <section id="services" className="bg-white py-20">
        <Container>
          <SectionHeading title="Our Key Domains" />
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {domains.map(([title, description, position]) => (
              <article
                key={title}
                className="group rounded-2xl border border-surface-strong bg-surface p-4 shadow-[0_18px_45px_rgba(15,23,42,0.08)] transition-transform hover:-translate-y-1"
              >
                <div className="relative aspect-[1.45] overflow-hidden rounded-xl border-2 border-white">
                  <ReferenceImage alt={title} position={position} />
                </div>
                <h3 className="mt-5 text-center text-lg font-black uppercase">{title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-center text-sm leading-6 text-muted">{description}</p>
                <div className="mt-5 text-center">
                  <a className="rounded-full bg-brand px-5 py-2 text-xs font-bold text-white" href="#contact">
                    Know More
                  </a>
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
              Amacotech Akwa Palm Oil is a pure and natural unrefined local and international brand
              produced and packaged by Amacotech Integrated Business and Event Services. The product
              is sustainable, natural, healthy, and produced in hygienic conditions.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              Thousands trust and enjoy cooking with Amacotech Akwa Palm Oil because it is
              healthy, price-friendly, and value-focused.
            </p>
          </div>
          <div className="relative aspect-[1.18]">
            <div className="absolute inset-6 rounded-3xl bg-sky-300" />
            <div className="neo-card absolute inset-0 overflow-hidden rounded-2xl bg-white">
              <ReferenceImage alt="Amacotech Akwa palm oil brand overview" position="80% 27%" />
            </div>
          </div>
        </Container>
      </section>

      <section id="shop" className="bg-surface py-20">
        <Container>
          <SectionHeading eyebrow="Check out some products" title="Our Shop" />
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {products.map(([title, price, position]) => (
              <article key={title} className="glass-panel rounded-2xl p-5 text-center">
                <div className="relative mx-auto aspect-[0.78] w-32 overflow-hidden rounded-xl bg-white">
                  <ReferenceImage alt={title} position={position} />
                </div>
                <h3 className="mt-5 text-base font-black uppercase">{title}</h3>
                <p className="mt-2 text-xl font-black text-accent">{price}</p>
                <a href="#contact" className="text-xs text-muted">Click to order</a>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a href="#contact" className="rounded-full bg-brand px-7 py-3 text-sm font-bold text-white">
              Discover more products
            </a>
          </div>
        </Container>
      </section>

      <section id="partners" className="bg-background py-20">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-4xl font-black">Our Partners</h2>
            <p className="mt-4 text-lg font-semibold text-brand">
              The African Event Company, GA Event Company, ETC Electronics ...
            </p>
            <p className="mt-5 text-sm leading-7 text-muted">
              We partner with companies, governments, and NGOs to actualize objectives of
              enriching clients and meeting strict project needs. Our work spans events, lighting,
              stage management, career education, and youth empowerment.
            </p>
            <a
              href="tel:+2348076465550"
              className="neo-card mt-8 inline-flex rounded-2xl bg-sky-300 px-7 py-5 text-2xl font-black text-white"
            >
              (+234) 8076465550
            </a>
          </div>
          <div className="relative aspect-[0.9]">
            <div className="absolute inset-7 rounded-3xl bg-sky-300" />
            <div className="absolute inset-0 overflow-hidden rounded-2xl bg-black shadow-2xl">
              <ReferenceImage alt="Amacotech partner publicity" position="78% 44%" />
              <div className="absolute inset-0 bg-black/35" />
              <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-accent bg-black/40 text-accent">
                Play
              </span>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20">
        <Container>
          <SectionHeading title="Check Out Other Partners" />
          <div className="mt-12 grid gap-7 lg:grid-cols-[1.4fr_0.8fr_0.8fr] lg:items-center">
            <div className="relative aspect-[1.75] overflow-hidden rounded-2xl shadow-xl">
              <ReferenceImage alt="Career partners gathering" position="28% 47%" />
            </div>
            <blockquote className="glass-panel rounded-2xl p-7 text-sm leading-7 text-muted">
              We at Tactica Concepts Ltd in partnership with Edurust Trust are running a private
              and government owned secondary school campaign.
            </blockquote>
            <blockquote className="glass-panel rounded-2xl p-7 text-sm leading-7 text-muted">
              One way to know you are in a wrong career path is when time becomes the parameter for
              measuring your performance rather than results.
            </blockquote>
          </div>
        </Container>
      </section>

      <section id="projects" className="bg-white py-20">
        <Container>
          <SectionHeading eyebrow="Some of our popular projects" title="Check Out Our Popular Projects" />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {projects.map(([title, description, position]) => (
              <article key={title}>
                <div className="relative aspect-[1.55] overflow-hidden rounded-xl">
                  <ReferenceImage alt={title} position={position} />
                </div>
                <h3 className="mt-4 text-base font-black">{title}</h3>
                <p className="mt-2 text-sm text-muted">{description}</p>
                <a className="mt-4 inline-flex rounded-md bg-brand px-4 py-2 text-xs font-bold text-white" href="#contact">
                  Read More ...
                </a>
              </article>
            ))}
          </div>
          <SectionHeading eyebrow="Check some of our ongoing projects" title="Ongoing Projects" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {["20% 62%", "36% 62%", "55% 62%", "72% 62%"].map((position) => (
              <div key={position} className="relative aspect-[1.45] overflow-hidden rounded-xl">
                <ReferenceImage alt="Ongoing event infrastructure project" position={position} />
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
              ["Hacker Tried To Poison Water Treatment Plan That Serves San Francisco Bay Area In US: Report", "42% 69%"],
              ["Second Round Of Grant Funding Awarded To Researchers Studying The Future Of The Internet", "76% 69%"],
            ].map(([title, position]) => (
              <article key={title} className="overflow-hidden rounded-2xl bg-white shadow-xl">
                <div className="relative aspect-[2.05]">
                  <ReferenceImage alt={title} position={position} />
                </div>
                <div className="p-6">
                  <p className="inline-flex rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand-strong">
                    Sat, 19-Jun-2021
                  </p>
                  <h3 className="mt-4 text-xl font-black leading-tight">{title}</h3>
                  <a className="mt-4 inline-flex text-sm font-semibold text-brand" href="#news">
                    Read More
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20">
        <Container>
          <SectionHeading eyebrow="Amacotech recent publicity" title="Recent Video" />
          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {videos.map((video) => (
              <article key={video} className="overflow-hidden rounded-2xl bg-white shadow-lg">
                <div className="grid aspect-video place-items-center bg-black text-white">
                  <span className="grid size-14 place-items-center rounded-full bg-red-600 text-xs font-black">
                    Play
                  </span>
                </div>
                <p className="p-5 text-sm leading-7 text-muted">{video}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-background py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
          <div>
            <SectionHeading title="Some Of Our Expert Team Members" center={false} />
            <p className="mt-5 text-sm leading-7 text-muted">
              AIBES team constitutes experts in different fields who are guided by precision and excellence.
            </p>
            <a className="mt-6 inline-flex rounded-md bg-brand px-5 py-3 text-sm font-bold text-white" href="#contact">
              View all
            </a>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {team.map(([name, role, position]) => (
              <article key={name} className="rounded-2xl border border-surface-strong bg-white p-3 shadow-lg">
                <div className="relative aspect-[1.45] overflow-hidden rounded-xl">
                  <ReferenceImage alt={name} position={position} />
                </div>
                <h3 className="mt-4 font-bold">{name}</h3>
                <p className="text-sm text-muted">{role}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
          <SectionHeading title="What Customers/Clients Say" center={false} />
          <blockquote className="glass-panel rounded-2xl p-8 text-sm italic leading-7 text-muted">
            My wife cannot cook soup or beans without using Amacotech Akwa palm oil. She must notify
            me two weeks before the oil finishes. The oil is so nice and tastes very natural.
            <strong className="mt-4 block not-italic text-foreground">Mr Wale - Sound Engineer</strong>
          </blockquote>
        </Container>
      </section>

      <section id="gallery" className="bg-background py-20">
        <Container className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
          <div>
            <SectionHeading title="Amachotech Gallery" center={false} />
            <p className="mt-5 text-sm leading-7 text-muted">
              AIBES is a customer-oriented enterprise that integrates business, services, and
              products for local and international demand through capacity development and practical work.
            </p>
            <a className="mt-6 inline-flex rounded-md bg-brand px-5 py-3 text-sm font-bold text-white" href="#gallery">
              Explore Our Gallery
            </a>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {["70% 82%", "28% 82%", "42% 80%", "78% 82%"].map((position, index) => (
              <div
                key={position}
                className={index === 2 ? "relative aspect-[1.65] overflow-hidden rounded-2xl sm:col-span-2" : "relative aspect-square overflow-hidden rounded-2xl"}
              >
                <ReferenceImage alt="Amacotech gallery item" position={position} />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
