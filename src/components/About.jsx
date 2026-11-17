import { useLanguage } from '../LanguageContext';

export default function About() {
  const { t } = useLanguage();

  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <div className="about-media reveal">
          <figure className="about-photo about-photo-main">
            <img
              src="/assets/img/about-1.jpg"
              alt="Modern glass architecture served by Royal Elevator"
              width="1400"
              height="2098"
              loading="lazy"
              decoding="async"
            />
            <span className="photo-frame" aria-hidden="true" />
          </figure>
          <figure className="about-photo about-photo-small">
            <img
              src="/assets/img/about-2.jpg"
              alt="Royal Elevator project detail"
              width="900"
              height="1200"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div className="about-plate">
            <span className="about-plate-title">{t('about.badge1')}</span>
            <span className="about-plate-text">{t('about.badge2')}</span>
          </div>
        </div>

        <div className="about-body reveal">
          <p className="kicker">{t('about.kicker')}</p>
          <h2 className="h2">{t('about.title')}</h2>

          <div className="about-copy">
            <p className="about-lead">{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
            <p>{t('about.p3')}</p>
            <p>{t('about.p4')}</p>
            <p>{t('about.p5')}</p>
            <p className="about-signature">{t('about.p6')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
