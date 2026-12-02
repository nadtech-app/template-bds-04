import { StatCount } from "@/components/stat-count";
import content from "@/data/upper-east/vi.json";
import contactDetails from "@/data/upper-east/contact.json";
import { Contact, Footer } from "./contact";
import { Gallery } from "./gallery";
import { Header } from "./header";
import { Location } from "./location";
import "./home.css";

/* eslint-disable @next/next/no-img-element -- Source crops are stored locally as optimized WebP. */

export function UpperEastHome() {
  const { intro, heritage, location, stats, amenities, design, partners, form, footer } = content;

  return (
    <>
      <Header {...content} />
      <main id="main" tabIndex={-1}>
        <div className="upper-hero relative overflow-hidden" aria-hidden="true">
          <img
            className="upper-cover"
            alt=""
            src={content.hero}
            srcSet={content.heroSizes.map(([src, width]) => `${src} ${width}`).join(", ")}
            sizes="100vw"
            width={2186}
            height={1066}
            fetchPriority="high"
          />
        </div>
        <section id="reflection" className="upper-reflection relative overflow-hidden text-center">
          <img className="upper-cover upper-reflection-sketch" alt="" src={intro.sketch} />
          <img className="upper-cover upper-reflection-image" alt="" src={intro.background} />
          <div className="upper-reflection-copy relative mx-auto">
            <h1 className="upper-heading">{intro.title}</h1>
            {intro.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>
        <section id="heritage" className="upper-heritage upper-container relative grid">
          <figure className="upper-heritage-garden relative">
            <div className="upper-crop"><img alt="" src={heritage.left} loading="lazy" /></div>
            <img className="upper-heritage-line upper-heritage-line-left" alt="" src={heritage.leftLine} loading="lazy" />
          </figure>
          <div className="upper-heritage-right relative grid">
            <div>
              <h2 className="upper-heading">
                {heritage.heading.map((line) => <span className="block" key={line}>{line}</span>)}
              </h2>
              <p>{heritage.description}</p>
            </div>
            <figure className="upper-crop"><img alt="" src={heritage.right} loading="lazy" /></figure>
            <img className="upper-heritage-line upper-heritage-line-right" alt="" src={heritage.rightLine} loading="lazy" />
          </div>
        </section>
        <Location {...location} lang="vi" />
        <section id="overview" className="upper-overview relative">
          <img className="upper-overview-sky" src={stats.background} alt="" loading="lazy" />
          <img className="upper-overview-building" src={stats.building} alt="" loading="lazy" />
          <img className="upper-overview-line" src={stats.line} alt="" loading="lazy" />
          <div className="upper-container upper-overview-inner relative grid">
            <div>
              <h2 className="upper-heading">{stats.title}</h2>
              <p>{stats.description}</p>
            </div>
            <dl className="upper-statistics">
              {stats.rows.map((row) => (
                <div className="upper-stat-row" key={row[0].label}>
                  {row.map(({ label, value, unit }) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>
                        <StatCount value={value} />{unit && <small>{unit}</small>}
                      </dd>
                    </div>
                  ))}
                </div>
              ))}
            </dl>
          </div>
        </section>
        <div id="amenities" className="upper-gallery-anchor">
          <Gallery {...amenities} lang="vi" />
        </div>
        <div id="design" className="upper-gallery-anchor">
          <Gallery {...design} lang="vi" reverse />
        </div>
        <section id="partners" className="upper-partners relative overflow-hidden text-center">
          <img className="upper-cover" src={partners.background} alt="" loading="lazy" />
          <div className="upper-container relative">
            <h2 className="upper-heading">{partners.title}</h2>
            <div className="upper-partners-lead flex items-center justify-center">
              <img src={partners.leadLogo} alt="Bách Lộc" loading="lazy" />
              <p>{partners.description}</p>
            </div>
            <ul className="upper-partner-list mx-auto grid">
              {partners.items.map(({ label, logo }) => (
                <li key={label}>
                  <span>{label}</span>
                  <img src={logo} alt="" loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
        </section>
        <Contact form={form} contact={contactDetails} />
      </main>
      <Footer footer={footer} contact={contactDetails} />
    </>
  );
}
