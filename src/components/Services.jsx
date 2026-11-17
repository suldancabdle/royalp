import { useLanguage } from '../LanguageContext';
import {
  IconSupply,
  IconInstall,
  IconMaintenance,
  IconModernize,
  IconTesting,
  IconSupport
} from './Icons';

const SERVICES = [
  { n: 1, Icon: IconSupply, img: '/assets/img/service-passenger.jpg' },
  { n: 2, Icon: IconInstall, img: '/assets/img/service-installation.jpg' },
  { n: 3, Icon: IconMaintenance, img: '/assets/img/service-maintenance.jpg' },
  { n: 4, Icon: IconModernize, img: '/assets/img/service-modernization.jpg' },
  { n: 5, Icon: IconTesting, img: '/assets/img/service-escalator.jpg' },
  { n: 6, Icon: IconSupport, img: '/assets/img/service-panoramic.jpg' }
];

export default function Services() {
  const { t } = useLanguage();

  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-head centered reveal">
          <p className="kicker kicker-center">{t('services.kicker')}</p>
          <h2 className="h2">{t('services.title')}</h2>
          <p className="lead">{t('services.lead')}</p>
        </div>

        <div className="services-grid">
          {SERVICES.map(({ n, Icon, img }) => (
            <article className="service-card reveal" key={n}>
              <div className="service-media">
                <img src={img} alt="" loading="lazy" decoding="async" />
                <span className="service-media-overlay" aria-hidden="true" />
                <span className="service-index">{String(n).padStart(2, '0')}</span>
              </div>
              <div className="service-body">
                <span className="service-icon" aria-hidden="true">
                  <Icon />
                </span>
                <h3>{t(`svc${n}.title`)}</h3>
                <p>{t(`svc${n}.desc`)}</p>
              </div>
              <span className="service-sheen" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
