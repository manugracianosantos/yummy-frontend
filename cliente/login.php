<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Entrar | Yummy</title>
  <link rel="stylesheet" href="../assets/css/app.css">
</head>
<body class="auth">
  <main class="auth-card auth-card-client">
    <div class="auth-brand"><img src="../assets/images/logo-yummy.png" alt=""><span>Yummy</span></div>
    <p class="eyebrow auth-eyebrow">Cliente</p>
    <h1>Entre na sua conta</h1>
    <p>Use seu telefone e senha para acessar o cardápio.</p>

    <form data-client-login-form novalidate>
      <div class="field">
        <label for="telefone">Telefone</label>
        <input id="telefone" name="telefone" type="tel" autocomplete="tel" inputmode="tel" placeholder="(11) 99999-9999" required>
      </div>
      <div class="field">
        <label for="senha">Senha</label>
        <div class="password-field">
          <input id="senha" name="senha" type="password" autocomplete="current-password" minlength="4" required>
          <button class="password-toggle" type="button" data-password-toggle="senha" aria-label="Mostrar senha">Mostrar</button>
        </div>
      </div>
      <div class="alert info" data-login-info hidden></div>
      <button class="btn btn-primary full" type="submit">Continuar</button>
    </form>

    <a class="btn btn-secondary full establishment-access" href="../login.php">Acesso Estabelecimento</a>
  </main>
  <script src="../assets/js/cliente-login.js"></script>
</body>
</html>
