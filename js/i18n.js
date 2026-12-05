/* 태일엔지니어링 - 한국어 / English 전환
 *
 * 사용법
 *  - 번역할 요소에 data-i18n="키" 를 붙인다. (내용은 innerHTML로 교체되므로 <br>, <span> 사용 가능)
 *  - 속성 번역은 data-i18n-attr="속성:키" (여러 개는 ; 로 구분)  예) data-i18n-attr="placeholder:form.msg.ph"
 *  - 한국어 문구는 HTML에 쓰인 그대로를 원본으로 쓰고, 아래 EN 사전에 영어만 추가하면 된다.
 *  - 선택한 언어는 localStorage 에 저장되고, URL ?lang=en 으로도 바로 열 수 있다.
 */
(function () {
  'use strict';

  var EN = {
    'meta.title': 'Taeil Engineering | UPS · AVR · Battery Sales & Service',
    'meta.desc': 'Taeil Engineering - sales, installation, inspection and maintenance of UPS, AVR and industrial batteries',
    'skip': 'Skip to content',
    'menu.open': 'Open menu',
    'menu.close': 'Close menu',

    'util.msg': 'UPS · AVR · Battery Sales & Service Specialist',
    'util.support': 'Support',
    'util.location': 'Location',
    'util.tel': 'Main',

    'brand.name': 'Taeil Engineering',
    'brand.home': 'Taeil Engineering home',
    'nav.label': 'Main menu',
    'nav.products': 'Products',
    'nav.solutions': 'Solutions',
    'nav.services': 'Services',
    'nav.support': 'Support',
    'nav.about': 'About Us',
    'cta.quote': 'Request a Quote',

    'mega.products.desc': 'Power protection that keeps critical equipment safe from outages and voltage fluctuations.',
    'mega.products.link': 'View all products',
    'mega.products.c1': 'Uninterruptible Power',
    'mega.products.ups1': 'UPS (Online / Line-interactive)',
    'mega.products.ups2': 'Rack-mount UPS',
    'mega.products.ups3': 'High-capacity 3-phase UPS',
    'mega.products.c2': 'Voltage Regulation',
    'mega.products.avr1': 'AVR (Automatic Voltage Regulator)',
    'mega.products.avr2': 'Constant Voltage Units',
    'mega.products.c3': 'Batteries · Accessories',
    'mega.products.bat1': 'UPS Replacement Batteries',
    'mega.products.bat2': 'Industrial Batteries',
    'mega.products.acc1': 'PDU · Surge Protectors',

    'mega.solutions.desc': 'Power protection designed around your site and load profile.',
    'mega.solutions.link': 'Explore solutions',
    'mega.solutions.c1': 'By Industry',

    'mega.services.desc': 'From installation and inspection to battery replacement and emergency dispatch.',
    'mega.services.link': 'Service overview',
    'mega.services.c1': 'Installation · Maintenance',
    'mega.services.s1': 'Installation · Commissioning',
    'mega.services.s2': 'Preventive Inspection',
    'mega.services.c2': 'Replacement · Emergency',
    'mega.services.s3': 'Battery Replacement · Disposal',
    'mega.services.s4': 'Emergency On-site Service',

    'mega.support.desc': 'Fast help with product selection, quotes and fault reports.',
    'mega.support.link': 'Go to Support',
    'mega.support.c1': 'Contact',
    'mega.support.s1': 'Quotes · Purchasing',
    'mega.support.s2': 'Service Request',
    'mega.support.c2': 'Help',
    'mega.support.s3': 'FAQ',
    'mega.support.s4': 'When to Replace Batteries',

    'mega.about.desc': 'Taeil Engineering, a power protection specialist building reliable power environments.',
    'mega.about.link': 'About Taeil',
    'mega.about.s1': 'Greeting',
    'mega.about.s2': 'Business Areas',

    'hero.title': 'Power that never stops,<br>protected by <span class="accent">Taeil Engineering</span>',
    'hero.desc': 'From sales of UPS, AVR and industrial batteries to installation, inspection and replacement — we take care of your power from start to finish so your equipment never stops.',
    'hero.btn1': 'Explore Products',
    'hero.btn2': 'Quote · Service Request',

    'quick.label': 'Quick links',
    'quick.1.t': 'Find Products',
    'quick.1.d': 'UPS · AVR · Batteries',
    'quick.2.t': 'Battery Replacement',
    'quick.2.d': 'Timing · On-site swap',
    'quick.3.t': 'Emergency Service',
    'quick.3.d': 'Fault report · Dispatch',
    'quick.4.t': 'Request a Quote',
    'quick.4.d': 'Tailored configuration',

    'products.title': 'Power Protection for Every Site',
    'products.desc': 'From small offices to data centers and industrial sites, we supply products matched to your load and environment.',
    'products.tabs': 'Product categories',
    'products.all': 'All',
    'products.tab.battery': 'Batteries',
    'products.tab.accessory': 'Accessories',
    'products.ups.alt': 'Rows of power equipment cabinets in a plant room',
    'products.ups.title': 'Uninterruptible Power Supply (UPS)',
    'products.ups.desc': 'Keeps power flowing through outages and brief interruptions to protect servers, network and control equipment.',
    'products.ups.s1': 'Online · Line-interactive',
    'products.ups.s2': 'Tower / Rack-mount',
    'products.ups.s3': 'Single-phase · 3-phase high capacity',
    'products.avr.alt': 'Electrical control panel with voltage control devices',
    'products.avr.title': 'Automatic Voltage Regulator (AVR)',
    'products.avr.desc': 'Holds output voltage steady when input fluctuates, preventing malfunctions and shortened life of precision equipment.',
    'products.avr.s1': 'Automatic voltage correction',
    'products.avr.s2': 'For precision, measurement and medical equipment',
    'products.avr.s3': 'Configured by capacity',
    'products.bat.alt': 'Battery bank with rows of terminals',
    'products.bat.title': 'UPS · Industrial Batteries',
    'products.bat.desc': 'We supply UPS replacement and industrial batteries, with on-site replacement and disposal of old batteries.',
    'products.bat.s1': 'Sealed UPS replacement batteries',
    'products.bat.s2': 'Industrial storage batteries',
    'products.bat.s3': 'On-site replacement · Old battery collection',
    'products.acc.alt': 'Power strip with several devices plugged in',
    'products.acc.title': 'PDU · Surge Protectors',
    'products.acc.desc': 'Rack power distribution and lightning/surge protection for a more stable power system.',
    'products.acc.s1': 'Rack PDU',
    'products.acc.s2': 'Surge Protective Device (SPD)',
    'products.acc.s3': 'Power cables · Parts',

    'sol.title': 'Power Protection by Industry',
    'sol.desc': 'We analyze your site and load to propose exactly the configuration you need.',
    'sol.dc.title': 'Data Centers · Server Rooms',
    'sol.dc.desc': 'Redundant UPS and rack PDU configurations for non-stop server and network operation.',
    'sol.fac.title': 'Factories · Industrial Facilities',
    'sol.fac.desc': 'High-capacity UPS and AVR protecting production lines and control systems from voltage dips and outages.',
    'sol.med.title': 'Medical · Research Facilities',
    'sol.med.desc': 'Constant-voltage solutions delivering clean, stable power to precision medical and lab equipment.',
    'sol.off.title': 'Offices · Retail',
    'sol.off.desc': 'Compact UPS and surge protection for PCs, POS terminals, CCTV and other business equipment.',

    'svc.alt': 'Technician testing an electrical control panel with a meter',
    'svc.title': 'From installation to maintenance,<br>all in one place',
    'svc.desc': 'Our work doesn’t end at the sale. We look after your power equipment for its entire life.',
    'svc.1.t': 'Site Survey · Design',
    'svc.1.d': 'We check load capacity and site conditions, then recommend the right equipment and configuration.',
    'svc.2.t': 'Installation · Commissioning',
    'svc.2.d': 'Wiring, installation, commissioning and operator training — all handled.',
    'svc.3.t': 'Preventive Inspection',
    'svc.3.d': 'We check battery health, load and event history to prevent failures before they happen.',
    'svc.4.t': 'Battery Replacement · Emergency Service',
    'svc.4.d': 'Replacement of aging batteries, disposal of old ones, and fast dispatch when faults occur.',

    'band.title': 'Is your UPS battery past its replacement date?',
    'band.desc': 'UPS batteries degrade depending on operating conditions. Get an inspection now so your UPS doesn’t fail the moment the power goes out.',
    'band.btn': 'Book an Inspection',

    'faq.title': 'Frequently Asked Questions',
    'faq.desc': 'Can’t find your answer? Call or email us anytime.',
    'faq.btn': 'Contact Us',
    'faq.1.q': 'What is the difference between a UPS and an AVR?',
    'faq.1.a': 'A UPS keeps supplying power from its battery during an outage, while an AVR keeps output voltage constant when input voltage fluctuates. Choose a UPS for outage protection and an AVR for voltage quality issues — some sites use both.',
    'faq.2.q': 'When should UPS batteries be replaced?',
    'faq.2.a': 'Battery life depends on temperature and how often it discharges. If backup time has dropped noticeably or a battery warning appears, we recommend an inspection. We’ll advise on replacement timing after an on-site check.',
    'faq.3.q': 'How do I choose the right UPS capacity?',
    'faq.3.a': 'It is based on the total power draw of the connected equipment and the backup time you need. Send us your equipment list or site details and we’ll recommend the right capacity and setup.',
    'faq.4.q': 'Do you also handle installation and after-sales care?',
    'faq.4.a': 'Yes. We handle everything ourselves — sales, installation and commissioning, preventive inspection, battery replacement and emergency service.',
    'faq.5.q': 'Can you service equipment bought from another vendor?',
    'faq.5.a': 'Yes. Tell us the model and how long it has been in use, and we’ll confirm whether inspection and battery replacement are possible.',

    'about.title': 'A power protection specialist<br>building reliable power environments',
    'about.desc': 'Taeil Engineering specializes in the sales and service of power protection equipment, centered on UPS, AVR and batteries. Outages and voltage fluctuations come without warning. We recommend the right products for each site and take responsibility for care after installation, so our customers’ equipment never stops.',
    'about.v1.t': 'Sales',
    'about.v1.d': 'UPS · AVR · Batteries · Accessories',
    'about.v2.t': 'Installation',
    'about.v2.d': 'Site survey · Installation · Commissioning',
    'about.v3.t': 'Service',
    'about.v3.d': 'Inspection · Battery replacement · Emergency service',

    'contact.title': 'Quotes · Service Requests',
    'contact.lead': 'Reach us by phone, fax or email.',
    'contact.addr': 'Address',
    'contact.addr.v': 'Unit 1119, Hangang Biz Nine Knowledge Industry Center,<br>30 Gimpohangang 4-ro 420beon-gil, Gimpo-si, Gyeonggi-do, Korea',
    'contact.tel': 'Phone',
    'contact.fax': 'Fax',
    'contact.email': 'Email',
    'contact.map': 'View on Naver Map',

    'form.title': 'Online Inquiry',
    'form.note': 'Submitting opens your email app with this message.',
    'form.name': 'Name / Company',
    'form.phone': 'Phone',
    'form.type': 'Inquiry type',
    'form.type.1': 'Quote · Purchase',
    'form.type.2': 'Service request',
    'form.type.3': 'Battery replacement',
    'form.type.4': 'Preventive inspection',
    'form.type.5': 'Other',
    'form.msg': 'Message',
    'form.msg.ph': 'Include the equipment model, capacity and installation site so we can help you faster.',
    'form.error': 'Please fill in the required fields.',
    'form.submit': 'Send Inquiry',
    'form.mail.subject': '[Website Inquiry]',
    'form.mail.name': 'Name/Company',
    'form.mail.phone': 'Phone',
    'form.mail.type': 'Inquiry type',

    'footer.sub': 'UPS &amp; AVR Battery Sales &amp; Service',
    'footer.info': 'Unit 1119, Hangang Biz Nine Knowledge Industry Center, 30 Gimpohangang 4-ro 420beon-gil, Gimpo-si, Gyeonggi-do, Korea<br>TEL +82-31-477-2701 · FAX +82-31-477-2702 · E-mail snow6768@naver.com',
    'footer.credit': 'Photos: Unsplash',
    'footer.top': 'Back to top ↑'
  };

  // 스크립트에서만 쓰는 한국어 문구 (HTML에 없는 것)
  var KO_EXTRA = {
    'menu.open': '메뉴 열기',
    'menu.close': '메뉴 닫기',
    'form.mail.subject': '[홈페이지 문의]',
    'form.mail.name': '이름/회사명',
    'form.mail.phone': '연락처',
    'form.mail.type': '문의 유형'
  };

  var STORAGE_KEY = 'taeil-lang';
  var KO = {};
  var current = 'ko';

  // HTML에 적힌 한국어를 원본으로 저장
  function captureKorean() {
    KO['meta.title'] = document.title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) KO['meta.desc'] = meta.getAttribute('content');

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!(key in KO)) KO[key] = el.innerHTML;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      parseAttr(el).forEach(function (pair) {
        if (!(pair.key in KO)) KO[pair.key] = el.getAttribute(pair.attr) || '';
      });
    });
    Object.keys(KO_EXTRA).forEach(function (k) { KO[k] = KO_EXTRA[k]; });
  }

  function parseAttr(el) {
    return el.getAttribute('data-i18n-attr').split(';').map(function (s) {
      var i = s.indexOf(':');
      return { attr: s.slice(0, i).trim(), key: s.slice(i + 1).trim() };
    });
  }

  function t(key) {
    var dict = current === 'en' ? EN : KO;
    return key in dict ? dict[key] : (KO[key] || key);
  }

  function apply(lang) {
    current = lang === 'en' ? 'en' : 'ko';
    document.documentElement.lang = current;
    document.title = t('meta.title');
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('meta.desc'));

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      parseAttr(el).forEach(function (pair) { el.setAttribute(pair.attr, t(pair.key)); });
    });
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var on = btn.getAttribute('data-lang') === current;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });

    try { localStorage.setItem(STORAGE_KEY, current); } catch (e) { /* 저장 불가 환경 무시 */ }
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: current } }));
  }

  function initialLang() {
    var param = new URLSearchParams(location.search).get('lang');
    if (param === 'en' || param === 'ko') return param;
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return saved;
    } catch (e) { /* noop */ }
    return 'ko';
  }

  captureKorean();

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () { apply(btn.getAttribute('data-lang')); });
  });

  window.I18N = {
    t: t,
    apply: apply,
    get lang() { return current; }
  };

  apply(initialLang());
})();
