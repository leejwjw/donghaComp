/* 태일엔지니어링 - 공통 헤더 / 푸터
 *
 * 모든 페이지가 같은 메뉴를 쓰도록 여기서 한 번만 관리한다.
 *  - <body data-root="./" data-page="home">  : 루트 페이지
 *  - <body data-root="../" data-page="about"> : html/ 폴더 안의 하위 페이지
 *  - 헤더: <body> 바로 다음에 <script src=".../js/layout.js" data-part="header"></script>
 *  - 푸터: </main> 다음에    <script src=".../js/layout.js" data-part="footer"></script>
 *  - 제품 페이지 전용: data-part="product-nav" (제품 탭), data-part="process" (진행 절차 5단계)
 *  - 제품 탭에서 현재 페이지 표시는 <body data-sub="ups|apc|avr|fc|battery">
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
      '<p class="utility-msg" data-i18n="util.msg">UPS · AVR · 주파수 변환기 · 배터리 전문</p>' +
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

          mega('about', 'nav.about', '회사소개',
            'mega.about.desc', '안정적인 전력 환경을 만드는 전원 보호 전문 기업, 태일엔지니어링.',
            'html/about.html', 'mega.about.link', '회사소개 보기',
            [
              ['brand.name', '태일엔지니어링', [
                ['mega.about.s1', '인사말', 'html/about.html#greeting'],
                ['mega.about.s2', '사업 영역', 'html/about.html#business'],
                ['util.location', '오시는 길', 'html/about.html#location']
              ]]
            ]) +

          mega('products', 'nav.products', '제품',
            'mega.products.desc', '중요한 장비를 정전과 전압 변동으로부터 보호하는 전원 보호 제품.',
            'html/products.html', 'mega.products.link', '전체 제품 보기',
            [
              ['mega.products.c1', 'UPS 무정전전원장치', [
                ['mega.products.p1', 'TIU-1000 <small>단상 중·소용량</small>', 'html/ups.html#tiu-1000'],
                ['mega.products.p2', 'TIU-2000 <small>3상 입력 · 단상 출력</small>', 'html/ups.html#tiu-2000'],
                ['mega.products.p3', 'TIU-3000 <small>3상 대용량</small>', 'html/ups.html#tiu-3000'],
                ['mega.products.guide', 'UPS 방식 비교', 'html/ups.html#compare']
              ]],
              ['mega.products.c2', 'APC by Schneider Electric', [
                ['mega.products.a1', 'Smart-UPS SMT · SRT', 'html/apc.html#smt'],
                ['mega.products.a2', 'Easy UPS 3S · 3M · Modular', 'html/apc.html#easy-3s'],
                ['mega.products.a3', 'Galaxy VS · VL', 'html/apc.html#galaxy-vs']
              ]],
              ['mega.products.c3', 'AVR · 주파수 변환기', [
                ['mega.products.avr1', 'AVR 자동전압조정기', 'html/avr.html'],
                ['mega.products.f1', 'TF-1000 <small>단상 출력</small>', 'html/frequency-converter.html#tf-1000'],
                ['mega.products.f2', 'TF-3000 <small>3상 출력</small>', 'html/frequency-converter.html#tf-3000']
              ]],
              ['mega.products.c4', '산업용 배터리', [
                ['bat.dk', '델코', 'html/battery.html#delkor'],
                ['bat.sb', '세방전지', 'html/battery.html#sebang'],
                ['bat.at', '아트라스비엑스', 'html/battery.html#atlasbx']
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

          mega('support', 'nav.support', '고객지원',
            'mega.support.desc', '견적과 A/S 신청부터 설치, 점검, 배터리 교체까지 도와드립니다.',
            'html/support.html', 'mega.support.link', '고객지원 바로가기',
            [
              ['mega.support.c1', '문의 · 신청', [
                ['mega.support.s1', '견적 문의', 'html/support.html#contact'],
                ['mega.support.s2', 'A/S 신청', 'html/support.html#as'],
                ['mega.support.s3', '자주 묻는 질문', 'html/support.html#faq']
              ]],
              ['mega.support.c2', '서비스 안내', [
                ['mega.services.s0', '진행 절차', 'html/support.html#process'],
                ['mega.services.s2', '정기 점검', 'html/support.html#inspection'],
                ['mega.services.s3', '배터리 교체 · 폐배터리 처리', 'html/support.html#battery'],
                ['mega.services.s4', '긴급 A/S 출동', 'html/support.html#emergency']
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
        '<li><a href="' + R + 'html/about.html" data-i18n="nav.about">회사소개</a></li>' +
        '<li><a href="' + R + 'html/products.html" data-i18n="nav.products">제품</a></li>' +
        '<li><a href="' + R + 'html/solutions.html" data-i18n="nav.solutions">솔루션</a></li>' +
        '<li><a href="' + R + 'html/support.html" data-i18n="nav.support">고객지원</a></li>' +
      '</ul>' +
      '<address class="footer-info" data-i18n="footer.info">' +
        '경기도 김포시 김포한강4로420번길 30 한강비즈나인지식산업센터 1119호<br>' +
        'TEL 031-477-2701 · FAX 031-477-2702 · E-mail snow6768@naver.com' +
      '</address>' +
    '</div>' +
    '<div class="container footer-bottom">' +
      '<p>© <span id="year">2026</span> TAEIL ENGINEERING. All rights reserved. <a class="credit" href="' + R + 'html/credits.html" data-i18n="footer.credit">사진 출처</a></p>' +
      '<a href="#top" class="to-top" data-i18n="footer.top">맨 위로 ↑</a>' +
    '</div>' +
  '</footer>';

  function mega(name, key, label, descKey, desc, href, linkKey, linkText, cols) {
    var html = '<li class="gnb-item has-mega' + cur(name) + '">' +
      '<a class="gnb-link" href="' + R + href + '"' + (page === name ? ' aria-current="page"' : '') + ' data-i18n="' + key + '">' + label + '</a>' +
      // 모바일에서만 보이는 하위 메뉴 펼침 버튼
      '<button class="gnb-expand" type="button" aria-expanded="false" data-i18n-attr="aria-label:menu.sub" aria-label="하위 메뉴"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5L6 8l3.5-3.5"/></svg></button>' +
      '<div class="mega"><div class="container mega-inner" style="--cols:' + cols.length + '">' +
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

  /* ---------- 제품 페이지 탭 ---------- */
  function productNav() {
    var sub = document.body.getAttribute('data-sub') || '';
    var tabs = [
      ['ups', 'products.tab.ups', 'UPS', 'ups.html'],
      ['apc', 'products.tab.apc', 'APC UPS', 'apc.html'],
      ['avr', 'products.tab.avr', 'AVR', 'avr.html'],
      ['fc', 'cat.fc', '주파수 변환기', 'frequency-converter.html'],
      ['battery', 'products.tab.battery', '배터리', 'battery.html']
    ];
    return '<nav class="subnav" data-i18n-attr="aria-label:products.tab.label" aria-label="제품 종류"><div class="container subnav-inner">' +
      tabs.map(function (t) {
        return '<a href="' + R + 'html/' + t[3] + '"' + (t[0] === sub ? ' class="is-active" aria-current="page"' : '') +
          ' data-i18n="' + t[1] + '">' + t[2] + '</a>';
      }).join('') + '</div></nav>';
  }

  /* ---------- 진행 절차 5단계 (모든 제품 하단 / 고객지원) ---------- */
  function processBlock() {
    var steps = [
      ['현장 실사 및 부하 용량 산출', '설치 공간과 전원 상태를 확인하고 연결할 장비의 부하 용량을 계산합니다.'],
      ['사양 확정 및 도면 설계', '용량, 입 · 출력 전압, 백업 시간을 확정하고 도면을 설계합니다.'],
      ['제품 제작 및 출하 전 부하 테스트', '확정한 사양으로 제작하고 부하 테스트를 마친 뒤 출하합니다.'],
      ['현장 반입 · 설치 및 시운전', '반입과 설치, 배선을 진행하고 시운전으로 동작을 확인합니다.'],
      ['정기 유지보수 (PM)', '정기 점검과 배터리 관리로 장비 상태를 계속 살핍니다.']
    ];
    return '<section class="section process-section" id="process"><div class="container">' +
      '<div class="section-head left wide reveal">' +
        '<p class="eyebrow">MADE TO ORDER</p>' +
        '<h2 data-i18n="pc.title">모든 제품은 현장에 맞는 용량으로 제작합니다</h2>' +
        '<p data-i18n="pc.desc">정해진 규격에 현장을 맞추지 않습니다. 요구하시는 용량과 전압, 백업 시간, 설치 공간에 맞춰 제작하고 아래 다섯 단계를 거쳐 공급합니다.</p>' +
      '</div><ol class="process-grid">' +
      steps.map(function (s, i) {
        var n = i + 1;
        return '<li class="reveal"><span class="step-num">0' + n + '</span><h3 data-i18n="pc.' + n + '.t">' + s[0] + '</h3><p data-i18n="pc.' + n + '.d">' + s[1] + '</p></li>';
      }).join('') + '</ol></div></section>';
  }

  if (part === 'header') script.insertAdjacentHTML('afterend', header);
  if (part === 'footer') script.insertAdjacentHTML('afterend', footer);
  if (part === 'product-nav') script.insertAdjacentHTML('afterend', productNav());
  if (part === 'process') script.insertAdjacentHTML('afterend', processBlock());
})();
