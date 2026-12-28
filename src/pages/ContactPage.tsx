import { useEffect } from 'react';
import FadeContent from '../components/react-bits/FadeContent';
import SpotlightCard from '../components/react-bits/SpotlightCard';
import { BUSINESS } from '../data/site';
import './ContactPage.css';

const CONTACT_METHODS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: BUSINESS.phoneDisplay,
    href: BUSINESS.whatsappHref,
    symbol: '\u2706',
    external: true,
    spotlight: 'rgba(22, 163, 74, 0.24)',
  },
  {
    id: 'email',
    label: 'Email',
    value: BUSINESS.email,
    href: BUSINESS.emailHref,
    symbol: '\u2709\uFE0E',
    external: false,
    spotlight: 'rgba(15, 118, 110, 0.22)',
  },
  {
    id: 'phone',
    label: 'Phone',
    value: BUSINESS.phoneDisplay,
    href: BUSINESS.phoneHref,
    symbol: '\u260E\uFE0E',
    external: false,
    spotlight: 'rgba(21, 128, 61, 0.24)',
  },
] as const;

export default function ContactPage() {
  useEffect(() => {
    document.title = 'Contact ScrapHome | Metal Scrap Pickup in Coimbatore';
  }, []);

  return (
    <main className="contact-page">
      <div className="container">
        <FadeContent trigger="mount" duration={0.55}>
          <div className="contact-page__header">
            <p className="contact-page__brand">AJ Traders</p>
            <h1 className="contact-page__title">
              Let&rsquo;s <span className="accent">Connect</span>
            </h1>
            <p className="contact-page__subtitle">
              Get in touch with us today for a free estimate.
            </p>
          </div>
        </FadeContent>

        <div className="contact-page__grid">
          {CONTACT_METHODS.map((method, idx) => (
            <FadeContent key={method.id} trigger="mount" duration={0.5} delay={idx * 0.08}>
              <a
                href={method.href}
                target={method.external ? '_blank' : undefined}
                rel={method.external ? 'noopener' : undefined}
                className="contact-card-link"
              >
                <SpotlightCard
                  className="contact-card"
                  theme="light"
                  spotlightColor={method.spotlight}
                  intensity={0.25}
                  borderGlow={0.45}
                >
                  <span className="contact-card__icon" aria-hidden="true">
                    {method.symbol}
                  </span>
                  <div className="contact-card__info">
                    <h2>{method.label}</h2>
                    <p>{method.value}</p>
                  </div>
                </SpotlightCard>
              </a>
            </FadeContent>
          ))}
        </div>

        <FadeContent trigger="scroll" duration={0.6} once>
          <section className="contact-map" aria-label="ScrapHome location map">
            <div className="contact-map__frame">
              <iframe
                title="ScrapHome location in Palladam, Tiruppur"
                src={BUSINESS.mapEmbedUrl}
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="contact-map__caption">
              {BUSINESS.name} &mdash; {BUSINESS.addressLine1}, {BUSINESS.addressLine2}
            </p>
          </section>
        </FadeContent>
      </div>
    </main>
  );
}
