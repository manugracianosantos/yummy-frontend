<?php
declare(strict_types=1);
require __DIR__ . '/_json.php';

// BACKEND: substituir este mock por persistência real, preservando os contratos documentados.
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'GET') {
    readMock('produtos.json');
}

$body = requestBody();
if ($method === 'POST') {
    $body['id'] = random_int(1000, 9999);
    jsonResponse(['success' => true, 'data' => $body, 'message' => 'Produto adicionado (simulação).'], 201);
}
if (in_array($method, ['PATCH', 'PUT'], true) && isset($_GET['id'])) {
    $body['id'] = (int) $_GET['id'];
    jsonResponse(['success' => true, 'data' => $body, 'message' => 'Produto atualizado (simulação).']);
}
if ($method === 'DELETE' && isset($_GET['id'])) {
    jsonResponse(['success' => true, 'data' => ['id' => (int) $_GET['id']], 'message' => 'Produto excluído (simulação).']);
}
jsonResponse(['success' => false, 'data' => null, 'message' => 'Método ou identificador inválido.'], 400);
