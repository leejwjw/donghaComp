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

  /* ---------- 언어 선택 (지구본) ---------- */
  var langMenu = document.querySelector('.lang-menu');
  if (langMenu) {
    var langToggle = langMenu.querySelector('.lang-toggle');
    function setLangOpen(open) {
      langMenu.classList.toggle('is-open', open);
      langToggle.setAttribute('aria-expanded', String(open));
    }
    langToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      setLangOpen(!langMenu.classList.contains('is-open'));
    });
    langMenu.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () { setLangOpen(false); langToggle.focus(); });
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.lang-menu')) setLangOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setLangOpen(false);
    });
  }

  /* ---------- 하위 페이지: 섹션 이동 바 ---------- */
  var subnav = document.querySelector('.subnav');
  if (subnav) {
    var links = subnav.querySelectorAll('a[href^="#"]');
    var sections = [];
    links.forEach(function (a) {
      var sec = document.querySelector(a.getAttribute('href'));
      if (sec) sections.push({ link: a, el: sec });
    });

    // 고정 헤더 + 섹션 바 높이만큼 앵커 위치를 내린다
    function setScrollPadding() {
      document.documentElement.style.scrollPaddingTop = (header.offsetHeight + subnav.offsetHeight) + 'px';
    }
    setScrollPadding();
    window.addEventListener('resize', setScrollPadding);

    function spy() {
      var line = header.offsetHeight + subnav.offsetHeight + 40;
      var current = null;
      sections.forEach(function (s) {
        if (s.el.getBoundingClientRect().top - line <= 0) current = s;
      });
      // 페이지 끝에 닿으면 마지막 섹션
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = sections[sections.length - 1];
      }
      links.forEach(function (a) { a.classList.toggle('is-active', !!current && a === current.link); });
      if (current) {
        var l = current.link, bar = l.parentElement;
        if (l.offsetLeft < bar.scrollLeft || l.offsetLeft + l.offsetWidth > bar.scrollLeft + bar.clientWidth) {
          bar.scrollLeft = l.offsetLeft - 16;
        }
      }
    }
    window.addEventListener('scroll', spy, { passive: true });
    spy();
  }

  /* ---------- 다른 페이지에서 #섹션 링크로 들어왔을 때 위치 맞추기 ---------- */
  function scrollToHash() {
    if (!location.hash) return;
    var target;
    try { target = document.querySelector(decodeURIComponent(location.hash)); } catch (e) { return; }
    if (!target) return;
    var offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || header.offsetHeight;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'auto' });
  }
  window.addEventListener('load', function () { setTimeout(scrollToHash, 0); });

  /* ---------- 연도 ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
