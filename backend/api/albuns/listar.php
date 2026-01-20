<?php
/**
 * Endpoint para listar álbuns do usuário
 * GET /api/albuns/listar.php
 * 
 * Retorna lista de álbuns do usuário autenticado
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

try {
    $db = getConnection();
    
    // Buscar álbuns do usuário com contagem de mídias
    $stmt = $db->prepare('
        SELECT 
            a.id, a.titulo, a.descricao, a.tipo, a.tipo_inteligente, a.criado_em,
            (SELECT COUNT(*) FROM album_midias am 
             JOIN midias m ON am.midia_id = m.id 
             WHERE am.album_id = a.id AND m.deletado = FALSE) as total_midias,
            (SELECT m.thumbnail_url FROM album_midias am 
             JOIN midias m ON am.midia_id = m.id 
             WHERE am.album_id = a.id AND m.deletado = FALSE 
             ORDER BY m.criado_em DESC LIMIT 1) as cover_url
        FROM albuns a 
        WHERE a.usuario_id = ? 
        ORDER BY a.criado_em DESC
    ');
    $stmt->execute([$usuario['id']]);
    $albuns = $stmt->fetchAll();
    
    // Formatar resposta
    $albunsFormatados = array_map(function($album) {
        return [
            'id' => (string)$album['id'],
            'titulo' => $album['titulo'],
            'descricao' => $album['descricao'],
            'coverUrl' => $album['cover_url'],
            'count' => (int)$album['total_midias'],
            'tipo' => $album['tipo'],
            'tipoInteligente' => $album['tipo_inteligente'],
            'criadoEm' => $album['criado_em']
        ];
    }, $albuns);
    
    responderSucesso([
        'albuns' => $albunsFormatados,
        'total' => count($albuns)
    ]);
    
} catch (PDOException $e) {
    error_log('Erro ao listar álbuns: ' . $e->getMessage());
    responderErro('Erro interno do servidor', 'SERVER_ERROR', 500);
}
