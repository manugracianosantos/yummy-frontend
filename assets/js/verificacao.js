(() => {
  const pending = JSON.parse(sessionStorage.getItem('yummy-auth-pending') || 'null');
  if (!pending?.telefone) {
    location.replace('login.php');
    return;
  }

  const phoneTarget = document.querySelector('[data-sms-phone]');
  const form = document.querySelector('[data-sms-form]');
  const error = document.querySelector('[data-sms-error]');
  phoneTarget.textContent = pending.telefone;

  form.addEventListener('submit', event => {
    event.preventDefault();
    const code = String(new FormData(form).get('codigo') || '').trim();
    if (!/^\d{6}$/.test(code)) {
      error.textContent = 'Digite um código válido com 6 dígitos.';
      error.hidden = false;
      return;
    }

    // BACKEND: validar o código no servidor e somente então criar a sessão autenticada.
    sessionStorage.removeItem('yummy-auth-pending');
    sessionStorage.setItem('yummy-client-auth', JSON.stringify({ telefone: pending.telefone, verificado: true }));
    location.href = 'cardapio.php';
  });

  document.querySelector('[data-resend-code]').addEventListener('click', event => {
    // BACKEND: solicitar um novo código aplicando expiração e rate limit.
    event.currentTarget.textContent = 'Código reenviado';
    setTimeout(() => { event.currentTarget.textContent = 'Reenviar código'; }, 1800);
  });
})();
