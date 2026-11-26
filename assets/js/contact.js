/* FormSubmit procesa el envío. La propietaria debe confirmar el primer correo de activación.
   AJAX conserva la página. El POST normal es una alternativa explícita si no llega confirmación.
   Nunca se simula un envío ni se reintenta automáticamente. */
(() => {
  'use strict';
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  const fields = form.querySelector('fieldset');
  const submit = form.querySelector('button[type="submit"]');
  const normalLabel = form.querySelector('[data-submit-label]');
  const pendingLabel = form.querySelector('[data-submit-pending]');
  const status = form.querySelector('#contact-form-status');
  const recovery = form.querySelector('[data-contact-recovery]');
  const nativeSubmit = form.querySelector('[data-native-submit]');
  const localNote = form.querySelector('[data-contact-local-note]');
  const urlField = form.querySelector('[data-contact-url]');
  const subjectField = form.querySelector('[name="_subject"]');
  const httpPage = /^https?:$/.test(window.location.protocol);
  const pageUrl = httpPage ? window.location.origin + window.location.pathname : '';
  const translate = (es, en) => document.documentElement.lang === 'en' ? en : es;
  let submitting = false;

  if (urlField) urlField.value = pageUrl;
  if (localNote) localNote.hidden = httpPage;

  function setStatus(state, es, en, allowNative = false) {
    status.hidden = false;
    status.replaceChildren();
    for (const [language, text] of [['es', es], ['en', en]]) {
      const span = document.createElement('span');
      span.dataset.lang = language;
      span.lang = language;
      span.textContent = text;
      status.append(span);
    }
    status.dataset.state = state;
    recovery.hidden = !(allowNative && httpPage);
    status.focus({ preventScroll: false });
  }

  function setBusy(busy) {
    submitting = busy;
    form.setAttribute('aria-busy', String(busy));
    fields.disabled = busy;
    submit.disabled = busy;
    nativeSubmit.disabled = busy;
    normalLabel.hidden = busy;
    pendingLabel.hidden = !busy;
  }

  for (const input of form.querySelectorAll('input[required], textarea[required]')) {
    input.addEventListener('input', () => input.setCustomValidity(''));
  }
  // Restore controls if a visitor returns from the alternative submission page.
  window.addEventListener('pageshow', () => setBusy(false));

  form.addEventListener('submit', async event => {
    if (submitting) { event.preventDefault(); return; }
    for (const input of form.querySelectorAll('input[required], textarea[required]')) {
      input.setCustomValidity('');
      input.value = input.value.trim();
      if (!input.value) input.setCustomValidity(translate('Completa este campo.', 'Please fill out this field.'));
    }
    if (!form.reportValidity()) { event.preventDefault(); return; }

    if (!httpPage) {
      event.preventDefault();
      setStatus('error',
        'Este archivo no puede enviar mensajes directamente. Ábrelo con Live Server o desde la web publicada. Si lo prefieres, usa el correo que aparece debajo.',
        'This local file cannot send messages directly. Open it with Live Server or at the published website. You can also use the email address below.');
      return;
    }
    if (navigator.onLine === false) {
      event.preventDefault();
      setStatus('error',
        'Parece que no hay conexión a Internet. Tu mensaje sigue aquí; vuelve a intentarlo cuando recuperes la conexión.',
        'You appear to be offline. Your message is still here; please try again when you are connected.');
      return;
    }

    const values = new FormData(form);
    if (String(values.get('_honey') || '').trim()) {
      event.preventDefault();
      setStatus('error', 'No se ha podido enviar el formulario. Puedes escribirme por correo.', 'The form could not be sent. You can email me instead.');
      return;
    }
    const payload = Object.fromEntries(values.entries());
    payload._subject = `Portfolio de Ana · ${payload.subject}`;
    payload._url = pageUrl;
    if (subjectField) subjectField.value = payload._subject;
    if (urlField) urlField.value = pageUrl;

    if (event.submitter === nativeSubmit) {
      // Let the browser perform the normal POST; do not disable its fields or report success.
      submitting = true;
      return;
    }

    event.preventDefault();
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 25000);
    status.hidden = true;
    recovery.hidden = true;
    setBusy(true);

    try {
      const response = await fetch(form.dataset.endpoint, {
        method: 'POST',
        mode: 'cors',
        credentials: 'omit',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      if (response.status === 429) {
        setStatus('error',
          'El servicio ha recibido demasiadas solicitudes. Espera unos minutos antes de volver a intentarlo, o escríbeme al correo de abajo.',
          'The service has received too many requests. Wait a few minutes before trying again, or email me below.');
        return;
      }
      const result = await response.json();
      const accepted = result && (result.success === true || result.success === 'true');
      const providerMessage = typeof result?.message === 'string' ? result.message : '';
      if (/activat|confirm (?:your )?(?:email|form)|verify (?:your )?email/i.test(providerMessage)) {
        setStatus('activation',
          'Falta confirmar el formulario desde el correo de Ana. Si esta es tu web, abre el mensaje de FormSubmit en anarodriguezpiqueras@gmail.com, pulsa «Activate Form» y vuelve a probar. Revisa también Spam. Mientras tanto, puedes escribir al correo de abajo.',
          'Ana needs to confirm this form from her inbox. If this is your website, open the FormSubmit email sent to anarodriguezpiqueras@gmail.com, click “Activate Form” and try again. Check Spam too. In the meantime, you can email the address below.');
        return;
      }
      if (/captcha|robot|verification required/i.test(providerMessage)) {
        setStatus('error',
          'El servicio de envío necesita una comprobación. Pulsa «Continuar el envío» para completarla; tu mensaje se conserva.',
          'The sending service needs a verification step. Choose “Continue sending” to complete it; your message is preserved.', true);
        return;
      }
      if (!response.ok || !accepted) throw new Error('Submission not confirmed');
      form.reset();
      if (urlField) urlField.value = pageUrl;
      setStatus('success',
        'El servicio ha aceptado tu mensaje. Gracias por escribirme.',
        'The service has accepted your message. Thank you for getting in touch.');
    } catch (error) {
      const timedOut = error?.name === 'AbortError';
      setStatus('error',
        timedOut
          ? 'El servicio está tardando y no ha confirmado el envío. Tu mensaje sigue aquí. Puedes volver a intentarlo, continuar el envío con el botón de abajo o escribirme por correo.'
          : 'No ha llegado la confirmación del envío. Tu mensaje sigue aquí. Puedes volver a intentarlo, continuar el envío con el botón de abajo o escribirme por correo.',
        timedOut
          ? 'The service is taking too long and has not confirmed the submission. Your message is still here. You can retry, continue with the button below, or email me.'
          : 'The submission has not been confirmed. Your message is still here. You can retry, continue with the button below, or email me.', true);
    } finally {
      window.clearTimeout(timeout);
      setBusy(false);
    }
  });
})();
