<?php
/**
 * Endpoint de Upload de Mídias
 * POST /api/upload
 * 
 * Recebe arquivos de mídia via multipart/form-data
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

// Verificar se há arquivo enviado
if (!isset($_FILES['arquivo']) || $_FILES['arquivo']['error'] === UPLOAD_ERR_NO_FILE) {
    responderErro('Nenhum arquivo enviado', 'NO_FILE', 400);
}

$arquivo = $_FILES['arquivo'];

// Verificar erros de upload
if ($arquivo['error'] !== UPLOAD_ERR_OK) {
    $mensagens = [
        UPLOAD_ERR_INI_SIZE => 'Arquivo excede o tamanho máximo permitido pelo servidor',
        UPLOAD_ERR_FORM_SIZE => 'Arquivo excede o tamanho máximo permitido',
        UPLOAD_ERR_PARTIAL => 'Upload incompleto',
        UPLOAD_ERR_NO_TMP_DIR => 'Diretório temporário não encontrado',
        UPLOAD_ERR_CANT_WRITE => 'Falha ao gravar arquivo',
        UPLOAD_ERR_EXTENSION => 'Upload bloqueado por extensão'
    ];
    $mensagem = $mensagens[$arquivo['error']] ?? 'Erro desconhecido no upload';
    responderErro($mensagem, 'UPLOAD_ERROR', 400);
}

// Verificar tamanho do arquivo
if ($arquivo['size'] > MAX_FILE_SIZE) {
    responderErro('Arquivo excede o tamanho máximo de 50MB', 'FILE_TOO_LARGE', 413);
}

// Verificar tipo MIME
$finfo = new finfo(FILEINFO_MIME_TYPE);
$mimeType = $finfo->file($arquivo['tmp_name']);

if (!in_array($mimeType, ALLOWED_TYPES)) {
    responderErro('Tipo de arquivo não suportado', 'INVALID_FILE_TYPE', 415);
}

// Determinar tipo de mídia
$tipo = strpos($mimeType, 'image/') === 0 ? 'image' : 'video';

// Gerar nome único para o arquivo
$extensao = pathinfo($arquivo['name'], PATHINFO_EXTENSION);
$nomeArquivo = uniqid('media_') . '_' . time() . '.' . $extensao;

// Criar diretório de upload se não existir
$anoMes = date('Y/m');
$diretorioUpload = UPLOAD_DIR . $usuario['id'] . '/' . $anoMes . '/';

if (!is_dir($diretorioUpload)) {
    if (!mkdir($diretorioUpload, 0755, true)) {
        responderErro('Falha ao criar diretório de upload', 'MKDIR_ERROR', 500);
    }
}

// Mover arquivo para destino final
$caminhoFinal = $diretorioUpload . $nomeArquivo;

if (!move_uploaded_file($arquivo['tmp_name'], $caminhoFinal)) {
    responderErro('Falha ao salvar arquivo', 'SAVE_ERROR', 500);
}

// Extrair metadados da imagem
$metadata = [];
if ($tipo === 'image' && function_exists('exif_read_data')) {
    $exif = @exif_read_data($caminhoFinal);
    if ($exif) {
        $metadata = [
            'camera' => $exif['Model'] ?? null,
            'iso' => isset($exif['ISOSpeedRatings']) ? (string)$exif['ISOSpeedRatings'] : null,
            'abertura' => isset($exif['FNumber']) ? 'f/' . $exif['FNumber'] : null,
            'obturador' => $exif['ExposureTime'] ?? null
        ];
    }
}

// Obter dimensões da imagem
$dimensoes = @getimagesize($caminhoFinal);
$largura = $dimensoes[0] ?? null;
$altura = $dimensoes[1] ?? null;

// Gerar URL do arquivo
$urlArquivo = BASE_URL . '/uploads/' . $usuario['id'] . '/' . $anoMes . '/' . $nomeArquivo;
$urlThumbnail = $urlArquivo; // TODO: Gerar thumbnails

try {
    $db = getConnection();
    
    // Inserir mídia no banco
    $stmt = $db->prepare('
        INSERT INTO midias (
            usuario_id, titulo, nome_arquivo, url, thumbnail_url, 
            tipo, mime_type, tamanho, largura, altura,
            camera, iso, abertura, obturador, criado_em
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
    ');
    
    $titulo = pathinfo($arquivo['name'], PATHINFO_FILENAME);
    
    $stmt->execute([
        $usuario['id'],
        $titulo,
        $arquivo['name'],
        $urlArquivo,
        $urlThumbnail,
        $tipo,
        $mimeType,
        $arquivo['size'],
        $largura,
        $altura,
        $metadata['camera'] ?? null,
        $metadata['iso'] ?? null,
        $metadata['abertura'] ?? null,
        $metadata['obturador'] ?? null
    ]);
    
    $midiaId = $db->lastInsertId();
    
    // Atualizar armazenamento usado pelo usuário
    $stmt = $db->prepare('
        UPDATE usuarios 
        SET armazenamento_usado = armazenamento_usado + ? 
        WHERE id = ?
    ');
    $stmt->execute([$arquivo['size'], $usuario['id']]);
    
    responderSucesso([
        'id' => (string)$midiaId,
        'nome' => $arquivo['name'],
        'tamanho' => formatarTamanho($arquivo['size']),
        'url' => $urlArquivo,
        'thumbnailUrl' => $urlThumbnail,
        'tipo' => $tipo,
        'status' => 'completed'
    ], 201);
    
} catch (PDOException $e) {
    // Remover arquivo em caso de erro
    @unlink($caminhoFinal);
    error_log('Erro no upload: ' . $e->getMessage());
    responderErro('Erro interno do servidor', 'SERVER_ERROR', 500);
}
