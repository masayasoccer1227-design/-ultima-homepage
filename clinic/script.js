// お問い合わせフォームの送信処理。
// form の action が Formspree の送信先(https://formspree.io/f/...)のときだけ送信する。
// 送信先が未設定(action="#")の間は、送信を止めて「準備中」の案内を出す。
(function () {
  var form = document.getElementById('contact-form');
  var notice = document.getElementById('form-notice');
  if (!form || !notice) return;
  var button = form.querySelector('button[type="submit"]');
  var buttonText = button ? button.textContent : '';

  function say(text) {
    notice.hidden = false;
    notice.textContent = text;
    notice.setAttribute('tabindex', '-1');
    notice.focus();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var action = form.getAttribute('action') || '';
    if (action.indexOf('https://formspree.io/f/') !== 0) {
      say('このフォームはまだ準備中です。');
      return;
    }
    if (button) { button.disabled = true; button.textContent = '送信中…'; }
    fetch(action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    }).then(function (res) {
      if (!res.ok) throw new Error('failed');
      form.reset();
      say('送信しました。ありがとうございます。');
    }).catch(function () {
      say('送信できませんでした。時間をおいて、もう一度お試しください。');
    }).then(function () {
      if (button) { button.disabled = false; button.textContent = buttonText; }
    });
  });
})();
