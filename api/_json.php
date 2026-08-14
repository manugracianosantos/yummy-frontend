<?php
declare(strict_types=1);

function jsonResponse(array $payload, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function readMock(string $filename): void
{
    $path = dirname(__DIR__) . '/data/' . $filename;
    if (!is_file($path) || ($contents = file_get_contents($path)) === false) {
        jsonResponse(['success' => false, 'data' => null, 'message' => 'Dados mock indisponíveis.'], 500);
    }
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo $contents;
    exit;
}

function requestBody(): array
{
    $body = json_decode(file_get_contents('php://input') ?: '{}', true);
    return is_array($body) ? $body : [];
}
