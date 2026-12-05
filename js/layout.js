/* 태일엔지니어링 - 공통 헤더 / 푸터
 *
 * 모든 페이지가 같은 메뉴를 쓰도록 여기서 한 번만 관리한다.
 *  - <body data-root="./" data-page="home">  : 루트 페이지
 *  - <body data-root="../" data-page="about"> : html/ 폴더 안의 하위 페이지
 *  - 헤더: <body> 바로 다음에 <script src=".../js/layout.js" data-part="header"></script>
 *  - 푸터: </main> 다음에    <script src=".../js/layout.js" data-part="footer"></script>
 * 메뉴 문구를 바꾸면 js/lang/en.js 의 같은 키도 함께 바꿔준다.
 */
(function () {
  'use strict';

  var script = document.currentScript;
  var part = script && script.getAttribute('data-part');
  var R = document.body.getAttribute('data-root') || './';
  var page = document.body.getAttribute('data-page') || '';

  function cur(name) { return page === name ? ' is-current' : ''; }

  var TEL = '031-477-2701';

  var header = '' +
  '<a class="skip-link" href="#main" data-i18n="skip">본문 바로가기</a>' +
  '<div class="utility-bar">' +
    '<div class="container utility-inner">' +
      '<p class="utility-msg" data-i18n="util.msg">UPS · AVR · BATTERY 서비스 · 판매 전문</p>' +
      '<ul class="utility-links">' +
        '<li class="util-hide-sm"><a href="' + R + 'html/support.html" data-i18n="util.support">고객지원</a></li>' +
        '<li class="util-hide-sm"><a href="' + R + 'html/about.html#location" data-i18n="util.location">오시는 길</a></li>' +
        '<li><a href="tel:0314772701" class="utility-tel"><span data-i18n="util.tel">대표</span> ' + TEL + '</a></li>' +
      '</ul>' +
    '</div>' +
  '</div>' +

  '<header class="site-header" id="top">' +
    '<div class="container header-inner">' +
      '<a href="' + R + 'index.html" class="brand" data-i18n-attr="aria-label:brand.home" aria-label="태일엔지니어링 홈">' +
        '<span class="brand-mark">T.I.ENG</span>' +
        '<span class="brand-text"><strong data-i18n="brand.name">태일엔지니어링</strong><small>TAEIL ENGINEERING</small></span>' +
      '</a>' +

      '<nav class="gnb" id="gnb" data-i18n-attr="aria-label:nav.label" aria-label="주 메뉴">' +
        '<ul class="gnb-list">' +

          mega('products', 'nav.products', '제품',
            'mega.products.desc', '중요한 장비를 정전과 전압 변동으로부터 보호하는 전원 보호 솔루션.',
            'html/products.html', 'mega.products.link', '전체 제품 보기',
            [
              ['mega.products.c1', '무정전 전원장치', [
                ['mega.products.ups1', 'UPS (온라인 / 라인인터랙티브)', 'html/products.html#ups'],
                ['mega.products.ups2', '랙마운트 UPS', 'html/products.html#ups'],
                ['mega.products.ups3', '대용량 3상 UPS', 'html/products.html#ups'],
                ['mega.products.guide', 'UPS 방식 비교', 'html/products.html#compare']
              ]],
              ['mega.products.c2', '전압 안정', [
                ['mega.products.avr1', 'AVR 자동전압조정기', 'html/products.html#avr'],
                ['mega.products.avr2', '정전압 장치', 'html/products.html#avr']
              ]],
              ['mega.products.c3', '배터리 · 액세서리', [
                ['mega.products.bat1', 'UPS 교체용 배터리', 'html/products.html#battery'],
                ['mega.products.bat2', '산업용 축전지', 'html/products.html#battery'],
                ['mega.products.acc1', 'PDU · 서지보호기', 'html/products.html#accessory']
              ]]
            ]) +

          mega('solutions', 'nav.solutions', '솔루션',
            'mega.solutions.desc', '설치 환경과 부하 특성에 맞춘 전원 보호 구성을 제안합니다.',
            'html/solutions.html', 'mega.solutions.link', '솔루션 살펴보기',
            [
              ['mega.solutions.c1', '산업별', [
                ['sol.dc.title', '데이터센터 · 서버실', 'html/solutions.html#datacenter'],
                ['sol.fac.title', '공장 · 산업설비', 'html/solutions.html#factory'],
                ['sol.med.title', '의료 · 연구시설', 'html/solutions.html#medical'],
                ['sol.off.title', '사무실 · 매장', 'html/solutions.html#office']
              ]]
            ]) +

          mega('services', 'nav.services', '서비스',
            'mega.services.desc', '설치부터 점검, 배터리 교체, 긴급 출동까지 전 과정을 책임집니다.',
            'html/services.html', 'mega.services.link', '서비스 안내',
            [
              ['mega.services.c1', '설치 · 유지보수', [
                ['mega.services.s0', '서비스 절차', 'html/services.html#process'],
                ['mega.services.s1', '설치 · 시운전', 'html/services.html#process'],
                ['mega.services.s2', '정기 점검', 'html/services.html#inspection']
              ]],
              ['mega.services.c2', '교체 · 긴급 대응', [
                ['mega.services.s3', '배터리 교체 · 폐배터리 처리', 'html/services.html#battery'],
                ['mega.services.s4', '긴급 A/S 출동', 'html/services.html#emergency']
              ]]
            ]) +

          mega('support', 'nav.support', '고객지원',
            'mega.support.desc', '제품 선정, 견적, 장애 문의를 빠르게 도와드립니다.',
            'html/support.html', 'mega.support.link', '고객지원 바로가기',
            [
              ['mega.support.c1', '문의', [
                ['mega.support.s1', '견적 · 구매 문의', 'html/support.html#contact'],
                ['mega.support.s2', 'A/S 접수', 'html/support.html#contact']
              ]],
              ['mega.support.c2', '도움말', [
                ['mega.support.s3', '자주 묻는 질문', 'html/support.html#faq'],
                ['mega.support.s4', '배터리 교체 시기 확인', 'html/services.html#battery']
              ]]
            ]) +

          mega('about', 'nav.about', '회사소개',
            'mega.about.desc', '안정적인 전력 환경을 만드는 전원 보호 전문 기업, 태일엔지니어링.',
            'html/about.html', 'mega.about.link', '회사소개 보기',
            [
              ['brand.name', '태일엔지니어링', [
                ['mega.about.s1', '인사말', 'html/about.html#greeting'],
                ['mega.about.s2', '사업 영역', 'html/about.html#business'],
                ['mega.about.s3', '일하는 방식', 'html/about.html#values'],
                ['util.location', '오시는 길', 'html/about.html#location']
              ]]
            ]) +

        '</ul>' +
        '<div class="gnb-mobile-cta">' +
          '<a href="' + R + 'html/support.html#contact" class="btn btn-primary btn-block" data-i18n="cta.quote">견적 문의</a>' +
          '<a href="tel:0314772701" class="btn btn-outline btn-block">' + TEL + '</a>' +
        '</div>' +
      '</nav>' +

      '<div class="header-actions">' +
        '<div class="lang-menu">' +
          '<button type="button" class="lang-toggle" aria-haspopup="true" aria-expanded="false" aria-controls="langList" aria-label="Language / 언어">' +
            '<svg class="globe" viewBox="0 0 24 24" aria-hidden="true">' +
              '<circle cx="12" cy="12" r="9"/>' +
              '<path d="M3 12h18"/>' +
              '<path d="M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>' +
            '</svg>' +
            '<span class="lang-current">KO</span>' +
            '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5L6 8l3.5-3.5"/></svg>' +
          '</button>' +
          '<ul class="lang-list" id="langList" role="menu">' +
            '<li role="none"><button type="button" role="menuitemradio" class="lang-btn" data-lang="ko" aria-checked="true"><span>한국어</span><small>KO</small></button></li>' +
            '<li role="none"><button type="button" role="menuitemradio" class="lang-btn" data-lang="en" aria-checked="false"><span>English</span><small>EN</small></button></li>' +
          '</ul>' +
        '</div>' +
        '<a href="' + R + 'html/support.html#contact" class="btn btn-primary btn-sm header-cta" data-i18n="cta.quote">견적 문의</a>' +
        '<button class="menu-toggle" type="button" aria-label="메뉴 열기" aria-controls="gnb" aria-expanded="false"><span></span><span></span><span></span></button>' +
      '</div>' +
    '</div>' +
  '</header>' +
  '<div class="dim" aria-hidden="true"></div>';

  var footer = '' +
  '<footer class="site-footer">' +
    '<div class="container footer-inner">' +
      '<div class="footer-brand">' +
        '<span class="brand-mark">T.I.ENG</span>' +
        '<p><strong data-i18n="brand.name">태일엔지니어링</strong> TAEIL ENGINEERING</p>' +
        '<p class="footer-sub" data-i18n="footer.sub">UPS &amp; AVR BATTERY 서비스 · 판매</p>' +
      '</div>' +
      '<ul class="footer-links">' +
        '<li><a href="' + R + 'html/products.html" data-i18n="nav.products">제품</a></li>' +
        '<li><a href="' + R + 'html/solutions.html" data-i18n="nav.solutions">솔루션</a></li>' +
        '<li><a href="' + R + 'html/services.html" data-i18n="nav.services">서비스</a></li>' +
        '<li><a href="' + R + 'html/support.html" data-i18n="nav.support">고객지원</a></li>' +
        '<li><a href="' + R + 'html/about.html" data-i18n="nav.about">회사소개</a></li>' +
      '</ul>' +
      '<address class="footer-info" data-i18n="footer.info">' +
        '경기도 김포시 김포한강4로420번길 30 한강비즈나인지식산업센터 1119호<br>' +
        'TEL 031-477-2701 · FAX 031-477-2702 · E-mail snow6768@naver.com' +
      '</address>' +
    '</div>' +
    '<div class="container footer-bottom">' +
      '<p>© <span id="year">2026</span> TAEIL ENGINEERING. All rights reserved. <span class="credit" data-i18n="footer.credit">사진: Unsplash</span></p>' +
      '<a href="#top" class="to-top" data-i18n="footer.top">맨 위로 ↑</a>' +
    '</div>' +
  '</footer>';

  function mega(name, key, label, descKey, desc, href, linkKey, linkText, cols) {
    var html = '<li class="gnb-item has-mega' + cur(name) + '">' +
      '<button class="gnb-link" type="button" aria-expanded="false" data-i18n="' + key + '">' + label + '</button>' +
      '<div class="mega"><div class="container mega-inner">' +
        '<div class="mega-intro">' +
          '<h3 data-i18n="' + key + '">' + label + '</h3>' +
          '<p data-i18n="' + descKey + '">' + desc + '</p>' +
          '<a href="' + R + href + '" class="text-link" data-i18n="' + linkKey + '">' + linkText + '</a>' +
        '</div>' +
        '<a href="' + R + href + '" class="mega-overview" data-i18n="' + linkKey + '">' + linkText + '</a>';
    cols.forEach(function (col) {
      html += '<ul class="mega-col">';
      html += '<li class="mega-title" data-i18n="' + col[0] + '">' + col[1] + '</li>';
      col[2].forEach(function (it) {
        html += '<li><a href="' + R + it[2] + '" data-i18n="' + it[0] + '">' + it[1] + '</a></li>';
      });
      html += '</ul>';
    });
    return html + '</div></div></li>';
  }

  if (part === 'header') script.insertAdjacentHTML('afterend', header);
  if (part === 'footer') script.insertAdjacentHTML('afterend', footer);
})();
