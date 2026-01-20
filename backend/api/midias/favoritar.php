<?php
/**
 * Endpoint para favoritar/desfavoritar mídia
 * POST /api/midias/favoritar.php?id={id}
 * 
 * Alterna o status de favorito de uma mídia
 */

require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../utils/resposta.php';
require_once __DIR__ . '/../../middleware/auth.php';

configurarCORS();

// Aceitar apenas método POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    responderErro('Método não permitido', 'METHOD_NOT_ALLOWED', 405);
}

// Verificar autenticação
$usuario = verificarAutenticacao();

// Obter ID da mídia
$midiaId = $_GET['id'] ?? $_POST['id'] ?? null;

if (!$midiaId) {
    responderErro('ID da mídia não fornecido', 'MISSING_MEDIA_ID', 400);
}

try {
    $db = getConnection();
    
    // Verificar se a mídia existe e pertence ao usuário
    $stmt = $db->prepare('SELECT id, favorito FROM midias WHERE id = ? AND usuario_id = ? AND deletado = FALSE');
    $stmt->execute([$midiaId, $usuario['id']]);
    $midia = $stmt->fetch();
    
    if (!$midia) {
        responderErro('Mídia não encontrada', 'MEDIA_NOT_FOUND', 404);
    }
    
    // Alternar favorito (usar 1/0 para compatibilidade com MariaDB)
    $favoritoAtual = (bool)$midia['favorito'];
    $novoFavorito = !$favoritoAtual;
    
    $updateStmt = $db->prepare('UPDATE midias SET favorito = ? WHERE id = ?');
    $updateStmt->execute([$novoFavorito ? 1 : 0, $midiaId]);
    
    responderSucesso([
        'favorito' => $novoFavorito
    ]);
    
} catch (PDOException $e) {
    error_log('Erro ao favoritar mídia: ' . $e->getMessage());
    responderErro('Erro interno do servidor', 'SERVER_ERROR', 500);
}
