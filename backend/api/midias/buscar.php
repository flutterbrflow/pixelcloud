<?php
/**
 * Endpoint para buscar uma mídia específica
 * GET /api/midias/buscar.php?id={id}
 * 
 * Retorna dados completos de uma mídia
 */

require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../utils/resposta.php';
require_once __DIR__ . '/../../middleware/auth.php';

configurarCORS();

// Aceitar apenas método GET
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    responderErro('Método não permitido', 'METHOD_NOT_ALLOWED', 405);
}

// Verificar autenticação
$usuario = verificarAutenticacao();

// Obter ID da mídia
$midiaId = $_GET['id'] ?? null;

if (!$midiaId) {
    responderErro('ID da mídia não fornecido', 'MISSING_MEDIA_ID', 400);
}

try {
    $db = getConnection();
    
    // Buscar mídia completa
    $stmt = $db->prepare('
        SELECT 
            id, titulo, url, thumbnail_url, tipo, duracao, favorito,
            largura, altura, tamanho, camera, lente, iso, abertura, obturador,
            localizacao, criado_em, data_captura
        FROM midias 
        WHERE id = ? AND usuario_id = ? AND deletado = FALSE
    ');
    $stmt->execute([$midiaId, $usuario['id']]);
    $midia = $stmt->fetch();
    
    if (!$midia) {
        responderErro('Mídia não encontrada', 'MEDIA_NOT_FOUND', 404);
    }
    
    // Formatar resposta
    $data = new DateTime($midia['data_captura'] ?? $midia['criado_em']);
    $hoje = new DateTime('today');
    $ontem = new DateTime('yesterday');
    
    if ($data >= $hoje) {
        $grupo = 'Hoje';
    } elseif ($data >= $ontem) {
        $grupo = 'Ontem';
    } else {
        $grupo = ucfirst(strftime('%B de %Y', $data->getTimestamp()));
    }
    
    $resposta = [
        'id' => (string)$midia['id'],
        'url' => $midia['url'],
        'thumbnailUrl' => $midia['thumbnail_url'],
        'titulo' => $midia['titulo'],
        'data' => $midia['data_captura'] ?? $midia['criado_em'],
        'grupo' => $grupo,
        'tipo' => $midia['tipo'],
        'duracao' => $midia['duracao'],
        'favorito' => (bool)$midia['favorito'],
        'metadata' => $midia['largura'] ? [
            'largura' => (int)$midia['largura'],
            'altura' => (int)$midia['altura'],
            'tamanho' => formatarTamanho($midia['tamanho']),
            'camera' => $midia['camera'],
            'lente' => $midia['lente'],
            'iso' => $midia['iso'],
            'abertura' => $midia['abertura'],
            'obturador' => $midia['obturador'],
            'localizacao' => $midia['localizacao']
        ] : null
    ];
    
    responderSucesso($resposta);
    
} catch (PDOException $e) {
    error_log('Erro ao buscar mídia: ' . $e->getMessage());
    responderErro('Erro interno do servidor', 'SERVER_ERROR', 500);
}
