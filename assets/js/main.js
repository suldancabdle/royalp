/* Royal Elevator & Escalator Ltd — interactions */
(function () {
  'use strict';

  var SITE_URL = 'https://www.royalelevators.so/';
  var PHONE_DISPLAY = '+252 615 595 976';
  var WHATSAPP_URL = 'https://wa.me/252615595976';
  var LANG_KEY = 'royalLang';
  var INTRO_KEY = 'royalIntroSeen';

  var I18N = {
    en: {
      'meta.title': 'Royal Elevator & Escalator Ltd — Elevating Your Expectations | Mogadishu, Somalia',
      'meta.description': 'Royal Elevator & Escalator Ltd delivers reliable, innovative and high-quality elevator and escalator solutions across Somalia — supply, installation, maintenance, modernization, testing and after-sales support.',
      'a11y.skip': 'Skip to content',
      'intro.aria': 'Royal Elevator introduction',
      'nav.aria': 'Primary',
      'nav.mobile': 'Mobile',
      'nav.language': 'Language',
      'nav.open': 'Open menu',
      'nav.close': 'Close menu',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.why': 'Why Us',
      'nav.social': 'Follow Us',
      'nav.contact': 'Contact',
      'nav.cta': 'Get in Touch',
      'intro.skip': 'Skip Intro',
      'hero.kicker': 'Mogadishu · Somalia',
      'hero.company': 'ROYAL ELEVATOR & ESCALATOR LTD',
      'hero.tagline': 'Elevating Your Expectations.',
      'hero.sub': 'Reliable Vertical Transportation Solutions.',
      'hero.cta1': 'Explore Our Services',
      'hero.cta2': 'Contact Us',
      'hero.note': 'Engineering trust in every floor.',
      'hero.scroll': 'Scroll to about section',
      'about.kicker': 'About Us',
      'about.title': 'About Royal Elevator & Escalator Ltd',
      'about.badge1': 'Somalia-based',
      'about.badge2': 'Working with selected international manufacturing partners',
      'about.p1': 'Royal Elevator & Escalator Ltd is a Somalia-based vertical transportation company dedicated to delivering reliable, innovative, and high-quality elevator and escalator solutions.',
      'about.p2': 'We serve residential, commercial, hospitality, healthcare, and institutional developments, providing comprehensive services ranging from equipment selection and technical planning to supply, installation, testing, commissioning, and ongoing maintenance.',
      'about.p3': 'Working with selected international manufacturing partners, we provide tailored equipment and transportation solutions designed to meet different project requirements and client budgets without compromising our commitment to quality, safety, and performance.',
      'about.p4': 'Our approach combines modern technology, professional expertise, dependable service, and customer-focused solutions to ensure smooth and efficient vertical transportation.',
      'about.p5': 'At Royal Elevator & Escalator, we are committed to moving people safely, comfortably, and efficiently while building lasting relationships through professional service and customer satisfaction.',
      'about.p6': 'Royal Elevator & Escalator – Elevating Your Expectations.',
      'services.kicker': 'Our Services',
      'services.title': 'Complete vertical transportation solutions',
      'services.lead': 'From equipment selection to long-term care, we support every stage of your elevator and escalator project.',
      'svc1.title': 'Elevator & Escalator Supply',
      'svc1.desc': 'Carefully selected elevators and escalators from trusted international manufacturers, matched to your building, usage and budget.',
      'svc1.short': 'Supply',
      'svc2.title': 'Professional Installation',
      'svc2.desc': 'Precise, safe installation by experienced technicians, coordinated around your project schedule.',
      'svc2.short': 'Installation',
      'svc3.title': 'Maintenance & Repair',
      'svc3.desc': 'Preventive maintenance, inspections and responsive repairs that keep equipment safe and dependable.',
      'svc3.short': 'Maintenance',
      'svc4.title': 'Elevator Modernization',
      'svc4.desc': 'Upgrade aging systems with modern controls, efficient drives and refreshed interiors.',
      'svc4.short': 'Modernization',
      'svc5.title': 'Testing & Commissioning',
      'svc5.desc': 'Thorough testing and commissioning to confirm performance, safety and a smooth handover.',
      'svc5.short': 'Testing',
      'svc6.title': 'After-Sales Support',
      'svc6.desc': 'Ongoing support and service after installation, for long-term performance and peace of mind.',
      'svc6.short': 'After-Sales',
      'why.kicker': 'Why Choose Royal',
      'why.title': 'Engineered for safety. Built to last.',
      'why.lead': "Our value comes from how we work — carefully, safely and with your building's long-term performance in mind.",
      'why1.title': 'Reliable Solutions',
      'why1.desc': 'Dependable equipment and services designed to perform consistently, day after day.',
      'why2.title': 'Professional Service',
      'why2.desc': 'Experienced professionals who plan, install and support every project with care.',
      'why3.title': 'Tailored Equipment Options',
      'why3.desc': 'Equipment and solutions matched to your project requirements and budget.',
      'why4.title': 'Safety-Focused Approach',
      'why4.desc': 'Safety is built into every stage, from planning through to ongoing maintenance.',
      'why5.title': 'Ongoing Customer Support',
      'why5.desc': 'Responsive support and service that continue long after installation.',
      'social.kicker': 'Social Media',
      'social.title': 'Connect with Royal',
      'social.lead': 'Follow Royal Elevator & Escalator for company updates, service highlights and project news.',
      'qr.kicker': 'Share',
      'qr.title': 'Scan to open this profile',
      'qr.lead': 'Scan the code to open this company profile on another device, or download a print-ready version for posters and business materials.',
      'qr.note': 'The QR code always points to the official Royal Elevator website and continues to work as the site is updated.',
      'qr.png': 'Download PNG',
      'qr.svg': 'Download SVG',
      'qr.alt': 'QR code linking to the Royal Elevator website',
      'contact.kicker': 'Contact',
      'contact.title': "Let's discuss your project",
      'contact.lead': 'Call, message or visit us — our team is ready to discuss your building and vertical transportation requirements.',
      'contact.phoneLabel': 'Phone / WhatsApp',
      'contact.locationLabel': 'Location',
      'contact.address': 'Taleex, Towxiid Tower, Floor 2, Mogadishu, Somalia.',
      'contact.emailLabel': 'Email',
      'contact.call': 'Call Now',
      'contact.whatsappAria': 'Chat with Royal Elevator on WhatsApp',
      'contact.copy': 'Copy Phone Number',
      'contact.share': 'Share Profile',
      'contact.directions': 'Get Directions',
      'contact.formTitle': 'Send a message',
      'contact.formLead': 'Prefer to write? Send us a short message and we will get back to you.',
      'form.name': 'Full name',
      'form.email': 'Email',
      'form.phone': 'Phone',
      'form.message': 'Message',
      'form.placeholderName': 'Your name',
      'form.placeholderEmail': 'you@example.com',
      'form.placeholderPhone': '+252 …',
      'form.placeholderMessage': 'Tell us about your building and what you need…',
      'form.send': 'Send Message',
      'form.sending': 'Sending…',
      'form.note': 'Your details are used only to reply to your enquiry.',
      'form.success': "Thank you — your message has been sent. We will be in touch shortly.",
      'form.error': 'Sorry, something went wrong. Please try again or contact us directly by phone or WhatsApp.',
      'form.required': 'Please complete the required fields.',
      'form.invalidEmail': 'Please enter a valid email address.',
      'footer.about': 'Reliable, innovative and high-quality elevator and escalator solutions for Somalia.',
      'footer.explore': 'Explore',
      'footer.services': 'Services',
      'footer.contact': 'Contact',
      'footer.address': 'Taleex, Towxiid Tower, Floor 2, Mogadishu',
      'footer.rights': 'All rights reserved.',
      'footer.credit': 'Copyright © Fariid Tech',
      'toast.copied': 'Phone number copied',
      'toast.copyFailed': 'Unable to copy — please select the number manually.',
      'toast.shareCopied': 'Profile link copied'
    },
    so: {
      'meta.title': 'Royal Elevator & Escalator Ltd — Kor u Qaadista Rajadaada | Muqdisho, Soomaaliya',
      'meta.description': 'Royal Elevator & Escalator Ltd waxay Soomaaliya ka bixisaa xalal wiishash iyo escalator oo lagu kalsoonaan karo, casri ah oo tayo leh — keenista, rakibidda, dayactirka, casriyeynta, tijaabinta iyo taageerada macaamiisha.',
      'a11y.skip': 'U bood nuxurka',
      'intro.aria': 'Hordhaca Royal Elevator',
      'nav.aria': 'Liiska hore',
      'nav.mobile': 'Mobiil',
      'nav.language': 'Luqadda',
      'nav.open': 'Fur liiska',
      'nav.close': 'Xir liiska',
      'nav.home': 'Bogga Hore',
      'nav.about': 'Nagu Saabsan',
      'nav.services': 'Adeegyada',
      'nav.why': 'Sababta Nala Dooran',
      'nav.social': 'Nala Soco',
      'nav.contact': 'Xiriir',
      'nav.cta': 'Nala Soo Xiriir',
      'intro.skip': 'Ka Bood Hordhaca',
      'hero.kicker': 'Muqdisho · Soomaaliya',
      'hero.company': 'ROYAL ELEVATOR & ESCALATOR LTD',
      'hero.tagline': 'Kor u Qaadista Rajadaada.',
      'hero.sub': 'Xalal Lagu Kalsoonaan Karo oo ku Saabsan Wiishashka.',
      'hero.cta1': 'Arag Adeegyadeenna',
      'hero.cta2': 'Nala Soo Xiriir',
      'hero.note': 'Kalsooni dhisme kasta oo dabaq ah.',
      'hero.scroll': 'U guur qaybta nagu saabsan',
      'about.kicker': 'Ku Saabsan',
      'about.title': 'Ku Saabsan Royal Elevator & Escalator Ltd',
      'about.badge1': 'Fadhigeedu Soomaaliya',
      'about.badge2': 'Waxay la shaqeysaa shirkado caalami ah oo wax soo saara oo la xushay',
      'about.p1': 'Royal Elevator & Escalator Ltd waa shirkad fadhigeedu yahay Soomaaliya, kuna takhasustay bixinta xalal casri ah, tayo leh, isla markaana lagu kalsoonaan karo oo la xiriira wiishashka iyo nidaamyada kor iyo hoos loogu kala goosho dabaqyada.',
      'about.p2': "Waxaan adeegyo u fidinnaa dhismayaasha guryaha, ganacsiga, hoteellada, xarumaha caafimaadka iyo hay'adaha kala duwan. Adeegyadeennu waxay ka bilaabmaan xulashada qalabka ku habboon mashruuca iyo qorsheynta farsamo, ilaa keenista qalabka, rakibidda, tijaabinta, hawlgelinta iyo dayactirka joogtada ah.",
      'about.p3': 'Annagoo la shaqeyna shirkado caalami ah oo la xushay, waxaan macaamiisheenna u soo bandhignaa qalab iyo xalal ku habboon baahiyaha mashruuc kasta iyo miisaaniyadda macmiilka, annagoo aan ka tanaasulin tayada, badbaadada iyo waxqabadka qalabka.',
      'about.p4': 'Waxaan isku darnaa tiknoolajiyad casri ah, khibrad farsamo, adeeg lagu kalsoonaan karo iyo fahamka baahida macaamiisha, si loo helo nidaam gaadiid-dabaqeed oo hufan, ammaan ah, isla markaana si joogto ah u shaqeeya.',
      'about.p5': "Royal Elevator & Escalator waxaa naga go'an inaan dadka u fududeyno inay si ammaan ah, raaxo leh oo hufan ugu kala gudbaan dabaqyada, annagoo dhiseyna xiriir waqti dheer ah oo ku saleysan kalsooni, adeeg xirfadeed iyo qanacsanaanta macaamiisha.",
      'about.p6': 'Royal Elevator & Escalator – Kor u Qaadista Rajadaada.',
      'services.kicker': 'Adeegyada',
      'services.title': 'Xalal buuxa oo gaadiidka dabaqeed',
      'services.lead': 'Laga bilaabo xulashada qalabka ilaa dayactirka muddada dheer, waxaan taageernaa marxalad kasta oo mashruucaaga wiishashka iyo escalator-ka ah.',
      'svc1.title': 'Keenista Wiishashka iyo Escalator-ka',
      'svc1.desc': 'Wiishash iyo escalator si taxadar leh loo doortay oo ka yimid shirkado caalami ah oo lagu kalsoonaan karo, ku habboon dhismahaaga, isticmaalka iyo miisaaniyaddaada.',
      'svc1.short': 'Keenista',
      'svc2.title': 'Rakibid Xirfadeed',
      'svc2.desc': 'Rakibid sax ah oo ammaan ah oo ay sameeyaan farsamoyaqaanno khibrad leh, isla markaana la jaanqaadaya jadwalka mashruucaaga.',
      'svc2.short': 'Rakibid',
      'svc3.title': 'Dayactir iyo Cilad-bixin',
      'svc3.desc': 'Dayactir ka hortag ah, baaritaanno iyo cilad-bixin degdeg ah oo qalabka ka dhigta mid ammaan ah oo lagu kalsoonaan karo.',
      'svc3.short': 'Dayactir',
      'svc4.title': 'Casriyeynta Wiishashka',
      'svc4.desc': 'Casriyee nidaamyada duugoobay iyadoo la adeegsanayo kontorool casri ah, matoorro hufan iyo gudaha la cusboonaysiiyay.',
      'svc4.short': 'Casriyeyn',
      'svc5.title': 'Tijaabinta iyo Hawlgelinta',
      'svc5.desc': 'Tijaabin buuxda iyo hawlgelin si loo xaqiijiyo waxqabadka, badbaadada iyo wareejin hufan.',
      'svc5.short': 'Tijaabin',
      'svc6.title': 'Adeegga Macaamiisha ee Rakibidda Kadib',
      'svc6.desc': 'Taageero iyo adeeg joogto ah rakibidda kadib, si loo hubiyo waxqabad waqti dheer iyo kalsooni.',
      'svc6.short': 'Adeeg Kadib',
      'why.kicker': 'Sababta Royal',
      'why.title': 'Loogu talagalay badbaadada. Looguna dhisay waqti dheer.',
      'why.lead': 'Qiimahaannu wuxuu ka imanayaa sida aan u shaqeyno — si taxadar leh, ammaan ah, iyo iyadoo la tixgelinayo waxqabadka dhismahaaga muddada dheer.',
      'why1.title': 'Xalal Lagu Kalsoonaan Karo',
      'why1.desc': 'Qalab iyo adeegyo lagu kalsoonaan karo oo loogu talagalay inay si joogto ah u shaqeeyaan maalin kasta.',
      'why2.title': 'Adeeg Xirfadeed',
      'why2.desc': 'Xirfadlayaal khibrad leh oo qorsheeya, rakiba oo taageera mashruuc kasta si taxadar leh.',
      'why3.title': 'Qalab Ku Habboon Baahidaada',
      'why3.desc': 'Qalab iyo xalal ku habboon baahiyaha mashruucaaga iyo miisaaniyaddaada.',
      'why4.title': 'Hab Ku Saleysan Badbaadada',
      'why4.desc': 'Badbaadada waxay ku dhex jirtaa marxalad kasta, laga bilaabo qorsheynta ilaa dayactirka joogtada ah.',
      'why5.title': 'Taageero Joogto ah oo Macmiilka',
      'why5.desc': 'Taageero iyo adeeg degdeg ah oo sii socda muddo dheer rakibidda kadib.',
      'social.kicker': 'Baraha Bulshada',
      'social.title': 'Kula Xiriir Royal',
      'social.lead': 'La soco Royal Elevator & Escalator si aad u hesho warar cusub, adeegyo iyo warbixinno mashruucyo.',
      'qr.kicker': 'Wadaag',
      'qr.title': 'Isticmaal QR Code-ka si aad u furto boggan',
      'qr.lead': 'Isticmaal code-ka si aad u furto boggan shirkadda qalab kale, ama soo deji nuqul diyaarsan oo loogu talagalay boodhadhka iyo agabka ganacsiga.',
      'qr.note': 'QR Code-ku wuxuu had iyo jeer tilmaamayaa bogga rasmiga ah ee Royal Elevator, wuuna sii shaqeynayaa marka bogga la cusboonaysiiyo.',
      'qr.png': 'Soo Deji PNG',
      'qr.svg': 'Soo Deji SVG',
      'qr.alt': 'QR Code isku xira bogga Royal Elevator',
      'contact.kicker': 'Xiriir',
      'contact.title': 'Aan ka hadalno mashruucaaga',
      'contact.lead': 'Wac, fariin soo dir ama na soo booqo — kooxdeennu diyaar bay u tahay inay ka hadasho dhismahaaga iyo baahiyahaaga gaadiidka dabaqeed.',
      'contact.phoneLabel': 'Telefoon / WhatsApp',
      'contact.locationLabel': 'Goobta',
      'contact.address': 'Taleex, Towxiid Tower, Dabaqa 2aad, Muqdisho, Soomaaliya.',
      'contact.emailLabel': 'Iimayl',
      'contact.call': 'Hadda Wac',
      'contact.whatsappAria': 'Royal Elevator kala hadal WhatsApp',
      'contact.copy': 'Koobi Lambarka',
      'contact.share': 'La Wadaag Bogga',
      'contact.directions': 'Hel Jihada',
      'contact.formTitle': 'Dir fariin',
      'contact.formLead': 'Ma doorbideysaa inaad qorto? Noo dir fariin gaaban waanan kula soo xiriiri doonaa.',
      'form.name': 'Magaca oo buuxa',
      'form.email': 'Iimayl',
      'form.phone': 'Telefoon',
      'form.message': 'Fariin',
      'form.placeholderName': 'Magacaaga',
      'form.placeholderEmail': 'you@example.com',
      'form.placeholderPhone': '+252 …',
      'form.placeholderMessage': 'Noo sheeg dhismahaaga iyo waxa aad u baahan tahay…',
      'form.send': 'Dir Fariin',
      'form.sending': 'Dirayo…',
      'form.note': "Macluumaadkaaga waxaa loo isticmaalaa kaliya in lagaga jawaabo su'aashaada.",
      'form.success': 'Mahadsanid — fariintaada waa la diray. Dhawaan waan kula soo xiriiri doonaa.',
      'form.error': 'Waan ka xunnahay, wax baa qaldan. Fadlan isku day mar kale ama si toos ah nala soo xiriir telefoon ama WhatsApp.',
      'form.required': 'Fadlan buuxi goobaha loo baahan yahay.',
      'form.invalidEmail': 'Fadlan geli iimayl sax ah.',
      'footer.about': 'Xalal wiishash iyo escalator oo lagu kalsoonaan karo, casri ah oo tayo leh oo loogu talagalay Soomaaliya.',
      'footer.explore': 'Baar',
      'footer.services': 'Adeegyada',
      'footer.contact': 'Xiriir',
      'footer.address': 'Taleex, Towxiid Tower, Dabaqa 2aad, Muqdisho',
      'footer.rights': 'Xuquuqda oo dhan way dhowran tahay.',
      'footer.credit': 'Xuquuqda daabacaadda © Fariid Tech',
      'toast.copied': 'Lambarka telefoonka waa la koobiyay',
      'toast.copyFailed': 'Lama koobiyi karin — fadlan gacanta ku dooro lambarka.',
      'toast.shareCopied': 'Xiriirka bogga waa la koobiyay'
    }
  };

  var currentLang = 'en';

  function t(key) {
    var dict = I18N[currentLang] || I18N.en;
    return dict[key] != null ? dict[key] : (I18N.en[key] != null ? I18N.en[key] : key);
  }

  function setMeta(selector, value) {
    var node = document.querySelector(selector);
    if (node && value) node.setAttribute('content', value);
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) lang = 'en';
    currentLang = lang;
    var dict = I18N[lang];

    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      var key = node.getAttribute('data-i18n');
      if (dict[key] != null) node.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (node) {
      var key = node.getAttribute('data-i18n-placeholder');
      if (dict[key] != null) node.setAttribute('placeholder', dict[key]);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (node) {
      var key = node.getAttribute('data-i18n-aria');
      if (dict[key] != null) node.setAttribute('aria-label', dict[key]);
    });

    if (dict['meta.title']) document.title = dict['meta.title'];
    setMeta('meta[name="description"]', dict['meta.description']);
    setMeta('meta[property="og:title"]', dict['meta.title']);
    setMeta('meta[property="og:description"]', dict['meta.description']);
    setMeta('meta[property="og:locale"]', lang === 'so' ? 'so_SO' : 'en_US');
    setMeta('meta[name="twitter:title"]', dict['meta.title']);
    setMeta('meta[name="twitter:description"]', dict['meta.description']);

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    var submit = document.getElementById('cf-submit');
    if (submit && !submit.disabled) submit.textContent = dict['form.send'];

    var status = document.getElementById('form-status');
    if (status) {
      status.textContent = '';
      status.className = 'form-status';
    }

    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  }

  function getStoredLanguage() {
    try {
      var stored = localStorage.getItem(LANG_KEY);
      if (stored === 'en' || stored === 'so') return stored;
    } catch (e) {}
    return 'en';
  }

  function showToast(message) {
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 3000);
  }

  /* ---------------- Intro ---------------- */
  function initIntro() {
    var intro = document.getElementById('intro');
    var root = document.documentElement;
    var page = document.getElementById('page');
    if (!intro) return;

    var finished = false;
    var timers = [];

    function later(ms, fn) {
      timers.push(window.setTimeout(fn, ms));
    }

    function releasePage() {
      if (page && 'inert' in page) page.inert = false;
      document.body.classList.remove('intro-active');
    }

    function finish(instant) {
      if (finished) return;
      finished = true;
      timers.forEach(function (id) { window.clearTimeout(id); });
      timers = [];
      root.classList.remove('intro-pending');
      root.classList.add('intro-complete');
      releasePage();
      if (instant) intro.classList.add('is-revealing');
      else window.setTimeout(function () { intro.classList.add('is-revealing'); }, 550);
      window.setTimeout(function () { intro.style.display = 'none'; }, instant ? 900 : 1350);
      try { sessionStorage.setItem(INTRO_KEY, '1'); } catch (e) {}
    }

    function skipIntro() {
      if (!root.classList.contains('intro-pending')) return;
      intro.classList.add('is-revealing');
      finish(true);
    }

    var skip = document.getElementById('intro-skip');
    if (skip) skip.addEventListener('click', skipIntro);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && root.classList.contains('intro-pending')) skipIntro();
    });

    if (!root.classList.contains('intro-pending')) {
      releasePage();
      return;
    }

    document.body.classList.add('intro-active');
    if (page && 'inert' in page) page.inert = true;

    var floor = document.getElementById('intro-floor');
    function setFloor(value) {
      if (floor) floor.textContent = String(value);
    }

    later(220, function () {
      intro.classList.add('is-moving');
      setFloor(4);
    });
    later(620, function () { setFloor(3); });
    later(1040, function () { setFloor(2); });
    later(1420, function () {
      intro.classList.remove('is-moving');
      intro.classList.add('is-arrived');
      setFloor(2);
    });
    later(2050, function () { intro.classList.add('is-doors-open'); });
    later(3600, finish);
    later(8000, finish);
  }

  /* ---------------- Header & navigation ---------------- */
  function initHeader() {
    var header = document.getElementById('site-header');
    var toggle = document.getElementById('nav-toggle');
    var menu = document.getElementById('mobile-menu');

    function onScroll() {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    function closeMenu() {
      if (!menu || menu.hidden) return;
      menu.hidden = true;
      if (header) header.classList.remove('menu-open');
      if (toggle) {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', t('nav.open'));
      }
    }

    if (toggle && menu) {
      toggle.addEventListener('click', function () {
        var open = menu.hidden;
        menu.hidden = !open;
        if (header) header.classList.toggle('menu-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? t('nav.close') : t('nav.open'));
      });
      menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeMenu);
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeMenu();
      });
    }
  }

  function initScrollSpy() {
    var sections = document.querySelectorAll('main section[id]');
    var links = document.querySelectorAll('.nav-links .nav-link[href^="#"]');
    if (!('IntersectionObserver' in window) || !sections.length) return;

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        links.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-46% 0px -50% 0px' });

    sections.forEach(function (section) { spy.observe(section); });
  }

  /* ---------------- Reveal on scroll ---------------- */
  function initReveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) return;

    document.documentElement.classList.add('reveal-ready');

    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (node) { node.classList.add('is-in'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });

    nodes.forEach(function (node) { observer.observe(node); });
  }

  /* ---------------- QR code ---------------- */
  function initQr() {
    var wrap = document.getElementById('qr-canvas');
    if (!wrap) return;

    var pngBtn = document.getElementById('qr-download-png');
    var svgBtn = document.getElementById('qr-download-svg');
    var urlLabel = document.getElementById('qr-url');

    if (urlLabel) {
      try { urlLabel.textContent = new URL(SITE_URL).host; } catch (e) {}
    }

    if (typeof qrcode !== 'function') {
      if (pngBtn) pngBtn.disabled = true;
      if (svgBtn) svgBtn.disabled = true;
      return;
    }

    var qr = qrcode(0, 'H');
    qr.addData(SITE_URL, 'Byte');
    qr.make();

    var count = qr.getModuleCount();

    function paint(scale) {
      var margin = 4 * scale;
      var size = count * scale + margin * 2;
      var canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, size, size);
      ctx.save();
      ctx.translate(margin, margin);
      qr.renderTo2dContext(ctx, scale);
      ctx.restore();
      return canvas;
    }

    var display = paint(14);
    display.style.maxWidth = '232px';
    wrap.innerHTML = '';
    wrap.appendChild(display);

    function saveBlob(blob, filename) {
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1200);
    }

    if (pngBtn) {
      pngBtn.addEventListener('click', function () {
        var canvas = paint(24);
        if (canvas.toBlob) {
          canvas.toBlob(function (blob) {
            if (blob) saveBlob(blob, 'royal-elevator-qr.png');
          }, 'image/png');
        } else {
          var link = document.createElement('a');
          link.href = canvas.toDataURL('image/png');
          link.download = 'royal-elevator-qr.png';
          document.body.appendChild(link);
          link.click();
          link.remove();
        }
      });
    }

    if (svgBtn) {
      svgBtn.addEventListener('click', function () {
        var svg = qr.createSvgTag({ cellSize: 20, margin: 80 });
        saveBlob(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), 'royal-elevator-qr.svg');
      });
    }
  }

  /* ---------------- Contact actions ---------------- */
  function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(value);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = value;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.left = '-9999px';
      document.body.appendChild(area);
      area.select();
      try {
        var ok = document.execCommand('copy');
        document.body.removeChild(area);
        ok ? resolve() : reject(new Error('copy-failed'));
      } catch (err) {
        document.body.removeChild(area);
        reject(err);
      }
    });
  }

  function initContactActions() {
    var copyBtn = document.getElementById('copy-phone');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyText(PHONE_DISPLAY).then(function () {
          showToast(t('toast.copied'));
        }).catch(function () {
          showToast(t('toast.copyFailed'));
        });
      });
    }

    var shareBtn = document.getElementById('share-profile');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        var shareData = {
          title: 'Royal Elevator & Escalator Ltd',
          text: t('hero.tagline'),
          url: SITE_URL
        };
        if (navigator.share) {
          navigator.share(shareData).catch(function () {});
        } else {
          copyText(SITE_URL).then(function () {
            showToast(t('toast.shareCopied'));
          }).catch(function () {
            showToast(t('toast.copyFailed'));
          });
        }
      });
    }
  }

  /* ---------------- Contact form ---------------- */
  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var nameField = document.getElementById('cf-name');
    var emailField = document.getElementById('cf-email');
    var phoneField = document.getElementById('cf-phone');
    var messageField = document.getElementById('cf-message');
    var honeyField = document.getElementById('cf-website');
    var status = document.getElementById('form-status');
    var submit = document.getElementById('cf-submit');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (status) {
        status.className = 'form-status';
        status.textContent = '';
      }

      var name = nameField ? nameField.value.trim() : '';
      var email = emailField ? emailField.value.trim() : '';
      var phone = phoneField ? phoneField.value.trim() : '';
      var message = messageField ? messageField.value.trim() : '';

      [nameField, emailField, messageField].forEach(function (field) {
        if (field) field.classList.remove('is-invalid');
      });

      var valid = true;
      if (!name && nameField) { nameField.classList.add('is-invalid'); valid = false; }
      if (!message && messageField) { messageField.classList.add('is-invalid'); valid = false; }
      if ((!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) && emailField) {
        emailField.classList.add('is-invalid');
        valid = false;
      }

      if (!valid) {
        if (status) {
          status.className = 'form-status err';
          status.textContent = (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) && email
            ? t('form.invalidEmail')
            : t('form.required');
        }
        return;
      }

      if (honeyField && honeyField.value) {
        form.reset();
        return;
      }

      if (submit) {
        submit.disabled = true;
        submit.textContent = t('form.sending');
      }

      var payload = new FormData();
      payload.append('name', name);
      payload.append('email', email);
      payload.append('phone', phone);
      payload.append('message', message);

      fetch('contact.php', {
        method: 'POST',
        body: payload,
        headers: { 'Accept': 'application/json' }
      })
        .then(function (response) {
          return response.json().catch(function () { throw new Error('bad-response'); });
        })
        .then(function (data) {
          if (data && data.ok) {
            if (status) {
              status.className = 'form-status ok';
              status.textContent = t('form.success');
            }
            form.reset();
          } else {
            throw new Error((data && data.error) || 'send-failed');
          }
        })
        .catch(function () {
          if (status) {
            status.className = 'form-status err';
            status.textContent = t('form.error');
          }
        })
        .then(function () {
          if (submit) {
            submit.disabled = false;
            submit.textContent = t('form.send');
          }
        });
    });
  }

  /* ---------------- Footer ---------------- */
  function initFooter() {
    var year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* ---------------- Boot ---------------- */
  applyLanguage(getStoredLanguage());

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLanguage(btn.getAttribute('data-lang'));
    });
  });

  initIntro();
  initHeader();
  initReveal();
  initScrollSpy();
  initQr();
  initContactActions();
  initContactForm();
  initFooter();
})();
