/* 태일엔지니어링 - 메인 스크립트 */
(function () {
  'use strict';

  var MOBILE_BP = 1024;
  var header = document.querySelector('.site-header');
  var gnb = document.getElementById('gnb');
  var toggle = document.querySelector('.menu-toggle');
  var dim = document.querySelector('.dim');
  var items = document.querySelectorAll('.gnb-item.has-mega');

  function isMobile() { return window.innerWidth <= MOBILE_BP; }
  function tr(key) { return window.I18N ? window.I18N.t(key) : key; }

  // 언어가 바뀌면 메뉴 버튼 라벨도 맞춰준다
  document.addEventListener('langchange', function () {
    var open = gnb.classList.contains('is-open');
    toggle.setAttribute('aria-label', tr(open ? 'menu.close' : 'menu.open'));
  });
  toggle.setAttribute('aria-label', tr('menu.open'));

  /* ---------- 헤더 스크롤 그림자 ---------- */
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 메가메뉴 ---------- */
  function closeAll(except) {
    items.forEach(function (item) {
      if (item === except) return;
      item.classList.remove('is-open');
      item.querySelector('.gnb-link').setAttribute('aria-expanded', 'false');
    });
  }
  function setOpen(item, open) {
    item.classList.toggle('is-open', open);
    item.querySelector('.gnb-link').setAttribute('aria-expanded', String(open));
  }

  items.forEach(function (item) {
    var btn = item.querySelector('.gnb-link');
    var timer;

    // 데스크톱: hover로 열기
    item.addEventListener('mouseenter', function () {
      if (isMobile()) return;
      clearTimeout(timer);
      closeAll(item);
      setOpen(item, true);
    });
    item.addEventListener('mouseleave', function () {
      if (isMobile()) return;
      timer = setTimeout(function () { setOpen(item, false); }, 120);
    });

    // 클릭 / 키보드 / 모바일 아코디언
    btn.addEventListener('click', function () {
      var willOpen = !item.classList.contains('is-open');
      closeAll(item);
      setOpen(item, willOpen);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeAll(); closeMobileMenu(); }
  });
  document.addEventListener('click', function (e) {
    if (!isMobile() && !e.target.closest('.gnb')) closeAll();
  });

  /* ---------- 모바일 메뉴 ---------- */
  function openMobileMenu() {
    gnb.classList.add('is-open');
    dim.classList.add('is-active');
    document.body.classList.add('menu-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', tr('menu.close'));
  }
  function closeMobileMenu() {
    gnb.classList.remove('is-open');
    dim.classList.remove('is-active');
    document.body.classList.remove('menu-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', tr('menu.open'));
  }
  toggle.addEventListener('click', function () {
    gnb.classList.contains('is-open') ? closeMobileMenu() : openMobileMenu();
  });
  dim.addEventListener('click', closeMobileMenu);

  // 메뉴 안 링크 클릭 시 닫기
  gnb.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { closeAll(); closeMobileMenu(); });
  });

  // 데스크톱으로 넓어지면 모바일 상태 정리
  window.addEventListener('resize', function () {
    if (!isMobile() && gnb.classList.contains('is-open')) closeMobileMenu();
  });

  /* ---------- 제품 탭 필터 ---------- */
  var tabs = document.querySelectorAll('.tab');
  var cards = document.querySelectorAll('.product-card');

  function applyFilter(filter) {
    tabs.forEach(function (t) {
      var active = t.dataset.filter === filter;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    cards.forEach(function (card) {
      var show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !show);
      if (show) card.classList.add('is-visible');
    });
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function () { applyFilter(t.dataset.filter); });
  });
  // 메가메뉴의 제품 링크 → 해당 탭 선택
  document.querySelectorAll('[data-filter]:not(.tab)').forEach(function (link) {
    link.addEventListener('click', function () { applyFilter(link.dataset.filter); });
  });

  /* ---------- FAQ: 하나만 열기 ---------- */
  var faqs = document.querySelectorAll('.faq-item');
  faqs.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  /* ---------- 스크롤 등장 애니메이션 ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- 문의 폼 → 메일 앱 ---------- */
  var form = document.getElementById('contactForm');
  if (form) {
    var errorBox = form.querySelector('.form-error');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var required = form.querySelectorAll('[required]');
      var ok = true;
      required.forEach(function (field) {
        var empty = !field.value.trim();
        field.classList.toggle('is-invalid', empty);
        if (empty) ok = false;
      });
      errorBox.hidden = ok;
      if (!ok) return;

      var data = new FormData(form);
      var subject = tr('form.mail.subject') + ' ' + data.get('type') + ' - ' + data.get('name');
      var body = tr('form.mail.name') + ': ' + data.get('name') + '\n' +
                 tr('form.mail.phone') + ': ' + data.get('phone') + '\n' +
                 tr('form.mail.type') + ': ' + data.get('type') + '\n\n' +
                 data.get('message');
      window.location.href = 'mailto:snow6768@naver.com?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }

  /* ---------- 연도 ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
