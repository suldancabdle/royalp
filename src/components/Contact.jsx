import { useRef, useState } from 'react';
import { useLanguage } from '../LanguageContext';
import {
  IconPhone,
  IconPin,
  IconMail,
  IconCopy,
  IconShare,
  IconCompass,
  IconWhatsApp
} from './Icons';

const PHONE_DISPLAY = '+252 615 595 976';
const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Taleex%2C%20Towxiid%20Tower%2C%20Mogadishu%2C%20Somalia';

function copyText(value) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(value);
  }
  return new Promise((resolve, reject) => {
    const area = document.createElement('textarea');
    area.value = value;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    try {
      const ok = document.execCommand('copy');
      document.body.removeChild(area);
      if (ok) resolve();
      else reject(new Error('copy-failed'));
    } catch (err) {
      document.body.removeChild(area);
      reject(err);
    }
  });
}

export default function Contact() {
  const { t } = useLanguage();
  const formRef = useRef(null);
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 3000);
  };

  const handleCopy = () => {
    copyText(PHONE_DISPLAY)
      .then(() => showToast(t('toast.copied')))
      .catch(() => showToast(t('toast.copyFailed')));
  };

  const handleShare = () => {
    const shareUrl = window.location.href;
    const data = { title: document.title, text: t('hero.tagline'), url: shareUrl };
    if (navigator.share) {
      navigator.share(data).catch(() => {});
    } else {
      copyText(shareUrl)
        .then(() => showToast(t('toast.shareCopied')))
        .catch(() => showToast(t('toast.copyFailed')));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const message = String(data.get('message') || '').trim();
    const honey = String(data.get('website') || '');

    if (honey) {
      form.reset();
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || !message || !emailOk) {
      setStatus({
        type: 'err',
        msg: !email || !emailOk ? t('form.invalidEmail') : t('form.required')
      });
      return;
    }

    setSending(true);
    setStatus({ type: '', msg: '' });

    const payload = new FormData();
    payload.append('name', name);
    payload.append('email', email);
    payload.append('phone', phone);
    payload.append('message', message);

    fetch('contact.php', {
      method: 'POST',
      body: payload,
      headers: { Accept: 'application/json' }
    })
      .then((res) => res.json().catch(() => Promise.reject(new Error('bad-response'))))
      .then((res) => {
        if (res && res.ok) {
          setStatus({ type: 'ok', msg: t('form.success') });
          form.reset();
        } else {
          throw new Error('send-failed');
        }
      })
      .catch(() => setStatus({ type: 'err', msg: t('form.error') }))
      .finally(() => setSending(false));
  };

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="section-head reveal">
          <p className="kicker">{t('contact.kicker')}</p>
          <h2 className="h2">{t('contact.title')}</h2>
          <p className="lead">{t('contact.lead')}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-card reveal">
            <ul className="contact-list">
              <li>
                <span className="contact-ico" aria-hidden="true">
                  <IconPhone />
                </span>
                <div>
                  <span className="contact-label">{t('contact.phoneLabel')}</span>
                  <a href="tel:+252615595976">+252 615 595 976</a>
                </div>
              </li>
              <li>
                <span className="contact-ico" aria-hidden="true">
                  <IconPin />
                </span>
                <div>
                  <span className="contact-label">{t('contact.locationLabel')}</span>
                  <a href={MAP_URL} target="_blank" rel="noopener noreferrer">
                    {t('contact.address')}
                  </a>
                </div>
              </li>
              <li>
                <span className="contact-ico" aria-hidden="true">
                  <IconMail />
                </span>
                <div>
                  <span className="contact-label">{t('contact.emailLabel')}</span>
                  <a href="mailto:info@royalelevator.so">info@royalelevator.so</a>
                </div>
              </li>
            </ul>

            <div className="contact-actions">
              <a className="action-btn action-primary" href="tel:+252615595976">
                <span className="action-ico" aria-hidden="true">
                  <IconPhone />
                </span>
                <span>{t('contact.call')}</span>
              </a>
              <a
                className="action-btn action-whatsapp"
                href="https://wa.me/252615595976"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="action-ico" aria-hidden="true">
                  <IconWhatsApp />
                </span>
                <span>WhatsApp</span>
              </a>
              <button type="button" className="action-btn" onClick={handleCopy}>
                <span className="action-ico" aria-hidden="true">
                  <IconCopy />
                </span>
                <span>{t('contact.copy')}</span>
              </button>
              <button type="button" className="action-btn" onClick={handleShare}>
                <span className="action-ico" aria-hidden="true">
                  <IconShare />
                </span>
                <span>{t('contact.share')}</span>
              </button>
              <a
                className="action-btn"
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="action-ico" aria-hidden="true">
                  <IconCompass />
                </span>
                <span>{t('contact.directions')}</span>
              </a>
            </div>
          </div>

          <div className="contact-form-card reveal">
            <h3 className="form-title">{t('contact.formTitle')}</h3>
            <p className="form-sub">{t('contact.formLead')}</p>

            <form className="contact-form" ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="cf-name">{t('form.name')}</label>
                  <input
                    id="cf-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder={t('form.placeholderName')}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="cf-email">{t('form.email')}</label>
                  <input
                    id="cf-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder={t('form.placeholderEmail')}
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="cf-phone">{t('form.phone')}</label>
                <input
                  id="cf-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder={t('form.placeholderPhone')}
                />
              </div>
              <div className="form-group">
                <label htmlFor="cf-message">{t('form.message')}</label>
                <textarea
                  id="cf-message"
                  name="message"
                  rows="5"
                  required
                  placeholder={t('form.placeholderMessage')}
                />
              </div>

              <input
                type="text"
                name="website"
                className="hp-field"
                tabIndex="-1"
                autoComplete="off"
                aria-hidden="true"
              />

              <p className={`form-status ${status.type}`} role="status" aria-live="polite">
                {status.msg}
              </p>

              <button type="submit" className="btn btn-gold btn-block" disabled={sending}>
                {sending ? t('form.sending') : t('form.send')}
              </button>
              <p className="form-note">{t('form.note')}</p>
            </form>
          </div>
        </div>
      </div>

      <div className={`toast${toast ? ' is-visible' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </section>
  );
}
