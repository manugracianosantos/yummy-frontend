(() => {
  const profileKey = 'yummy-client-profile';
  const form = document.querySelector('[data-profile-form]');
  if (!form) return;

  const auth = JSON.parse(sessionStorage.getItem('yummy-client-auth') || 'null');
  const profile = JSON.parse(localStorage.getItem(profileKey) || 'null');

  form.elements.nome.value = profile?.nome || '';
  form.elements.email.value = profile?.email || '';
  form.elements.telefone.value = profile?.telefone || auth?.telefone || '';

  const newPassword = form.elements.nova_senha;
  const confirmPassword = form.elements.confirmar_senha;
  const confirmField = document.querySelector('[data-confirm-password-field]');
  const passwordError = document.querySelector('[data-password-error]');

  const syncPasswordFields = () => {
    const hasPassword = newPassword.value.length > 0;
    confirmField.hidden = !hasPassword;
    confirmPassword.required = hasPassword;
    if (!hasPassword) {
      confirmPassword.value = '';
      passwordError.textContent = '';
    }
  };

  newPassword.addEventListener('input', syncPasswordFields);

  document.querySelectorAll('[data-password-toggle]').forEach(button => {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.dataset.passwordToggle);
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      button.textContent = show ? 'Ocultar' : 'Mostrar';
    });
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    passwordError.textContent = '';

    if (!form.reportValidity()) return;
    if (newPassword.value && newPassword.value !== confirmPassword.value) {
      passwordError.textContent = 'As senhas não coincidem.';
      confirmPassword.focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    const updatedProfile = {
      nome: String(data.nome || '').trim(),
      email: String(data.email || '').trim(),
      telefone: String(data.telefone || '').trim()
    };

    // BACKEND: substituir localStorage por PATCH/PUT do cliente autenticado.
    // A nova senha deve ser enviada por HTTPS ao backend e nunca persistida no navegador.
    localStorage.setItem(profileKey, JSON.stringify(updatedProfile));
    sessionStorage.setItem('yummy-client-auth', JSON.stringify({ ...(auth || {}), telefone: updatedProfile.telefone, verificado: true }));
    sessionStorage.setItem('yummy-customer', JSON.stringify(updatedProfile));

    const success = document.querySelector('[data-profile-success]');
    success.textContent = data.nova_senha ? 'Perfil e senha atualizados nesta demonstração.' : 'Perfil atualizado nesta demonstração.';
    success.hidden = false;
    newPassword.value = '';
    confirmPassword.value = '';
    syncPasswordFields();
  });
})();
