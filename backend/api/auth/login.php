<?php
/**
 * Endpoint de Login
 * POST /api/auth/login
 * 
 * Autentica usuário com email e senha, retorna token JWT
 */

require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../utils/resposta.php';
require_once __DIR__ . '/../../middleware/auth.php';

configurarCORS();

// Aceitar apenas método POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    responderErro('Método não permitido', 'METHOD_NOT_ALLOWED', 405);
}

// Obter dados da requisição
$dados = obterCorpoRequisicao();
validarCamposObrigatorios($dados, ['email', 'senha']);

$email = trim($dados['email']);
$senha = $dados['senha'];

// Validar formato do email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    responderErro('Email inválido', 'INVALID_EMAIL', 400);
}

try {
    $db = getConnection();
    
    // Buscar usuário pelo email
    $stmt = $db->prepare('
        SELECT id, nome, email, senha_hash, avatar_url, tipo_conta 
        FROM usuarios 
        WHERE email = ?
    ');
    $stmt->execute([$email]);
    $usuario = $stmt->fetch();
    
    // Verificar se usuário existe e senha está correta
    if (!$usuario || !password_verify($senha, $usuario['senha_hash'])) {
        responderErro('Email ou senha incorretos', 'AUTH_INVALID_CREDENTIALS', 401);
    }
    
    // Gerar token JWT
    $token = gerarToken($usuario);
    
    // Remover senha do retorno
    unset($usuario['senha_hash']);
    
    // Retornar dados do usuário e token
    responderSucesso([
        'usuario' => [
            'id' => (int)$usuario['id'],
            'nome' => $usuario['nome'],
            'email' => $usuario['email'],
            'avatarUrl' => $usuario['avatar_url'],
            'tipoConta' => $usuario['tipo_conta']
        ],
        'token' => $token
    ]);
    
} catch (PDOException $e) {
    error_log('Erro no login: ' . $e->getMessage());
    responderErro('Erro interno do servidor', 'SERVER_ERROR', 500);
}
