/* 태일엔지니어링 - 견적 문의 / A/S 신청 폼
 * 받는 곳 설정은 js/form-config.js
 */
(function () {
  'use strict';

  var CFG = window.FORM_CONFIG || {};
  var ONLINE = !!CFG.accessKey;
  var ENDPOINT = 'https://api.web3forms.com/submit';

  function tr(key) { return window.I18N ? window.I18N.t(key) : key; }

  // 전송 방식에 맞는 안내 문구만 보여준다
  document.querySelectorAll('[data-form-mode]').forEach(function (el) {
    el.hidden = el.getAttribute('data-form-mode') !== (ONLINE ? 'online' : 'mail');
  });

  document.querySelectorAll('form[data-inquiry]').forEach(function (form) {
    var errorBox = form.querySelector('.form-error');
    var done = form.parentElement.querySelector('.form-done');
    var submit = form.querySelector('[type="submit"]');
    var submitText = submit.querySelector('span');

    // "기타"를 고르면 직접 입력칸 표시
    form.querySelectorAll('select[data-other]').forEach(function (sel) {
      var input = document.getElementById(sel.getAttribute('data-other'));
      function sync() {
        input.hidden = sel.value !== '기타';
        if (input.hidden) input.value = '';
      }
      sel.addEventListener('change', sync);
      form.addEventListener('reset', function () { setTimeout(sync, 0); });
      sync();
    });

    function showError(key) {
      errorBox.setAttribute('data-i18n', key);
      errorBox.textContent = tr(key);
      errorBox.hidden = false;
    }

    function validate() {
      var first = null, reason = '';
      form.querySelectorAll('input, select, textarea').forEach(function (f) {
        if (f.type === 'radio') return;
        var bad = '';
        if (f.type === 'checkbox') { if (f.required && !f.checked) bad = 'form.err.agree'; }
        else if (f.required && !f.value.trim()) bad = 'form.err.required';
        else if (f.type === 'email' && f.value.trim() && !f.checkValidity()) bad = 'form.err.email';
        f.classList.toggle('is-invalid', !!bad);
        if (bad) f.setAttribute('aria-invalid', 'true'); else f.removeAttribute('aria-invalid');
        if (bad && !first) { first = f; reason = bad; }
      });
      errorBox.hidden = !first;
      if (first) { showError(reason); first.focus(); }
      return !first;
    }

    // 폼 내용을 [항목, 값] 목록으로 정리. 받는 분이 보기 쉽게 항목 이름은 항상 한국어.
    function collect() {
      var rows = [];
      new FormData(form).forEach(function (value, name) {
        value = String(value).trim();
        if (!value || name === 'botcheck' || name === '동의') return;
        rows.push([name, value]);
      });
      return rows;
    }

    function sendMail(subject, rows) {
      var body = rows.map(function (r) { return r[0] + ': ' + r[1]; }).join('\n');
      window.location.href = 'mailto:' + CFG.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;

      var rows = collect();
      var who = form.querySelector('[data-who]').value.trim();
      var subject = '[홈페이지 ' + form.getAttribute('data-inquiry') + '] ' + who;
      if (!ONLINE) { sendMail(subject, rows); return; }

      var data = { access_key: CFG.accessKey, subject: subject, from_name: '태일엔지니어링 홈페이지' };
      var trap = form.querySelector('[name="botcheck"]');
      if (trap && trap.checked) data.botcheck = true;
      rows.forEach(function (r) { data[r[0]] = r[1]; });
      var mail = form.querySelector('[type="email"]');
      if (mail && mail.value.trim()) data.replyto = mail.value.trim();

      submit.disabled = true;
      submitText.textContent = tr('form.sending');
      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      }).then(function (res) {
        return res.json().then(function (json) { if (!res.ok || !json.success) throw new Error('send'); });
      }).then(function () {
        form.reset();
        form.hidden = true;
        done.hidden = false;
        done.focus();
      }).catch(function () {
        showError('form.err.send');
      }).then(function () {
        submit.disabled = false;
        submitText.textContent = tr(submitText.getAttribute('data-i18n'));
      });
    });

    var again = done.querySelector('button');
    again.addEventListener('click', function () { done.hidden = true; form.hidden = false; });
  });

  // 제품 페이지에서 넘어온 경우 제품과 모델을 미리 채운다 (?product=ups&model=TIU-1000)
  var params = new URLSearchParams(location.search);
  var product = params.get('product');
  var model = params.get('model');
  if (product && /^[a-z]+$/.test(product)) {
    var radio = document.getElementById('q-p-' + product);
    if (radio) radio.checked = true;
  }
  if (model) document.getElementById('q-msg').value = '문의 모델: ' + model.slice(0, 60) + '\n';
})();
