(() => {
  const loginForm = document.querySelector('[data-client-login-form]');
  if (!loginForm) return;

  loginForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!loginForm.reportValidity()) return;

    const data = Object.fromEntries(new FormData(loginForm));
    const telefone = String(data.telefone || '').trim();

    // BACKEND: autenticar telefone/senha e disparar o SMS antes deste redirecionamento.
    sessionStorage.setItem('yummy-auth-pending', JSON.stringify({ telefone }));
    location.href = 'verificacao.php';
  });

  document.querySelectorAll('[data-password-toggle]').forEach(button => {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.dataset.passwordToggle);
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      button.textContent = show ? 'Ocultar' : 'Mostrar';
      button.setAttribute('aria-label', show ? 'Ocultar senha' : 'Mostrar senha');
    });
  });
})();
