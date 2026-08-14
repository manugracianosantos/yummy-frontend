<?php
declare(strict_types=1);
require __DIR__ . '/_json.php';

// BACKEND: persistir pedidos/status e validar autorização. Este arquivo apenas mantém o contrato para o front.
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'GET') {
    readMock('pedidos.json');
}
if ($method === 'POST') {
    $body = requestBody();
    if (($body['aceite_termos'] ?? false) !== true || ($body['tipo_recebimento'] ?? '') !== 'retirada') {
        jsonResponse(['success' => false, 'data' => null, 'message' => 'Aceite dos termos e retirada na loja são obrigatórios.'], 422);
    }
    jsonResponse(['success' => true, 'data' => ['id' => 1052, 'status' => 'recebido', 'tipo_recebimento' => 'retirada'], 'message' => 'Pedido confirmado (simulação).'], 201);
}
if (in_array($method, ['PATCH', 'PUT'], true)) {
    $id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT);
    $body = requestBody();
    $status = (string)($body['status'] ?? '');
    $allowed = ['recebido', 'aceito', 'em_preparo', 'pronto', 'retirado'];
    if (!$id || !in_array($status, $allowed, true)) {
        jsonResponse(['success' => false, 'data' => null, 'message' => 'Pedido ou status inválido.'], 422);
    }
    // BACKEND: validar transição de status, persistir histórico e notificar o cliente quando aplicável.
    jsonResponse(['success' => true, 'data' => ['id' => $id, 'status' => $status], 'message' => 'Status atualizado (simulação).']);
}
jsonResponse(['success' => false, 'data' => null, 'message' => 'Método não permitido.'], 405);
