# Integração futura do backend — Yummy

Este projeto entrega o front em PHP com dados e endpoints mockados. Nenhuma autenticação, SMS, persistência de perfil, alteração definitiva de status ou banco de dados foi implementada. O objetivo é manter o layout e os contratos prontos para o time de backend assumir as integrações sem reconstruir as telas.

## Padrão de resposta

Sucesso:

```json
{"success": true, "data": {}, "message": null}
```

Erro:

```json
{"success": false, "data": null, "message": "Descrição do erro."}
```

## Autenticação do cliente

Tela: `cliente/login.php`  
Front: `assets/js/cliente-login.js`

Fluxo atual de demonstração:

1. Cliente informa `telefone` e `senha`.
2. O front simula o envio do SMS.
3. Qualquer código numérico de 6 dígitos é aceito na demonstração.
4. Após a validação visual, o cliente é enviado para `cliente/cardapio.php`.

O login do estabelecimento continua em `login.php` e não teve sua regra alterada.

### Contratos esperados para o backend

Autenticar telefone e senha e solicitar o SMS:

`POST /api/auth/cliente/login`

```json
{
  "telefone": "(11) 99999-9999",
  "senha": "senha-do-cliente"
}
```

Resposta esperada deve indicar que há uma verificação pendente, sem expor o código.

Validar código:

`POST /api/auth/cliente/verificar-sms`

```json
{
  "telefone": "(11) 99999-9999",
  "codigo": "123456"
}
```

O servidor deverá controlar geração, expiração, tentativas, rate limit, sessão/token e disparo real do SMS. Senhas e códigos nunca devem ser validados apenas no navegador.

## Perfil do cliente

Tela: `cliente/perfil.php`  
Front: `assets/js/perfil.js`

O perfil permite editar:

```json
{
  "nome": "Ana",
  "email": "ana@exemplo.com",
  "telefone": "(11) 99999-9999",
  "nova_senha": "opcional"
}
```

`nome` e `telefone` são obrigatórios. `email` e `nova_senha` são opcionais. Na demonstração, nome/e-mail/telefone ficam em `localStorage` e a senha nunca é persistida no navegador.

Contrato sugerido para integração:

`PATCH /api/clientes/me`

O backend deve identificar o cliente pela sessão autenticada, validar unicidade/formato do telefone, confirmar as regras de troca de senha e nunca retornar a senha atual ao front-end.

## Produtos

- `GET /api/produtos.php`: lista produtos. Mock atual: `data/produtos.json`.
- `POST /api/produtos.php`: cria produto. Retorna ID simulado.
- `PATCH /api/produtos.php?id={id}`: atualiza produto.
- `PUT /api/produtos.php?id={id}`: alternativa de atualização completa.
- `DELETE /api/produtos.php?id={id}`: remove produto.

Corpo esperado:

```json
{
  "nome": "Coca-Cola",
  "categoria": "Bebidas",
  "preco": 5.00,
  "estoque": 12,
  "descricao": "",
  "imagem": null,
  "ativo": true
}
```

Upload/armazenamento real de imagens ainda não existe.

## Dashboard

- `GET /api/dashboard.php`: retorna período, resumo, produtos mais vendidos e pedidos recentes.

O card de faturamento foi removido do Dashboard. O resumo consumido pela tela agora espera:

```json
{
  "total_pedidos": 142,
  "produtos_cadastrados": 6,
  "produtos_estoque_baixo": 2
}
```

O relatório CSV continua sendo uma funcionalidade separada e demonstrativa.

## Pedidos e status

- `GET /api/pedidos.php`: lista pedidos do painel.
- `POST /api/pedidos.php`: cria pedido, ainda de forma simulada.
- `PATCH /api/pedidos.php?id={id}`: contrato preparado para alterar o status.

Corpo da alteração de status:

```json
{"status": "aceito"}
```

Fluxo visual preparado:

`recebido → aceito → em_preparo → pronto → retirado`

O painel permite avançar e voltar uma etapa. Na demonstração, as alterações são mantidas em `localStorage` para permitir que `cliente/pedido.php` reflita a mudança no mesmo navegador.

O backend deverá:

- validar se a transição é permitida;
- persistir o status atual;
- registrar histórico/auditoria das mudanças;
- garantir que o estabelecimento só altere seus próprios pedidos;
- disponibilizar o status ao cliente autenticado;
- notificar o cliente quando aplicável.

Corpo enviado pelo checkout atualmente:

```json
{
  "cliente": {"nome": "Ana", "telefone": "(11) 99999-9999"},
  "itens": [{"produto_id": 1, "quantidade": 2}],
  "data_retirada": "2026-08-20",
  "horario_retirada": "15:00",
  "tipo_recebimento": "retirada",
  "observacoes": "",
  "aceite_termos": true
}
```

O servidor deverá recalcular preços/totais e nunca confiar em valores financeiros vindos do navegador.

No aceite obrigatório, o servidor deverá registrar a versão vigente e a data/hora gerada no servidor.

## Relatório

- `GET /api/relatorio.php?inicio=YYYY-MM-DD&fim=YYYY-MM-DD`: baixa CSV demonstrativo.

O backend deverá validar o período, autorização e gerar o relatório real.

## Mocks atuais

- `data/produtos.json`: catálogo e estoque.
- `data/dashboard.json`: indicadores do dashboard.
- `data/pedidos.json`: pedidos do painel.
- `data/configuracoes.json`: configurações demonstrativas.

## Pendências obrigatórias de servidor

- Autenticação segura de cliente e estabelecimento.
- Integração com provedor de SMS e verificação do código.
- Persistência do perfil do cliente.
- Sessões/tokens e autorização.
- Persistência de produtos e pedidos.
- Persistência e histórico de status.
- Consulta do status pelo cliente em tempo real/polling, se desejado.
- Cálculo confiável de preços, totais e estoque.
- Registro do aceite dos documentos.
- Upload/armazenamento seguro de imagens.
- Geração definitiva do relatório.
- Logs, tratamento de erros e integrações externas.

A camada `assets/js/api.js` deve continuar centralizando as requisições. Preservando contratos e respostas, a troca do mock por backend real não exige reconstrução das telas.
