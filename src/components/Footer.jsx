import { useLanguage } from '../LanguageContext';
import { IconFacebook, IconInstagram, IconTikTok, IconLinkedIn, IconWhatsApp } from './Icons';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a className="brand" href="#home" aria-label="Royal Elevator & Escalator Ltd — home">
            <span className="brand-mark">
              <img src="/assets/img/logo.png" alt="" width="433" height="577" />
            </span>
            <span className="brand-text">
              <span className="brand-name">Royal Elevator</span>
              <span className="brand-sub">&amp; Escalator Ltd</span>
            </span>
          </a>
          <p>{t('footer.about')}</p>
          <div className="footer-social">
            <a
              href="https://www.facebook.com/royalelevator.so"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <IconFacebook />
            </a>
            <a
              href="https://www.instagram.com/royalelevator.so?exln=NHJrbGoxb3g3OHZh"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <IconInstagram />
            </a>
            <a
              href="https://www.tiktok.com/@royalelevator.so?_r=1&_t=ZS-9BLmosfRwNF"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
            >
              <IconTikTok />
            </a>
            <a
              href="https://www.linkedin.com/in/royal-elevator-245616448?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <IconLinkedIn />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>{t('footer.explore')}</h4>
          <a href="#home">{t('nav.home')}</a>
          <a href="#about">{t('nav.about')}</a>
          <a href="#services">{t('nav.services')}</a>
          <a href="#solutions">{t('nav.solutions')}</a>
          <a href="/profile.html">{t('nav.profile')}</a>
          <a href="#why">{t('nav.why')}</a>
          <a href="#contact">{t('nav.contact')}</a>
        </div>

        <div className="footer-col">
          <h4>{t('footer.services')}</h4>
          <a href="#services">{t('svc1.short')}</a>
          <a href="#services">{t('svc2.short')}</a>
          <a href="#services">{t('svc3.short')}</a>
          <a href="#services">{t('svc4.short')}</a>
          <a href="#services">{t('svc6.short')}</a>
          <a href="#solutions">{t('footer.tech')}</a>
        </div>

        <div className="footer-col">
          <h4>{t('footer.contact')}</h4>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Taleex%2C%20Towxiid%20Tower%2C%20Mogadishu%2C%20Somalia"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('footer.address')}
          </a>
          <a href="tel:+252615595976">+252 615 595 976</a>
          <a href="https://wa.me/252615595976" target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a href="mailto:info@royalelevator.so">info@royalelevator.so</a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          &copy; {year} Royal Elevator &amp; Escalator Ltd. {t('footer.rights')}
        </p>
        <p className="footer-credit">{t('footer.credit')}</p>
      </div>

      <a
        className="wa-fab"
        href="https://wa.me/252615595976"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('contact.whatsappAria')}
      >
        <IconWhatsApp />
      </a>
    </footer>
  );
}
