/* Teatroo: the page that opens from the link in the e-mails of the account (new password, confirm e-mail).
   It talks only to our own account mail service (the address is in reset-config.js, generated from website_src/site_settings.json): no key is
   published on the page, no other script, no cookies, no statistics. The service passes the code and the new password to Google; nothing is
   stored. The one-time code is read from the address and removed from it at once. Texts: 6 languages, set with textContent only. The language menu of
   the site changes them on the page (assets/site.js calls relang): the code stays in memory, the page is not loaded again. */
(function (root) {
  'use strict';

  var LANGS = ['en', 'ru', 'de', 'fr', 'es', 'it'];

  var T = {
    en: {
      kicker: 'Your account', title_reset: 'New password', title_verify: 'Confirm e-mail', loading: 'Checking your link…',
      for_account: 'Create a new password for %s. It is not your e-mail password.', l1: 'New password', l2: 'Repeat the password',
      rules: 'At least 8 characters, with an uppercase letter, a lowercase letter and a digit.', mismatch: 'The two passwords are different.',
      button: 'Save password', saving: 'Saving…', pw_show: 'Show password', pw_hide: 'Hide password',
      done_reset: 'Your password is changed. Open Teatroo and sign in with the new password.',
      done_verify: 'Your e-mail address is confirmed. Return to the app and sign in.',
      err_invalid_verify: 'This link is not valid or was already used. In the app, sign in with your e-mail. If it is not confirmed yet, tap “Send the email again”.',
      err_expired_verify: 'This link has expired. In the app, sign in with your e-mail and tap “Send the email again”.',
      err_invalid: 'This link is not valid or was already used. Ask for a new link in the app (Sign in, then Forgot password?).',
      err_expired: 'This link has expired. Ask for a new link in the app (Sign in, then Forgot password?).',
      err_network: 'No connection. Check your internet and try again.',
      err_other: 'Something went wrong. Please try again, or ask for a new link in the app.',
      err_rate: 'Too many attempts. Please wait a few minutes and try again.',
      err_unsupported: 'This link cannot be used here.'
    },
    ru: {
      kicker: 'Ваш аккаунт', title_reset: 'Новый пароль', title_verify: 'Подтверждение e-mail',
      loading: 'Проверяем вашу ссылку…',
      for_account: 'Создайте новый пароль для Teatroo (%s). Это не пароль от вашей почты.',
      l1: 'Новый пароль', l2: 'Повторите пароль',
      rules: 'Не меньше 8 символов, с заглавной буквой, строчной буквой и цифрой.',
      mismatch: 'Два пароля не совпадают.',
      button: 'Сохранить пароль', saving: 'Сохраняем…', pw_show: 'Показать пароль', pw_hide: 'Скрыть пароль',
      done_reset: 'Пароль изменён. Откройте Teatroo и войдите с новым паролем.',
      done_verify: 'Ваш e-mail подтверждён. Вернитесь в приложение и войдите.',
      err_invalid_verify: 'Ссылка недействительна или уже была использована. Войдите в приложении по e-mail. Если он ещё не подтверждён, нажмите «Отправить письмо ещё раз».',
      err_expired_verify: 'Срок действия ссылки истёк. Войдите в приложении по e-mail и нажмите «Отправить письмо ещё раз».',
      err_invalid: 'Ссылка недействительна или уже была использована. Запросите новую в приложении (Вход, затем «Забыли пароль?»).',
      err_expired: 'Срок действия ссылки истёк. Запросите новую в приложении (Вход, затем «Забыли пароль?»).',
      err_network: 'Нет соединения. Проверьте интернет и попробуйте ещё раз.',
      err_other: 'Что-то пошло не так. Попробуйте ещё раз или запросите новую ссылку в приложении.',
      err_rate: '\u0421\u043b\u0438\u0448\u043a\u043e\u043c \u043c\u043d\u043e\u0433\u043e \u043f\u043e\u043f\u044b\u0442\u043e\u043a. \u041f\u043e\u0434\u043e\u0436\u0434\u0438\u0442\u0435 \u043d\u0435\u0441\u043a\u043e\u043b\u044c\u043a\u043e \u043c\u0438\u043d\u0443\u0442 \u0438 \u043f\u043e\u043f\u0440\u043e\u0431\u0443\u0439\u0442\u0435 \u0441\u043d\u043e\u0432\u0430.',
      err_unsupported: 'Эту ссылку здесь использовать нельзя.'
    },
    de: {
      kicker: 'Ihr Konto', title_reset: 'Neues Passwort', title_verify: 'E-Mail bestätigen', loading: 'Ihr Link wird geprüft…',
      for_account: 'Legen Sie ein neues Passwort für Teatroo fest (%s). Es ist nicht das Passwort Ihres E-Mail-Kontos.', l1: 'Neues Passwort', l2: 'Passwort wiederholen',
      rules: 'Mindestens 8 Zeichen, mit Großbuchstabe, Kleinbuchstabe und Ziffer.', mismatch: 'Die beiden Passwörter sind verschieden.',
      button: 'Passwort speichern', saving: 'Wird gespeichert…', pw_show: 'Passwort anzeigen', pw_hide: 'Passwort verbergen',
      done_reset: 'Ihr Passwort wurde geändert. Öffnen Sie Teatroo und melden Sie sich mit dem neuen Passwort an.',
      done_verify: 'Ihre E-Mail-Adresse ist bestätigt. Kehren Sie zur App zurück und melden Sie sich an.',
      err_invalid_verify: 'Dieser Link ist ungültig oder wurde schon benutzt. Melden Sie sich in der App mit Ihrer E-Mail an. Ist sie noch nicht bestätigt, tippen Sie auf „E-Mail erneut senden“.',
      err_expired_verify: 'Dieser Link ist abgelaufen. Melden Sie sich in der App mit Ihrer E-Mail an und tippen Sie auf „E-Mail erneut senden“.',
      err_invalid: 'Dieser Link ist ungültig oder wurde schon benutzt. Fordern Sie in der App einen neuen an (Anmelden, dann Passwort vergessen?).',
      err_expired: 'Dieser Link ist abgelaufen. Fordern Sie in der App einen neuen an (Anmelden, dann Passwort vergessen?).',
      err_network: 'Keine Verbindung. Prüfen Sie Ihre Internetverbindung und versuchen Sie es noch einmal.',
      err_other: 'Etwas ist schiefgelaufen. Versuchen Sie es noch einmal oder fordern Sie in der App einen neuen Link an.',
      err_rate: 'Zu viele Versuche. Bitte warte ein paar Minuten und versuche es erneut.',
      err_unsupported: 'Dieser Link kann hier nicht verwendet werden.'
    },
    fr: {
      kicker: 'Votre compte', title_reset: 'Nouveau mot de passe', title_verify: 'Confirmer l’e-mail', loading: 'Vérification de votre lien…',
      for_account: 'Créez un nouveau mot de passe pour Teatroo (%s). Ce n’est pas le mot de passe de votre messagerie.', l1: 'Nouveau mot de passe', l2: 'Répétez le mot de passe',
      rules: 'Au moins 8 caractères, avec une majuscule, une minuscule et un chiffre.', mismatch: 'Les deux mots de passe sont différents.',
      button: 'Enregistrer le mot de passe', saving: 'Enregistrement…', pw_show: 'Afficher le mot de passe', pw_hide: 'Masquer le mot de passe',
      done_reset: 'Votre mot de passe est modifié. Ouvrez Teatroo et connectez-vous avec le nouveau mot de passe.',
      done_verify: 'Votre adresse e-mail est confirmée. Revenez à l’application et connectez-vous.',
      err_invalid_verify: 'Ce lien n’est pas valide ou a déjà été utilisé. Dans l’application, connectez-vous avec votre e-mail. S’il n’est pas encore confirmé, touchez « Renvoyer l’e-mail ».',
      err_expired_verify: 'Ce lien a expiré. Dans l’application, connectez-vous avec votre e-mail et touchez « Renvoyer l’e-mail ».',
      err_invalid: 'Ce lien n’est pas valide ou a déjà été utilisé. Demandez-en un nouveau dans l’application (Connexion, puis Mot de passe oublié ?).',
      err_expired: 'Ce lien a expiré. Demandez-en un nouveau dans l’application (Connexion, puis Mot de passe oublié ?).',
      err_network: 'Pas de connexion. Vérifiez votre connexion internet et réessayez.',
      err_other: 'Une erreur s’est produite. Réessayez ou demandez un nouveau lien dans l’application.',
      err_rate: 'Trop de tentatives. Patientez quelques minutes puis r\xe9essayez.',
      err_unsupported: 'Ce lien ne peut pas être utilisé ici.'
    },
    es: {
      kicker: 'Su cuenta', title_reset: 'Nueva contraseña', title_verify: 'Confirmar el e-mail', loading: 'Comprobando su enlace…',
      for_account: 'Cree una nueva contraseña para Teatroo (%s). No es la contraseña de su correo.', l1: 'Nueva contraseña', l2: 'Repita la contraseña',
      rules: 'Al menos 8 caracteres, con mayúscula, minúscula y un número.', mismatch: 'Las dos contraseñas son distintas.',
      button: 'Guardar contraseña', saving: 'Guardando…', pw_show: 'Mostrar contraseña', pw_hide: 'Ocultar contraseña',
      done_reset: 'Su contraseña ha cambiado. Abra Teatroo e inicie sesión con la nueva contraseña.',
      done_verify: 'Su dirección de e-mail está confirmada. Vuelva a la app e inicie sesión.',
      err_invalid_verify: 'Este enlace no es válido o ya se ha usado. En la app, inicie sesión con su correo. Si aún no está confirmado, pulse «Enviar el correo otra vez».',
      err_expired_verify: 'Este enlace ha caducado. En la app, inicie sesión con su correo y pulse «Enviar el correo otra vez».',
      err_invalid: 'Este enlace no es válido o ya se ha usado. Pida uno nuevo en la app (Iniciar sesión y luego ¿Ha olvidado la contraseña?).',
      err_expired: 'Este enlace ha caducado. Pida uno nuevo en la app (Iniciar sesión y luego ¿Ha olvidado la contraseña?).',
      err_network: 'Sin conexión. Revise su conexión a internet e inténtelo de nuevo.',
      err_other: 'Algo salió mal. Inténtelo de nuevo o pida un enlace nuevo en la app.',
      err_rate: 'Demasiados intentos. Espere unos minutos e inténtelo de nuevo.',
      err_unsupported: 'Este enlace no se puede usar aquí.'
    },
    it: {
      kicker: 'Il suo account', title_reset: 'Nuova password', title_verify: 'Conferma l’e-mail', loading: 'Controllo del suo link…',
      for_account: 'Crei una nuova password per Teatroo (%s). Non è la password della sua posta.', l1: 'Nuova password', l2: 'Ripeta la password',
      rules: 'Almeno 8 caratteri, con maiuscola, minuscola e un numero.', mismatch: 'Le due password sono diverse.',
      button: 'Salva la password', saving: 'Salvataggio…', pw_show: 'Mostra password', pw_hide: 'Nascondi password',
      done_reset: 'La sua password è stata cambiata. Apra Teatroo e acceda con la nuova password.',
      done_verify: 'Il suo indirizzo e-mail è confermato. Torni all’app e acceda.',
      err_invalid_verify: 'Questo link non è valido o è già stato usato. Nell’app, acceda con la sua email. Se non è ancora confermata, tocchi “Invia di nuovo l’email”.',
      err_expired_verify: 'Questo link è scaduto. Nell’app, acceda con la sua email e tocchi “Invia di nuovo l’email”.',
      err_invalid: 'Questo link non è valido o è già stato usato. Ne richieda uno nuovo nell’app (Accedi, poi Password dimenticata?).',
      err_expired: 'Questo link è scaduto. Ne richieda uno nuovo nell’app (Accedi, poi Password dimenticata?).',
      err_network: 'Nessuna connessione. Controlli la connessione a internet e riprovi.',
      err_other: 'Qualcosa è andato storto. Riprovi o richieda un nuovo link nell’app.',
      err_rate: 'Troppi tentativi. Attenda qualche minuto e riprovi.',
      err_unsupported: 'Questo link non può essere usato qui.'
    }
  };

  /** The language of the page: the language of the e-mail (?lang= of the link), else the FIRST language of the phone's browser, else English (owner 2026-12-25:
      a Russian letter opens a Russian page). A second language of the browser is never used: a Dutch speaker with French further down the list is not sent to
      French (owner 2026-12-24). */
  function pickLanguage(browserLanguages, linkLanguage) {
    var list = [linkLanguage].concat((browserLanguages || []).slice(0, 1));
    for (var i = 0; i < list.length; i++) {
      var primary = known(list[i]);
      if (primary) return primary;
    }
    return 'en';
  }

  /** "de-AT" -> "de" when we have that language, else ''. */
  function known(code) {
    var primary = String(code || '').toLowerCase().split(/[-_]/)[0];
    return LANGS.indexOf(primary) >= 0 ? primary : '';
  }

  function parseParams(search) {
    var out = { mode: '', oobCode: '', lang: '' };
    String(search || '').replace(/^\?/, '').split('&').forEach(function (pair) {
      if (!pair) return;
      var eq = pair.indexOf('=');
      var k = eq < 0 ? pair : pair.slice(0, eq);
      var v = eq < 0 ? '' : pair.slice(eq + 1);
      try { v = decodeURIComponent(v.replace(/\+/g, ' ')); } catch (e) { v = ''; }
      if (k === 'mode') out.mode = v;
      else if (k === 'oobCode') out.oobCode = v;
      else if (k === 'lang') out.lang = v;
    });
    return out;
  }

  /** The same rule as in the app: at least 8 characters, an uppercase letter, a lowercase letter and a digit. */
  function passwordIsStrong(pw) {
    return typeof pw === 'string' && pw.length >= 8 && /\p{Lu}/u.test(pw) && /\p{Ll}/u.test(pw) && /\d/.test(pw);
  }

  /** Maps the error name of our service (invalid, expired, weak, rate, network, other) to the key of a text. */
  function errorKey(code) {
    switch (String(code || '')) {
      case 'invalid': return 'err_invalid';
      case 'expired': return 'err_expired';
      case 'weak': return 'rules';
      case 'rate': return 'err_rate';
      case 'network': return 'err_network';
      default: return 'err_other';
    }
  }

  /** A confirmation link that does not work has its own advice: the password has nothing to do with it. */
  function verifyKey(key) {
    return key === 'err_invalid' || key === 'err_expired' ? key + '_verify' : key;
  }

  /** One call to our service: POST api + path with a JSON body; resolves with the answer, rejects with {code: 'invalid' | ...}. */
  function post(fetchFn, api, path, body) {
    return fetchFn(String(api).replace(/\/+$/, '') + path, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
      referrerPolicy: 'no-referrer', credentials: 'omit', cache: 'no-store'
    }).then(function (r) {
      return r.json().then(function (j) {
        if (r.ok && j && j.ok) return j;
        throw { code: (j && j.error) || 'other' };
      }, function () { throw { code: 'other' }; });
    }, function () { throw { code: 'network' }; });
  }

  /** The eye of a password field: shows or hides what is typed; its spoken name follows the state. */
  function wireEye(doc, t, id) {
    var input = doc.getElementById(id), eye = doc.getElementById(id + '-eye');
    if (!input || !eye) return;
    function set(shown) {
      input.type = shown ? 'text' : 'password';
      eye.setAttribute('aria-pressed', shown ? 'true' : 'false');
      eye.setAttribute('aria-label', shown ? t.pw_hide : t.pw_show);
    }
    set(false);
    eye.onclick = function () { set(input.type === 'password'); };
  }

  /** env: search, languages, fetch, clearUrl(), document, api (the address of our service). Everything the page needs comes in here, so the logic can be tested. */
  function start(env) {
    var doc = env.document;
    var params = parseParams(env.search);
    var lang = pickLanguage(env.languages, params.lang);
    api.linkLang = known(params.lang);   // assets/site.js: a language of the link also beats the one chosen in the menu on an earlier visit
    var t = T[lang];
    function el(id) { return doc.getElementById(id); }
    var shown = { msg: '', err: '', btn: 'button', email: null };   // the keys of the texts on the page, so another language can write them again
    function say(key) { shown.msg = key; el('r-msg').textContent = t[key] || t.err_other; el('r-msg').hidden = false; }
    function showError(key) { say(key); el('r-form').hidden = true; }
    function fail(key) { shown.err = key; el('r-err').textContent = t[key] || t.err_other; el('r-err').hidden = false; }
    function button(key) { shown.btn = key; el('r-btn').textContent = t[key]; }
    function accountLine() {
      var parts = t.for_account.split('%s');
      el('r-for').textContent = parts[0] + shown.email + (parts[1] || '');
    }
    if (env.clearUrl) env.clearUrl();   // the one-time code must not stay in the address bar or in the history

    var reset = params.mode === 'resetPassword';
    var verify = params.mode === 'verifyEmail';
    function write(code) {
      lang = code;
      t = T[lang];
      if (doc.documentElement) doc.documentElement.lang = lang;
      var title = reset ? t.title_reset : verify ? t.title_verify : t.kicker;
      el('r-kicker').textContent = t.kicker;
      el('r-title').textContent = title;
      doc.title = title + ': Teatroo';
      el('r-l1').textContent = t.l1; el('r-l2').textContent = t.l2; el('r-rules').textContent = t.rules; button(shown.btn);
      wireEye(doc, t, 'r-pw'); wireEye(doc, t, 'r-pw2');
      if (shown.msg) el('r-msg').textContent = t[shown.msg] || t.err_other;
      if (shown.err) el('r-err').textContent = t[shown.err] || t.err_other;
      if (shown.email !== null) accountLine();
    }
    write(lang);
    api.relang = function (code) { if (LANGS.indexOf(code) >= 0) write(code); };
    say('loading');

    if (!reset && !verify) return showError('err_unsupported');
    if (!params.oobCode) return showError(verify ? verifyKey('err_invalid') : 'err_invalid');
    if (!env.api) return showError('err_other');   // the address of the service is not set yet (site_settings.json)

    if (verify) {
      return post(env.fetch, env.api, '/v1/verify-email', { oobCode: params.oobCode }).then(function () {
        say('done_verify');
      }, function (e) { showError(verifyKey(errorKey(e && e.code))); });
    }

    return post(env.fetch, env.api, '/v1/check', { oobCode: params.oobCode }).then(function (info) {
      shown.email = info && info.email ? info.email : '';
      accountLine();
      el('r-msg').hidden = true;
      el('r-form').hidden = false;
      el('r-form').onsubmit = function (ev) {
        if (ev && ev.preventDefault) ev.preventDefault();
        var pw = el('r-pw').value, pw2 = el('r-pw2').value, err = el('r-err');
        err.hidden = true; shown.err = '';
        if (!passwordIsStrong(pw)) { fail('rules'); return false; }
        if (pw !== pw2) { fail('mismatch'); return false; }
        el('r-btn').disabled = true; button('saving');
        post(env.fetch, env.api, '/v1/confirm', { oobCode: params.oobCode, newPassword: pw }).then(function () {
          el('r-form').hidden = true;
          say('done_reset');
        }, function (e) {
          el('r-btn').disabled = false; button('button');
          var k = errorKey(e && e.code);
          if (k === 'err_invalid' || k === 'err_expired') return showError(k);
          fail(k);
        });
        return false;
      };
    }, function (e) { showError(errorKey(e && e.code)); });
  }

  var api = { LANGS: LANGS, T: T, pickLanguage: pickLanguage, parseParams: parseParams, passwordIsStrong: passwordIsStrong, errorKey: errorKey, start: start };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.TeatrooReset = api;

  if (root.document && root.location && root.fetch && root.document.getElementById('r-form')) {
    start({
      search: root.location.search,
      languages: root.navigator && (root.navigator.languages || [root.navigator.language]),
      fetch: root.fetch.bind(root),
      clearUrl: function () { try { root.history.replaceState(null, '', root.location.pathname); } catch (e) {} },
      document: root.document,
      api: root.TEATROO_MAIL_API
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
