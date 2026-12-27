import { useEffect, useState } from 'react';
import Prism from '../components/react-bits/Prism';
import LiquidDrag from '../components/react-bits/LiquidDrag';
import SplitText from '../components/react-bits/SplitText';
import FadeContent from '../components/react-bits/FadeContent';
import SpotlightCard from '../components/react-bits/SpotlightCard';
import CountUp from '../components/react-bits/CountUp';
import Magnet from '../components/react-bits/Magnet';
import ScrollVelocity from '../components/react-bits/ScrollVelocity';
import { useMotionPreference } from '../hooks/useMotionPreference';
import {
  BUSINESS,
  MATERIALS_ACCEPTED,
  SERVICES,
  SERVICE_AREAS,
  SHOWCASE_SLIDES,
} from '../data/site';
import './HomePage.css';

const PRISM_COLORS = ['#006b34', '#008c45', '#00593c', '#0a7a42'];

const TICKER_TEXT = [
  'Iron & Steel Scrap  \u2022  Copper & Brass  \u2022  Aluminium  \u2022  Stainless Steel  \u2022  Industrial Waste  \u2022  Electrical Cables',
  'Coimbatore  \u2022  Peelamedu  \u2022  Ganapathy  \u2022  Gandhipuram  \u2022  SIDCO Industrial Estate  \u2022  Kurichi  \u2022  Sulur  \u2022  Singanallur',
];

export default function HomePage() {
  const motionOK = useMotionPreference();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    document.title = 'ScrapHome | Metal Scrap & Waste Collection in Coimbatore';
  }, []);

  return (
    <main className="home-page">
      {/* ===== HERO SECTION (Prism WebGL background bounded to section) ===== */}
      <section className="hero" id="hero">
        <div className="hero__art" aria-hidden="true">
          {motionOK && (
            <Prism
              animationType="rotate"
              timeScale={0.35}
              height={3.6}
              baseWidth={5.2}
              scale={3.7}
              colors={PRISM_COLORS}
              glow={2.4}
              saturation={1.35}
              colorFrequency={1.15}
              interactive
              hoverStrength={1.3}
              resolution={0.5}
              lightMode
              intro={false}
            />
          )}
        </div>

        <div className="container hero__inner">
          <div className="hero__copy">
            {motionOK ? (
              <SplitText
                tag="h1"
                text="Metal Scrap & Waste Collection in Coimbatore"
                className="hero__title"
                splitType="words"
                textAlign="left"
                trigger="load"
                delay={45}
                duration={0.55}
              />
            ) : (
              <h1 className="hero__title">Metal Scrap &amp; Waste Collection in Coimbatore</h1>
            )}

            <p className="hero__quote">
              &ldquo;Sustainability is no longer about doing less harm. It&rsquo;s about doing more
              good.&rdquo;
            </p>

            <blockquote className="hero__highlight">
              &ldquo;Clean space, clear mind. We pick up your scrap, you pick up the peace.&rdquo;
            </blockquote>

            <div className="hero__actions">
              <Magnet padding={40} magnetStrength={4} maxOffset={8}>
                <a href={BUSINESS.phoneHref} className="btn btn--primary">
                  Call Now for Pickup
                </a>
              </Magnet>
              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener"
                className="btn btn--secondary"
              >
                WhatsApp for Rates
              </a>
            </div>

            <a href="#services" className="hero__scroll">
              <span className="hero__scroll-arrow" aria-hidden="true">
                &darr;
              </span>
              <span>Explore Our Services</span>
            </a>
          </div>

          <div className="hero__media">
            <div className="hero__frame">
              <img
                src="/assets/hero.png"
                alt="ScrapHome metal scrap pickup service in Coimbatore"
                className="hero__image"
                width={520}
                height={520}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== LOCAL SEO & MATERIAL RIBBON ===== */}
      <section className="ticker" aria-label="Accepted materials and service areas">
        {motionOK ? (
          <ScrollVelocity
            texts={TICKER_TEXT}
            velocity={42}
            className="ticker__text"
            numCopies={4}
            separator={' \u2022 '}
            pauseOnHover
            fadeEdges
          />
        ) : (
          <div className="container ticker__static">
            <p>{TICKER_TEXT[0]}</p>
          </div>
        )}
      </section>

      {/* ===== INTERACTIVE SHOWCASE (LiquidDrag from spec) ===== */}
      <section className="showcase" id="showcase">
        <div className="container">
          <FadeContent trigger="scroll" duration={0.6} once>
            <div className="showcase__header">
              <div>
                <h2 className="section-heading">
                  How We <span className="accent">Collect</span>
                </h2>
                <p className="section-lead">
                  Drag, swipe, or use the arrows to explore our doorstep metal scrap collection and
                  eco-friendly recycling workflow.
                </p>
              </div>
              <p className="showcase__counter" aria-live="polite">
                <span className="showcase__counter-num">
                  {String(activeSlide + 1).padStart(2, '0')}
                </span>
                <span className="showcase__counter-sep">/</span>
                <span>{String(SHOWCASE_SLIDES.length).padStart(2, '0')}</span>
              </p>
            </div>

            <div className="showcase__stage">
              <LiquidDrag
                items={SHOWCASE_SLIDES}
                initialIndex={0}
                duration={0.8}
                dragSensitivity={1}
                distortion={0.9}
                dispersion={0.8}
                shine={0.9}
                titleSize={0.95}
                imageSize={0.95}
                rotateImages={false}
                fontFamily="Outfit, system-ui, sans-serif"
                fontWeight={600}
                maxDpr={2}
                draggable
                keyboard
                showArrows
                loop
                onIndexChange={setActiveSlide}
                ariaLabel="ScrapHome collection highlights carousel"
              />
            </div>
          </FadeContent>
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section className="services" id="services">
        <div className="container services__layout">
          <div className="services__content">
            <FadeContent trigger="scroll" duration={0.55} once>
              <h2 className="section-heading">
                Our <span className="accent">Eco-Services</span>
              </h2>
              <p className="section-lead services__lead">
                Fast, transparent pickup built around homes, workshops, and factories across
                Coimbatore.
              </p>
            </FadeContent>

            <div className="services__list">
              {SERVICES.map((service, idx) => (
                <FadeContent key={service.id} trigger="scroll" duration={0.5} delay={idx * 0.08} once>
                  <SpotlightCard
                    className="service-card"
                    theme="light"
                    spotlightColor="rgba(22, 163, 74, 0.22)"
                    intensity={0.28}
                    borderGlow={0.45}
                  >
                    <div className="service-card__icon" aria-hidden="true">
                      {service.symbol}
                    </div>
                    <div className="service-card__body">
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                    </div>
                  </SpotlightCard>
                </FadeContent>
              ))}
            </div>
          </div>

          <FadeContent trigger="scroll" duration={0.65} className="services__media" once>
            <div className="services__banner">
              <img
                src="/assets/service.png"
                alt="Doorstep metal scrap pickup truck in Coimbatore"
                loading="lazy"
                className="services__image"
              />
            </div>
          </FadeContent>
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section className="about" id="about">
        <div className="container about__layout">
          <FadeContent trigger="scroll" duration={0.65} className="about__visual" once>
            <div className="about__frame">
              <img
                src="/assets/about.png"
                alt="Eco-friendly metal scrap recycling in Coimbatore"
                loading="lazy"
                className="about__image"
              />
            </div>
          </FadeContent>

          <FadeContent trigger="scroll" duration={0.6} className="about__copy" once>
            <h2 className="section-heading">
              Building a <span className="accent">Zero-Waste</span> Future
            </h2>
            <p className="about__text">
              ScrapHome is a leading provider of professional scrap collection and management
              services. We believe in a zero-waste future and are committed to helping our
              customers reduce their environmental footprint.
            </p>
            <p className="about__text">
              Our team is passionate about the environment and works tirelessly to ensure that all
              materials collected are disposed of in a responsible and eco-friendly manner.
            </p>

            <div className="about__stats">
              <div className="stat">
                <span className="stat__value">
                  <CountUp to={10} duration={1.6} suffix="T+" />
                </span>
                <span className="stat__label">Collected</span>
              </div>
              <div className="stat">
                <span className="stat__value">
                  <CountUp to={98} duration={1.8} suffix="%" />
                </span>
                <span className="stat__label">Happy</span>
              </div>
            </div>
          </FadeContent>
        </div>
      </section>

      {/* ===== MATERIALS ACCEPTED & SERVICE AREAS ===== */}
      <section className="local-seo" id="materials">
        <div className="container local-seo__grid">
          <FadeContent trigger="scroll" duration={0.55} once>
            <SpotlightCard
              className="local-seo__card"
              theme="light"
              spotlightColor="rgba(22, 163, 74, 0.2)"
              intensity={0.22}
              borderGlow={0.4}
            >
              <h2 className="local-seo__title">
                Materials <span className="accent">Accepted</span>
              </h2>
              <ul className="materials-list">
                {MATERIALS_ACCEPTED.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </SpotlightCard>
          </FadeContent>

          <FadeContent trigger="scroll" duration={0.55} delay={0.08} once>
            <SpotlightCard
              id="service-areas"
              className="local-seo__card"
              theme="light"
              spotlightColor="rgba(15, 118, 110, 0.2)"
              intensity={0.22}
              borderGlow={0.4}
            >
              <h2 className="local-seo__title">
                Service <span className="accent">Areas</span>
              </h2>
              <p className="areas-text">
                We provide doorstep metal scrap pickup and instant digital weighing across
                Coimbatore, including {SERVICE_AREAS.slice(0, -1).join(', ')}, and{' '}
                {SERVICE_AREAS[SERVICE_AREAS.length - 1]}.
              </p>
              <div className="areas-chips" aria-label="Coimbatore neighborhoods served">
                {SERVICE_AREAS.map((area) => (
                  <span key={area} className="area-chip">
                    {area}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </FadeContent>
        </div>
      </section>
    </main>
  );
}
