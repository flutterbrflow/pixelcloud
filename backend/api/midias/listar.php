<?php
/**
 * Endpoint de Listagem de Mídias
 * GET /api/midias
 * 
 * Retorna lista paginada de mídias do usuário autenticado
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

// Parâmetros de query
$pagina = max(1, (int)($_GET['pagina'] ?? 1));
$limite = min(100, max(1, (int)($_GET['limite'] ?? 50)));
$tipo = $_GET['tipo'] ?? null;
$favorito = isset($_GET['favorito']) ? filter_var($_GET['favorito'], FILTER_VALIDATE_BOOLEAN) : null;
$busca = trim($_GET['busca'] ?? '');
$offset = ($pagina - 1) * $limite;

try {
    $db = getConnection();
    
    // Construir query base
    $where = ['usuario_id = ?', 'deletado = FALSE'];
    $params = [$usuario['id']];
    
    // Filtro por tipo
    if ($tipo && in_array($tipo, ['image', 'video'])) {
        $where[] = 'tipo = ?';
        $params[] = $tipo;
    }
    
    // Filtro por favorito
    if ($favorito !== null) {
        $where[] = 'favorito = ?';
        $params[] = $favorito;
    }
    
    // Filtro por busca
    if ($busca) {
        $where[] = '(titulo LIKE ? OR localizacao LIKE ?)';
        $params[] = "%$busca%";
        $params[] = "%$busca%";
    }
    
    $whereClause = implode(' AND ', $where);
    
    // Contar total de registros
    $countStmt = $db->prepare("SELECT COUNT(*) FROM midias WHERE $whereClause");
    $countStmt->execute($params);
    $total = (int)$countStmt->fetchColumn();
    
    // Buscar mídias
    $stmt = $db->prepare("
        SELECT 
            id, titulo, url, thumbnail_url, tipo, duracao, favorito,
            largura, altura, tamanho, camera, lente, iso, abertura, obturador,
            localizacao, criado_em, data_captura
        FROM midias 
        WHERE $whereClause 
        ORDER BY COALESCE(data_captura, criado_em) DESC 
        LIMIT ? OFFSET ?
    ");
    $params[] = $limite;
    $params[] = $offset;
    $stmt->execute($params);
    $midias = $stmt->fetchAll();
    
    // Agrupar por período
    $midiasFormatadas = array_map(function($midia) {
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
        
        return [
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
    }, $midias);
    
    responderSucesso([
        'midias' => $midiasFormatadas,
        'total' => $total,
        'pagina' => $pagina,
        'totalPaginas' => ceil($total / $limite)
    ]);
    
} catch (PDOException $e) {
    error_log('Erro ao listar mídias: ' . $e->getMessage());
    responderErro('Erro interno do servidor', 'SERVER_ERROR', 500);
}
