/* Royal Elevator — interactions */
(function () {
  'use strict';

  var SITE_URL = 'https://royalelevator.so/';
  var PHONE_DISPLAY = '+252 615 595 976';
  var WHATSAPP_URL = 'https://wa.me/252615595976';
  var LANG_KEY = 'royalLang';
  var INTRO_KEY = 'royalIntroSeen';

  var I18N = {
    en: {
      'meta.title': 'Royal Elevator — Elevating Your Expectations | Mogadishu, Somalia',
      'meta.description': 'Royal Elevator delivers reliable, innovative and high-quality elevator and escalator solutions across Somalia — supply, installation, maintenance, modernization, testing and after-sales support.',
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
      'nav.profile': 'Company Profile',
      'nav.cta': 'Get in Touch',
      'brand.sub': 'Somalia',
      'intro.skip': 'Skip Intro',
      'hero.kicker': 'Mogadishu · Somalia',
      'hero.company': 'ROYAL ELEVATOR',
      'hero.tagline': 'Elevating Your Expectations.',
      'hero.sub': 'Reliable Vertical Transportation Solutions.',
      'hero.cta1': 'Explore Our Services',
      'hero.cta2': 'Contact Us',
      'hero.note': 'Engineering trust in every floor.',
      'hero.scroll': 'Scroll to about section',
      'hero.stat1': 'Projects Delivered',
      'hero.stat2': 'Service Coverage',
      'hero.stat3': 'Safety First',
      'about.kicker': 'About Us',
      'about.title': 'About Royal Elevator',
      'about.badge1': 'Somalia-based',
      'about.badge2': 'Working with selected international manufacturing partners',
      'about.p1': 'Royal Elevator is a Somalia-based vertical transportation company dedicated to delivering reliable, innovative, and high-quality elevator and escalator solutions.',
      'about.p2': 'We serve residential, commercial, hospitality, healthcare, and institutional developments, providing comprehensive services ranging from equipment selection and technical planning to supply, installation, testing, commissioning, and ongoing maintenance.',
      'about.p3': 'Working with selected international manufacturing partners, we provide tailored equipment and transportation solutions designed to meet different project requirements and client budgets without compromising our commitment to quality, safety, and performance.',
      'about.p4': 'Our approach combines modern technology, professional expertise, dependable service, and customer-focused solutions to ensure smooth and efficient vertical transportation.',
      'about.p5': 'At Royal Elevator, we are committed to moving people safely, comfortably, and efficiently while building lasting relationships through professional service and customer satisfaction.',
      'about.p6': 'Royal Elevator – Elevating Your Expectations.',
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
      'esc.kicker': 'Escalator Services',
      'esc.title': 'Escalator services for commercial and public buildings',
      'esc.lead': 'From equipment selection to handover and ongoing care, we support every stage of your escalator project.',
      'esc1.title': 'Escalator Supply',
      'esc1.desc': 'Supply of escalators for commercial and public buildings. Equipment selection according to project requirements.',
      'esc2.title': 'Escalator Installation',
      'esc2.desc': 'Professional installation and site coordination.',
      'esc3.title': 'Escalator Maintenance & Repair',
      'esc3.desc': 'Preventive maintenance. Inspection and troubleshooting. Repair and servicing.',
      'esc4.title': 'Escalator Modernization',
      'esc4.desc': 'Upgrading existing escalator systems and components.',
      'esc5.title': 'Testing & Commissioning',
      'esc5.desc': 'Testing, inspection and commissioning before handover.',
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
      'social.lead': 'Follow Royal Elevator for company updates, service highlights and project news.',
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
      'profile.meta.title': 'Company Profile | Royal Elevator — Mogadishu, Somalia',
      'profile.meta.description': 'View the official Royal Elevator Company Profile (10-page PDF) — reliable elevator and escalator solutions across Somalia.',
      'profile.eyebrow': 'Company Profile',
      'profile.view': 'View Company Profile',
      'profile.intro.kicker': 'Company Introduction',
      'profile.intro.title': 'Vertical transportation solutions for Somalia',
      'profile.intro.p1': 'Royal Elevator is a Somalia-based vertical transportation company dedicated to delivering reliable, innovative and high-quality elevator and escalator solutions.',
      'profile.intro.p2': 'From our base in Mogadishu, we support residential, commercial, hospitality, healthcare and institutional developments across Somalia — from equipment selection and technical planning to supply, installation, testing, commissioning, maintenance and modernization.',
      'profile.intro.p3': 'Working with selected international manufacturing partners, we provide tailored equipment and practical support for every stage of the project lifecycle.',
      'profile.intro.photo1': 'Elevator cabins and doors',
      'profile.intro.photo2': 'Escalator systems',
      'profile.services.kicker': 'Our Services',
      'profile.services.title': 'What we do',
      'profile.services.lead': 'Practical support at every stage of your elevator or escalator project.',
      'profile.svc1.title': 'Elevator Supply & Installation',
      'profile.svc1.desc': 'Supply and professional installation of elevators for residential, commercial and institutional buildings, matched to your project requirements.',
      'profile.svc2.title': 'Escalator Solutions',
      'profile.svc2.desc': 'Supply, installation, maintenance, modernization and commissioning of escalators for commercial and public buildings.',
      'profile.svc3.title': 'Maintenance & Repair',
      'profile.svc3.desc': 'Preventive maintenance, inspections, troubleshooting and responsive repairs for elevators and escalators.',
      'profile.svc4.title': 'Modernization',
      'profile.svc4.desc': 'Upgrading existing elevator and escalator systems, controls and components for improved reliability and performance.',
      'profile.why.kicker': 'Why Choose Royal',
      'profile.why.title': 'Careful execution. Local support. Long-term care.',
      'profile.why.lead': 'A practical, service-led approach to vertical transportation in Somalia.',
      'profile.why1.title': 'Technical Execution',
      'profile.why1.desc': 'Planning, installation, testing and commissioning carried out with careful coordination and attention to safety.',
      'profile.why2.title': 'Local Support in Somalia',
      'profile.why2.desc': 'Based in Mogadishu, we support residential, commercial, hospitality, healthcare and institutional developments across Somalia.',
      'profile.why3.title': 'Long-Term Maintenance',
      'profile.why3.desc': 'Preventive maintenance, inspections and responsive service that support reliable long-term performance.',
      'profile.contact.kicker': 'Contact',
      'profile.contact.title': "Let's discuss your project",
      'profile.contact.lead': 'Call, message or visit us — our team is ready to discuss your building and vertical transportation requirements.',
      'profile.contact.cta': 'Contact Us',
      'profile.qr.title': 'Share this profile',
      'profile.qr.note': 'Scan to open the official company profile.',
      'solutions.kicker': 'Technical & Smart Solutions',
      'solutions.title': 'Beyond vertical transportation',
      'solutions.lead': 'Royal Elevator also delivers integrated technical and smart building solutions — from interiors and security to electrical and automation — for homes, offices and commercial projects across Somalia.',
      'solutions.note': 'Elevator and escalator services remain our core specialty — these additional solutions let us support more of your building under one trusted team.',
      'solutions.quote': 'Request a Quote',
      'solutions.included': 'Included services',
      'solutions.new': 'New',
      'solutions.s1.title': 'Gypsum & Interior Decoration',
      'solutions.s1.desc': 'Elegant gypsum ceilings, decorative walls and complete interior finishing that elevate any space.',
      'solutions.s1.i1': 'Gypsum ceiling installation',
      'solutions.s1.i2': 'Decorative wall designs',
      'solutions.s1.i3': 'Interior finishing works',
      'solutions.s1.i4': 'Modern lighting design',
      'solutions.s2.title': 'CCTV & Security Systems',
      'solutions.s2.desc': 'Reliable surveillance and security systems that protect your property around the clock.',
      'solutions.s2.i1': 'CCTV supply and installation',
      'solutions.s2.i2': 'IP camera systems',
      'solutions.s2.i3': 'DVR / NVR configuration',
      'solutions.s2.i4': 'Remote surveillance and monitoring',
      'solutions.s3.title': 'Smart Locks & Access Control',
      'solutions.s3.desc': 'Modern, keyless entry and access control for safer, smarter buildings.',
      'solutions.s3.i1': 'Fingerprint and digital door locks',
      'solutions.s3.i2': 'RFID access systems',
      'solutions.s3.i3': 'Biometric access control',
      'solutions.s3.i4': 'Smart entry solutions',
      'solutions.s4.title': 'Electrical Installation & Maintenance',
      'solutions.s4.desc': 'Safe, code-compliant wiring and power systems, installed and maintained by professionals.',
      'solutions.s4.i1': 'Residential and commercial wiring',
      'solutions.s4.i2': 'Lighting and power systems',
      'solutions.s4.i3': 'Distribution board installation',
      'solutions.s4.i4': 'Electrical maintenance and troubleshooting',
      'solutions.s5.title': 'Smart Home Automation',
      'solutions.s5.desc': 'Connected living with intelligent lighting, switches and automated everyday comfort.',
      'solutions.s5.i1': 'Smart lighting systems',
      'solutions.s5.i2': 'Smart switches and sockets',
      'solutions.s5.i3': 'Automated curtains',
      'solutions.s5.i4': 'Integrated home automation',
      'solutions.s6.title': 'Technical & Building Solutions',
      'solutions.s6.desc': 'End-to-end technical support, equipment supply and on-site project coordination.',
      'solutions.s6.i1': 'Technical consultation',
      'solutions.s6.i2': 'Equipment supply',
      'solutions.s6.i3': 'Site inspection and project coordination',
      'solutions.s6.i4': 'Installation and maintenance services',
      'toast.copied': 'Phone number copied',
      'toast.copyFailed': 'Unable to copy — please select the number manually.',
      'toast.shareCopied': 'Profile link copied'
    },
    so: {
      'meta.title': 'Royal Elevator — Kor u Qaadista Rajadaada | Muqdisho, Soomaaliya',
      'meta.description': 'Royal Elevator waxay Soomaaliya ka bixisaa xalal wiishash iyo escalator oo lagu kalsoonaan karo, casri ah oo tayo leh — keenista, rakibidda, dayactirka, casriyeynta, tijaabinta iyo taageerada macaamiisha.',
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
      'nav.profile': 'Profile-ka Shirkadda',
      'nav.cta': 'Nala Soo Xiriir',
      'brand.sub': 'Soomaaliya',
      'intro.skip': 'Ka Bood Hordhaca',
      'hero.kicker': 'Muqdisho · Soomaaliya',
      'hero.company': 'ROYAL ELEVATOR',
      'hero.tagline': 'Kor u Qaadista Rajadaada.',
      'hero.sub': 'Xalal Lagu Kalsoonaan Karo oo ku Saabsan Wiishashka.',
      'hero.cta1': 'Arag Adeegyadeenna',
      'hero.cta2': 'Nala Soo Xiriir',
      'hero.note': 'Kalsooni dhisme kasta oo dabaq ah.',
      'hero.scroll': 'U guur qaybta nagu saabsan',
      'hero.stat1': 'Mashruucyo la Dhammeeyay',
      'hero.stat2': 'Gaaritaanka Adeegga',
      'hero.stat3': 'Badbaado Marka Hore',
      'about.kicker': 'Ku Saabsan',
      'about.title': 'Ku Saabsan Royal Elevator',
      'about.badge1': 'Fadhigeedu Soomaaliya',
      'about.badge2': 'Waxay la shaqeysaa shirkado caalami ah oo wax soo saara oo la xushay',
      'about.p1': 'Royal Elevator waa shirkad fadhigeedu yahay Soomaaliya, kuna takhasustay bixinta xalal casri ah, tayo leh, isla markaana lagu kalsoonaan karo oo la xiriira wiishashka iyo nidaamyada kor iyo hoos loogu kala goosho dabaqyada.',
      'about.p2': "Waxaan adeegyo u fidinnaa dhismayaasha guryaha, ganacsiga, hoteellada, xarumaha caafimaadka iyo hay'adaha kala duwan. Adeegyadeennu waxay ka bilaabmaan xulashada qalabka ku habboon mashruuca iyo qorsheynta farsamo, ilaa keenista qalabka, rakibidda, tijaabinta, hawlgelinta iyo dayactirka joogtada ah.",
      'about.p3': 'Annagoo la shaqeyna shirkado caalami ah oo la xushay, waxaan macaamiisheenna u soo bandhignaa qalab iyo xalal ku habboon baahiyaha mashruuc kasta iyo miisaaniyadda macmiilka, annagoo aan ka tanaasulin tayada, badbaadada iyo waxqabadka qalabka.',
      'about.p4': 'Waxaan isku darnaa tiknoolajiyad casri ah, khibrad farsamo, adeeg lagu kalsoonaan karo iyo fahamka baahida macaamiisha, si loo helo nidaam gaadiid-dabaqeed oo hufan, ammaan ah, isla markaana si joogto ah u shaqeeya.',
      'about.p5': "Royal Elevator waxaa naga go'an inaan dadka u fududeyno inay si ammaan ah, raaxo leh oo hufan ugu kala gudbaan dabaqyada, annagoo dhiseyna xiriir waqti dheer ah oo ku saleysan kalsooni, adeeg xirfadeed iyo qanacsanaanta macaamiisha.",
      'about.p6': 'Royal Elevator – Kor u Qaadista Rajadaada.',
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
      'esc.kicker': 'Adeegyada Escalator-ka',
      'esc.title': 'Adeegyo escalator oo loogu talagalay dhismayaasha ganacsiga iyo kuwa dadweynaha',
      'esc.lead': 'Laga bilaabo xulashada qalabka ilaa wareejinta iyo ilaalinta joogtada ah, waxaan taageernaa marxalad kasta oo mashruucaaga escalator-ka ah.',
      'esc1.title': 'Keenista Escalator-ka',
      'esc1.desc': 'Keenista escalator-ka loogu talagalay dhismayaasha ganacsiga iyo kuwa dadweynaha. Xulashada qalabka iyadoo loo eegayo baahiyaha mashruuca.',
      'esc2.title': 'Rakibidda Escalator-ka',
      'esc2.desc': 'Rakibid xirfadeed iyo isuduwidda goobta.',
      'esc3.title': 'Dayactirka iyo Cilad-bixinta Escalator-ka',
      'esc3.desc': 'Dayactir ka hortag ah. Baaritaan iyo cilad-raadin. Cilad-bixin iyo adeeg.',
      'esc4.title': 'Casriyeynta Escalator-ka',
      'esc4.desc': 'Casriyeynta nidaamyada escalator-ka ee jira iyo qaybaha qalabka.',
      'esc5.title': 'Tijaabinta iyo Hawlgelinta',
      'esc5.desc': 'Tijaabin, baaritaan iyo hawlgelin ka hor wareejinta.',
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
      'social.lead': 'La soco Royal Elevator si aad u hesho warar cusub, adeegyo iyo warbixinno mashruucyo.',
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
      'profile.meta.title': 'Profile-ka Shirkadda | Royal Elevator — Muqdisho, Soomaaliya',
      'profile.meta.description': 'Eeg Profile-ka rasmiga ah ee Royal Elevator (PDF 10 bog) — xalal wiishash iyo escalator oo lagu kalsoonaan karo oo loogu talagalay Soomaaliya.',
      'profile.eyebrow': 'Profile-ka Shirkadda',
      'profile.view': 'Eeg Profile-ka Shirkadda',
      'profile.intro.kicker': 'Hordhaca Shirkadda',
      'profile.intro.title': 'Xalal gaadiid-dabaqeed oo loogu talagalay Soomaaliya',
      'profile.intro.p1': 'Royal Elevator waa shirkad fadhigeedu yahay Soomaaliya, kuna takhasustay bixinta xalal wiishash iyo escalator oo lagu kalsoonaan karo, casri ah oo tayo leh.',
      'profile.intro.p2': "Annagoo xarunteennu tahay Muqdisho, waxaan taageernaa dhismayaasha guryaha, ganacsiga, hoteellada, xarumaha caafimaadka iyo hay'adaha kala duwan ee Soomaaliya — laga bilaabo xulashada qalabka iyo qorsheynta farsamo ilaa keenista, rakibidda, tijaabinta, hawlgelinta, dayactirka iyo casriyeynta.",
      'profile.intro.p3': 'Annagoo la shaqeyna shirkado caalami ah oo wax soo saara oo la xushay, waxaan bixinaa qalab ku habboon baahida mashruuca iyo taageero wax ku ool ah marxalad kasta oo mashruuca.',
      'profile.intro.photo1': 'Qolalka iyo albaabbada wiishashka',
      'profile.intro.photo2': 'Nidaamyada escalator-ka',
      'profile.services.kicker': 'Adeegyadeenna',
      'profile.services.title': 'Waxa aan qabanno',
      'profile.services.lead': 'Taageero wax ku ool ah marxalad kasta oo mashruucaaga wiishashka ama escalator-ka ah.',
      'profile.svc1.title': 'Keenista iyo Rakibidda Wiishashka',
      'profile.svc1.desc': "Keenis iyo rakibid xirfadeed oo wiishash loogu talagalay dhismayaasha guryaha, ganacsiga iyo hay'adaha, iyadoo ku habboon baahiyaha mashruucaaga.",
      'profile.svc2.title': 'Xalalka Escalator-ka',
      'profile.svc2.desc': 'Keenis, rakibid, dayactir, casriyeyn iyo hawlgelin escalator-ka loogu talagalay dhismayaasha ganacsiga iyo kuwa dadweynaha.',
      'profile.svc3.title': 'Dayactir iyo Cilad-bixin',
      'profile.svc3.desc': 'Dayactir ka hortag ah, baaritaanno, cilad-raadin iyo cilad-bixin degdeg ah oo loogu talagalay wiishashka iyo escalator-ka.',
      'profile.svc4.title': 'Casriyeyn',
      'profile.svc4.desc': 'Casriyeynta nidaamyada wiishashka iyo escalator-ka ee jira, kontoroolada iyo qaybaha qalabka si loo horumariyo isku halaynta iyo waxqabadka.',
      'profile.why.kicker': 'Sababta Royal',
      'profile.why.title': 'Fulinta taxadar leh. Taageero maxalli ah. Ilaalin muddo dheer.',
      'profile.why.lead': 'Hab wax ku ool ah oo adeeg ku salaysan oo gaadiidka dabaqeedka Soomaaliya.',
      'profile.why1.title': 'Fulinta Farsamada',
      'profile.why1.desc': 'Qorsheyn, rakibid, tijaabin iyo hawlgelin oo la sameeyo isuduwid taxadar leh iyo feejignaan badbaado.',
      'profile.why2.title': 'Taageero Maxalli ah oo Soomaaliya',
      'profile.why2.desc': "Annagoo xarunteennu tahay Muqdisho, waxaan taageernaa dhismayaasha guryaha, ganacsiga, hoteellada, xarumaha caafimaadka iyo hay'adaha kala duwan ee Soomaaliya.",
      'profile.why3.title': 'Dayactir Muddo Dheer',
      'profile.why3.desc': 'Dayactir ka hortag ah, baaritaanno iyo adeeg degdeg ah oo taageera waxqabad lagu kalsoonaan karo muddo dheer.',
      'profile.contact.kicker': 'Xiriir',
      'profile.contact.title': 'Aan ka hadalno mashruucaaga',
      'profile.contact.lead': 'Wac, fariin soo dir ama na soo booqo — kooxdeennu diyaar bay u tahay inay ka hadasho dhismahaaga iyo baahiyahaaga gaadiidka dabaqeed.',
      'profile.contact.cta': 'Nala Soo Xiriir',
      'profile.qr.title': 'La Wadaag Profile-kan',
      'profile.qr.note': 'Isticmaal si aad u furto profile-ka rasmiga ah ee shirkadda.',
      'solutions.kicker': 'Xalalka Farsamada iyo Casriga',
      'solutions.title': 'Wax ka badan gaadiidka dabaqeedka',
      'solutions.lead': 'Royal Elevator waxay sidoo kale bixisaa xalal farsamo iyo dhismayaal casri ah oo isku dhafan — laga bilaabo qurxinta gudaha iyo ammaanka ilaa korontada iyo otomaatiga — loogu talagalay guryaha, xafiisyada iyo mashaariicda ganacsiga ee Soomaaliya.',
      'solutions.note': 'Adeegyada wiishashka iyo escalator-ka ayaa ah takhasuskeenna ugu muhiimsan — xalalkan dheeraadka ah waxay naga caawiyaan inaan dhismahaaga oo dhan ka taageerno koox kalsooni leh.',
      'solutions.quote': 'Codso Qiimo-sheeg',
      'solutions.included': 'Adeegyada lagu daray',
      'solutions.new': 'Cusub',
      'solutions.s1.title': 'Gypsum iyo Qurxinta Gudaha',
      'solutions.s1.desc': 'Saqafyo gypsum oo qurux badan, darbiyo qurxin ah iyo dhammaystir gudaha oo buuxa oo kor u qaada meel kasta.',
      'solutions.s1.i1': 'Rakibidda saqafka gypsum',
      'solutions.s1.i2': 'Naqshadaynta darbiyada qurxinta',
      'solutions.s1.i3': 'Shaqada dhammaystirka gudaha',
      'solutions.s1.i4': 'Naqshadaynta iftiinka casriga ah',
      'solutions.s2.title': 'CCTV iyo Nidaamyada Ammaanka',
      'solutions.s2.desc': 'Nidaamyo ammaan iyo ilaalin lagu kalsoonaan karo oo hantidaada ilaaliya habeen iyo maalin.',
      'solutions.s2.i1': 'Keenista iyo rakibidda CCTV',
      'solutions.s2.i2': 'Nidaamyada kaamerada IP',
      'solutions.s2.i3': 'Habaynta DVR / NVR',
      'solutions.s2.i4': 'Ilaalinta fog iyo la socodka',
      'solutions.s3.title': 'Quflada Casriga ah iyo Kontoroolka Gelitaanka',
      'solutions.s3.desc': 'Gelitaan casri ah oo aan fure lahayn iyo kontorool gelitaan oo dhismayaal ammaan iyo caqli badan.',
      'solutions.s3.i1': 'Quflada albaabada ee fingerprint iyo digital',
      'solutions.s3.i2': 'Nidaamyada gelitaanka RFID',
      'solutions.s3.i3': 'Kontoroolka gelitaanka biometric',
      'solutions.s3.i4': 'Xalal gelitaan casri ah',
      'solutions.s4.title': 'Rakibidda iyo Dayactirka Korontada',
      'solutions.s4.desc': 'Xadhig koronto oo ammaan ah oo waafaqsan shuruucda iyo nidaamyo tamar oo ay rakibeen oo dayactireen xirfadlayaal.',
      'solutions.s4.i1': 'Xadhig koronto guryaha iyo ganacsiga',
      'solutions.s4.i2': 'Nidaamyada iftiinka iyo tamarta',
      'solutions.s4.i3': 'Rakibidda sabuuradda qaybinta korontada',
      'solutions.s4.i4': 'Dayactirka korontada iyo cilad-bixinta',
      'solutions.s5.title': 'Otomaatiga Guryaha Casriga ah',
      'solutions.s5.desc': 'Nolol isku xiran oo leh iftiin caqli badan, furayaal iyo raaxo maalinle ah oo otomaatig ah.',
      'solutions.s5.i1': 'Nidaamyada iftiinka caqliga leh',
      'solutions.s5.i2': 'Furayaasha iyo socket-yada casriga ah',
      'solutions.s5.i3': 'Daahyada otomaatig ah',
      'solutions.s5.i4': 'Otomaatiga guriga oo isku dhafan',
      'solutions.s6.title': 'Xalalka Farsamada iyo Dhismaha',
      'solutions.s6.desc': 'Taageero farsamo oo dhamaystiran, keenista qalabka iyo isuduwidda mashruuca goobta.',
      'solutions.s6.i1': 'La-talin farsamo',
      'solutions.s6.i2': 'Keenista qalabka',
      'solutions.s6.i3': 'Baaritaanka goobta iyo isuduwidda mashruuca',
      'solutions.s6.i4': 'Adeegyada rakibidda iyo dayactirka',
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

  function getCanonicalUrl() {
    var link = document.querySelector('link[rel="canonical"]');
    return link && link.href ? link.href : SITE_URL;
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) lang = 'en';
    currentLang = lang;
    var dict = I18N[lang];
    var isProfile = document.documentElement.getAttribute('data-page') === 'profile';
    var title = isProfile ? dict['profile.meta.title'] : dict['meta.title'];
    var description = isProfile ? dict['profile.meta.description'] : dict['meta.description'];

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

    if (title) document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:locale"]', lang === 'so' ? 'so_SO' : 'en_US');
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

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

  function initProfileIndex() {
    var links = document.querySelectorAll('.profile-index-nav a[href^="#"]');
    var sections = document.querySelectorAll('[data-profile-section]');
    if (!links.length || !sections.length || !('IntersectionObserver' in window)) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        links.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-24% 0px -64% 0px' });

    sections.forEach(function (section) { observer.observe(section); });
  }

  function initPrint() {
    document.querySelectorAll('[data-print]').forEach(function (button) {
      button.addEventListener('click', function () { window.print(); });
    });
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
    var qrUrl = wrap.getAttribute('data-qr-url') || getCanonicalUrl();
    var fileBase = document.documentElement.getAttribute('data-page') === 'profile'
      ? 'royal-elevator-company-profile-qr'
      : 'royal-elevator-qr';

    if (urlLabel) {
      try {
        var parsed = new URL(qrUrl);
        urlLabel.textContent = parsed.pathname && parsed.pathname !== '/'
          ? parsed.host + parsed.pathname
          : parsed.host;
      } catch (e) {}
    }

    if (typeof qrcode !== 'function') {
      if (pngBtn) pngBtn.disabled = true;
      if (svgBtn) svgBtn.disabled = true;
      return;
    }

    var qr = qrcode(0, 'H');
    qr.addData(qrUrl, 'Byte');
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
            if (blob) saveBlob(blob, fileBase + '.png');
          }, 'image/png');
        } else {
          var link = document.createElement('a');
          link.href = canvas.toDataURL('image/png');
          link.download = fileBase + '.png';
          document.body.appendChild(link);
          link.click();
          link.remove();
        }
      });
    }

    if (svgBtn) {
      svgBtn.addEventListener('click', function () {
        var svg = qr.createSvgTag({ cellSize: 20, margin: 80 });
        saveBlob(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), fileBase + '.svg');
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
        var shareUrl = getCanonicalUrl();
        var shareData = {
          title: document.title,
          text: t('hero.tagline'),
          url: shareUrl
        };
        if (navigator.share) {
          navigator.share(shareData).catch(function () {});
        } else {
          copyText(shareUrl).then(function () {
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
  initProfileIndex();
  initPrint();
  initQr();
  initContactActions();
  initContactForm();
  initFooter();
})();
