/* 태일엔지니어링 - 한국어 / English 전환
 *
 * 사용법
 *  - 번역할 요소에 data-i18n="키" 를 붙인다. (내용은 innerHTML로 교체되므로 <br>, <span> 사용 가능)
 *  - 속성 번역은 data-i18n-attr="속성:키" (여러 개는 ; 로 구분)  예) data-i18n-attr="placeholder:form.msg.ph"
 *  - 한국어 문구는 HTML에 쓰인 그대로를 원본으로 쓰고, js/lang/en.js 에 영어만 추가하면 된다.
 *  - 선택한 언어는 localStorage 에 저장되고, URL ?lang=en 으로도 바로 열 수 있다.
 */
(function () {
  'use strict';

  // 영어 문구는 js/lang/en.js 에서 관리한다 (이 파일보다 먼저 불러온다)
  var EN = window.LANG_EN || {};

  // 스크립트에서만 쓰는 한국어 문구 (HTML에 없는 것)
  var KO_EXTRA = {
    'menu.open': '메뉴 열기',
    'menu.close': '메뉴 닫기',
    'form.sending': '보내는 중입니다…',
    'form.err.required': '표시된 필수 항목을 입력해 주세요.',
    'form.err.email': '이메일 주소를 확인해 주세요.',
    'form.err.agree': '개인정보 수집 · 이용에 동의해 주세요.',
    'form.err.send': '전송하지 못했습니다. 작성하신 내용은 그대로 남아 있습니다. 잠시 후 다시 시도하거나 031-477-2701로 전화해 주세요.'
  };

  var STORAGE_KEY = 'taeil-lang';
  var KO = {};
  var current = 'ko';

  // HTML에 적힌 한국어를 원본으로 저장
  // 페이지마다 다른 탭 제목: <body data-i18n-title="키">
  var TITLE_KEY = document.body.getAttribute('data-i18n-title') || 'meta.title';
  var DESC_KEY = TITLE_KEY === 'meta.title' ? 'meta.desc' : TITLE_KEY + '.desc';

  function captureKorean() {
    KO[TITLE_KEY] = document.title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) KO[DESC_KEY] = meta.getAttribute('content');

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
    document.title = t(TITLE_KEY);
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', t(DESC_KEY));

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      parseAttr(el).forEach(function (pair) { el.setAttribute(pair.attr, t(pair.key)); });
    });
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var on = btn.getAttribute('data-lang') === current;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-checked', String(on));
    });
    document.querySelectorAll('.lang-current').forEach(function (el) {
      el.textContent = current === 'en' ? 'EN' : 'KO';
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
