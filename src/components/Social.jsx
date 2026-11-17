import { useLanguage } from '../LanguageContext';
import { IconFacebook, IconInstagram, IconTikTok, IconLinkedIn } from './Icons';

const LINKS = [
  {
    name: 'Facebook',
    handle: '@royalelevator.so',
    href: 'https://www.facebook.com/royalelevator.so',
    Icon: IconFacebook
  },
  {
    name: 'Instagram',
    handle: '@royalelevator.so',
    href: 'https://www.instagram.com/royalelevator.so?exln=NHJrbGoxb3g3OHZh',
    Icon: IconInstagram
  },
  {
    name: 'TikTok',
    handle: '@royalelevator.so',
    href: 'https://www.tiktok.com/@royalelevator.so?_r=1&_t=ZS-9BLmosfRwNF',
    Icon: IconTikTok
  },
  {
    name: 'LinkedIn',
    handle: 'Royal Elevator',
    href: 'https://www.linkedin.com/in/royal-elevator-245616448?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
    Icon: IconLinkedIn
  }
];

export default function Social() {
  const { t } = useLanguage();

  return (
    <section className="section social" id="social">
      <div className="container social-inner">
        <div className="social-copy reveal">
          <p className="kicker">{t('social.kicker')}</p>
          <h2 className="h2">{t('social.title')}</h2>
          <p className="lead">{t('social.lead')}</p>
        </div>

        <div className="social-links">
          {LINKS.map(({ name, handle, href, Icon }) => (
            <a
              className="social-btn reveal"
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Royal Elevator on ${name}`}
            >
              <span className="social-ico" aria-hidden="true">
                <Icon />
              </span>
              <span className="social-meta">
                <span className="social-name">{name}</span>
                <span className="social-handle">{handle}</span>
              </span>
              <span className="social-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
