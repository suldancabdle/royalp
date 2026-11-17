import { useLanguage } from '../LanguageContext';
import { IconShield, IconStar, IconSliders, IconSafety, IconHeadset } from './Icons';

const ITEMS = [
  { n: 1, Icon: IconShield },
  { n: 2, Icon: IconStar },
  { n: 3, Icon: IconSliders },
  { n: 4, Icon: IconSafety },
  { n: 5, Icon: IconHeadset }
];

export default function WhyUs() {
  const { t } = useLanguage();

  return (
    <section className="section why" id="why">
      <div className="container why-grid">
        <div className="why-intro reveal">
          <p className="kicker kicker-light">{t('why.kicker')}</p>
          <h2 className="h2 h2-light">{t('why.title')}</h2>
          <p className="lead lead-light">{t('why.lead')}</p>
          <span className="why-rule" aria-hidden="true" />
          <div className="why-emblem" aria-hidden="true">
            <span className="why-emblem-ring" />
            <span className="why-emblem-text">R</span>
          </div>
        </div>

        <div className="why-list">
          {ITEMS.map(({ n, Icon }) => (
            <article className="why-item reveal" key={n}>
              <span className="why-number" aria-hidden="true">
                {String(n).padStart(2, '0')}
              </span>
              <span className="why-icon" aria-hidden="true">
                <Icon />
              </span>
              <div className="why-text">
                <h3>{t(`why${n}.title`)}</h3>
                <p>{t(`why${n}.desc`)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
