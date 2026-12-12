import { useLanguage } from '../LanguageContext';
import {
  IconGypsum,
  IconCamera,
  IconLock,
  IconBolt,
  IconSmartHome,
  IconTools,
  IconShield,
  IconWhatsApp,
  IconArrow
} from './Icons';

const SOLUTIONS = [
  { n: 1, Icon: IconGypsum, img: '/assets/img/service-gypsum.jpg' },
  { n: 2, Icon: IconCamera, img: '/assets/img/service-cctv.jpg' },
  { n: 3, Icon: IconLock, img: '/assets/img/service-smartlock.jpg' },
  { n: 4, Icon: IconBolt, img: '/assets/img/service-electrical.jpg' },
  { n: 5, Icon: IconSmartHome, img: '/assets/img/service-smarthome.jpg' },
  { n: 6, Icon: IconTools, img: '/assets/img/service-technical.jpg' }
];

const INCLUDED = [1, 2, 3, 4];
const WHATSAPP_NUMBER = '252615595976';

function waLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function SmartSolutions() {
  const { t } = useLanguage();

  return (
    <section className="section solutions" id="solutions">
      <div className="container">
        <div className="solutions-head">
          <div className="solutions-head-main reveal">
            <p className="kicker">{t('solutions.kicker')}</p>
            <h2 className="h2">{t('solutions.title')}</h2>
            <p className="lead">{t('solutions.lead')}</p>
          </div>

          <aside className="solutions-aside reveal">
            <span className="solutions-aside-icon" aria-hidden="true">
              <IconShield />
            </span>
            <div>
              <span className="solutions-aside-label">{t('solutions.badge')}</span>
              <p>{t('solutions.note')}</p>
            </div>
          </aside>
        </div>

        <div className="solutions-grid">
          {SOLUTIONS.map(({ n, Icon, img }) => {
            const title = t(`sol${n}.title`);
            const quoteHref = '#contact';

            return (
              <article className="solution-card reveal" key={n}>
                <div className="solution-media">
                  <img src={img} alt={title} loading="lazy" decoding="async" />
                  <span className="solution-media-overlay" aria-hidden="true" />
                  <span className="solution-tag">{t('solutions.badge')}</span>
                  <span className="solution-index">{String(n).padStart(2, '0')}</span>
                </div>

                <div className="solution-body">
                  <span className="solution-glyph" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3>{title}</h3>
                  <p className="solution-desc">{t(`sol${n}.desc`)}</p>

                  <div className="solution-included">
                    <span className="solution-included-label">{t('solutions.included')}</span>
                    <ul className="solution-list">
                      {INCLUDED.map((i) => (
                        <li key={i}>{t(`sol${n}.li${i}`)}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="solution-actions">
                    <a className="solution-cta" href={quoteHref}>
                      <span>{t('solutions.quote')}</span>
                      <IconArrow />
                    </a>
                    <a
                      className="solution-wa"
                      href={waLink(t('solutions.waPrefix') + title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t('solutions.whatsapp')} — ${title}`}
                    >
                      <IconWhatsApp />
                    </a>
                  </div>
                </div>

                <span className="service-sheen" aria-hidden="true" />
              </article>
            );
          })}
        </div>

        <div className="sol-cta reveal">
          <div className="sol-cta-copy">
            <h3>{t('solutions.ctaTitle')}</h3>
            <p>{t('solutions.ctaText')}</p>
          </div>
          <div className="sol-cta-actions">
            <a className="btn btn-gold" href="#contact">
              {t('solutions.quote')}
            </a>
            <a
              className="btn btn-outline"
              href={waLink(t('solutions.waPrefix') + t('solutions.kicker'))}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('solutions.whatsapp')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
