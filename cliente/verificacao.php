<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Verificação por SMS | Yummy</title>
  <link rel="stylesheet" href="../assets/css/app.css">
</head>
<body class="auth">
  <main class="auth-card auth-card-client">
    <div class="auth-brand"><img src="../assets/images/logo-yummy.png" alt=""><span>Yummy</span></div>
    <a class="text-btn auth-back" href="login.php">← Voltar</a>
    <p class="eyebrow auth-eyebrow">Verificação</p>
    <h1>Confirme seu telefone</h1>
    <p>Enviamos um código de 6 dígitos por SMS para <strong data-sms-phone></strong>.</p>

    <form data-sms-form novalidate>
      <div class="field">
        <label for="codigo">Código de verificação</label>
        <input id="codigo" name="codigo" class="verification-input" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" placeholder="000000" required>
        <small>Ambiente de demonstração: use qualquer código com 6 dígitos.</small>
      </div>
      <div class="alert error" data-sms-error hidden></div>
      <button class="btn btn-primary full" type="submit">Validar e entrar</button>
    </form>
    <button class="text-btn resend-link" type="button" data-resend-code>Reenviar código</button>
  </main>
  <script src="../assets/js/verificacao.js"></script>
</body>
</html>
