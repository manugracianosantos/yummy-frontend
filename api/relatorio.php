<?php
declare(strict_types=1);

// BACKEND: substituir o CSV demonstrativo pela geração do relatório real do período solicitado.
$inicio = $_GET['inicio'] ?? '2026-08-01';
$fim = $_GET['fim'] ?? '2026-08-31';
$safeName = preg_replace('/[^0-9-]/', '', $inicio . '_' . $fim);
header('Content-Type: text/csv; charset=utf-8');
header('Content-Disposition: attachment; filename="relatorio-yummy-' . $safeName . '.csv"');
echo "\xEF\xBB\xBF";
$output = fopen('php://output', 'wb');
fputcsv($output, ['Período inicial', 'Período final', 'Total de pedidos', 'Faturamento'], ';');
fputcsv($output, [$inicio, $fim, 142, '4832,50'], ';');
fclose($output);
