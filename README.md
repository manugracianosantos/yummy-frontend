# Yummy — front-end PHP demonstrativo

Projeto preparado para integração futura com backend, sem banco de dados, autenticação real, SMS real ou persistência definitiva.

## Executar localmente

Na pasta do projeto:

```text
php -S localhost:8000
```

Abra `http://localhost:8000`.

- A entrada principal direciona ao login do cliente.
- O login do cliente usa telefone + senha e redireciona para uma página de verificação por SMS simulada; qualquer código numérico de 6 dígitos funciona na demonstração.
- O link “Você é estabelecimento?” direciona ao login da loja já existente.
- O login da loja continua demonstrativo.

## Arquitetura

```text
Tela PHP → JavaScript da tela → endpoint mock PHP → arquivo JSON
```

O perfil do cliente permite nome obrigatório, e-mail opcional, telefone e troca de senha. Dados demonstrativos usam armazenamento do navegador; a senha não é persistida. O espelhamento de status entre painel/cliente também é apenas demonstrativo. O backend deverá substituir essas simulações por autenticação, persistência e consulta real.

Consulte `BACKEND_INTEGRATION.md` para contratos, métodos e pendências de servidor.
