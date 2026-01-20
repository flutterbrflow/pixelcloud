<?php
/**
 * Endpoint para criar um novo álbum
 * POST /api/albuns/criar.php
 * 
 * Cria um novo álbum para o usuário autenticado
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

// Obter dados do corpo da requisição
$dados = json_decode(file_get_contents('php://input'), true);

$titulo = trim($dados['titulo'] ?? '');
$descricao = trim($dados['descricao'] ?? '');

// Validação
if (empty($titulo)) {
    responderErro('Título do álbum é obrigatório', 'MISSING_TITLE', 400);
}

if (strlen($titulo) > 100) {
    responderErro('Título do álbum muito longo (máx. 100 caracteres)', 'TITLE_TOO_LONG', 400);
}

try {
    $db = getConnection();
    
    // Inserir álbum
    $stmt = $db->prepare('
        INSERT INTO albuns (usuario_id, titulo, descricao, tipo, criado_em) 
        VALUES (?, ?, ?, ?, NOW())
    ');
    $stmt->execute([$usuario['id'], $titulo, $descricao ?: null, 'user']);
    
    $albumId = $db->lastInsertId();
    
    // Buscar álbum criado
    $selectStmt = $db->prepare('SELECT * FROM albuns WHERE id = ?');
    $selectStmt->execute([$albumId]);
    $album = $selectStmt->fetch();
    
    responderSucesso([
        'id' => (string)$album['id'],
        'titulo' => $album['titulo'],
        'descricao' => $album['descricao'],
        'coverUrl' => null,
        'count' => 0,
        'tipo' => $album['tipo'],
        'tipoInteligente' => null,
        'criadoEm' => $album['criado_em']
    ], 201);
    
} catch (PDOException $e) {
    error_log('Erro ao criar álbum: ' . $e->getMessage());
    responderErro('Erro interno do servidor', 'SERVER_ERROR', 500);
}
