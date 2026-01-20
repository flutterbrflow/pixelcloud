<?php
/**
 * Middleware de autenticação JWT
 * 
 * Verifica e valida tokens JWT nas requisições protegidas
 */

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../utils/resposta.php';

/**
 * Verifica se o usuário está autenticado via token JWT
 * 
 * @return array Dados do usuário autenticado
 */
function verificarAutenticacao(): array {
    $authHeader = '';
    
    // Tentar múltiplas fontes para obter o header Authorization
    // 1. Variável de ambiente definida pelo .htaccess (SetEnvIf/RewriteRule)
    if (!empty($_SERVER['HTTP_AUTHORIZATION'])) {
        $authHeader = $_SERVER['HTTP_AUTHORIZATION'];
    }
    // 2. Variável alternativa do Apache
    elseif (!empty($_SERVER['REDIRECT_HTTP_AUTHORIZATION'])) {
        $authHeader = $_SERVER['REDIRECT_HTTP_AUTHORIZATION'];
    }
    // 3. Header alternativo X-Auth-Token (QNAP pode bloquear Authorization)
    elseif (!empty($_SERVER['HTTP_X_AUTH_TOKEN'])) {
        $authHeader = 'Bearer ' . $_SERVER['HTTP_X_AUTH_TOKEN'];
    }
    // 4. getallheaders() - funciona em alguns ambientes
    elseif (function_exists('getallheaders')) {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? '';
        // Fallback para X-Auth-Token
        if (empty($authHeader) && !empty($headers['X-Auth-Token'])) {
            $authHeader = 'Bearer ' . $headers['X-Auth-Token'];
        }
    }
    // 5. Fallback para apache_request_headers()
    elseif (function_exists('apache_request_headers')) {
        $headers = apache_request_headers();
        $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? '';
    }
    
    // Verificar se o header Authorization existe
    if (empty($authHeader)) {
        responderErro('Token de autenticação não fornecido', 'AUTH_TOKEN_MISSING', 401);
    }
    
    // Extrair token do header "Bearer <token>"
    if (!preg_match('/Bearer\s+(.*)$/i', $authHeader, $matches)) {
        responderErro('Formato de token inválido', 'AUTH_TOKEN_INVALID_FORMAT', 401);
    }
    
    $token = $matches[1];
    
    try {
        // Decodificar e validar o token JWT
        $payload = decodificarToken($token);
        
        // Verificar se o token expirou
        if ($payload['exp'] < time()) {
            responderErro('Token expirado', 'AUTH_TOKEN_EXPIRED', 401);
        }
        
        // Buscar dados atualizados do usuário no banco
        $db = getConnection();
        $stmt = $db->prepare('SELECT id, nome, email, avatar_url, tipo_conta FROM usuarios WHERE id = ?');
        $stmt->execute([$payload['usuario_id']]);
        $usuario = $stmt->fetch();
        
        if (!$usuario) {
            responderErro('Usuário não encontrado', 'AUTH_USER_NOT_FOUND', 401);
        }
        
        return $usuario;
        
    } catch (Exception $e) {
        responderErro('Token inválido', 'AUTH_TOKEN_INVALID', 401);
    }
}

/**
 * Gera um token JWT para o usuário
 * 
 * @param array $usuario Dados do usuário
 * @return string Token JWT gerado
 */
function gerarToken(array $usuario): string {
    $header = base64_encode(json_encode(['typ' => 'JWT', 'alg' => 'HS256']));
    
    $payload = base64_encode(json_encode([
        'usuario_id' => $usuario['id'],
        'email' => $usuario['email'],
        'iat' => time(),
        'exp' => time() + JWT_EXPIRATION
    ]));
    
    $signature = base64_encode(hash_hmac('sha256', "$header.$payload", JWT_SECRET, true));
    
    return "$header.$payload.$signature";
}

/**
 * Decodifica e valida um token JWT
 * 
 * @param string $token Token JWT
 * @return array Payload do token
 * @throws Exception Se o token for inválido
 */
function decodificarToken(string $token): array {
    $partes = explode('.', $token);
    
    if (count($partes) !== 3) {
        throw new Exception('Token mal formado');
    }
    
    [$header, $payload, $signature] = $partes;
    
    // Verificar assinatura
    $signatureCheck = base64_encode(hash_hmac('sha256', "$header.$payload", JWT_SECRET, true));
    
    if (!hash_equals($signatureCheck, $signature)) {
        throw new Exception('Assinatura inválida');
    }
    
    $payloadData = json_decode(base64_decode($payload), true);
    
    if (json_last_error() !== JSON_ERROR_NONE) {
        throw new Exception('Payload inválido');
    }
    
    return $payloadData;
}
