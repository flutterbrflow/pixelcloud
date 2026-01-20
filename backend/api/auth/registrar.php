<?php
/**
 * Endpoint de Registro
 * POST /api/auth/registrar
 * 
 * Cria nova conta de usuário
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
validarCamposObrigatorios($dados, ['nome', 'email', 'senha']);

$nome = trim($dados['nome']);
$email = trim($dados['email']);
$senha = $dados['senha'];

// Validações
if (strlen($nome) < 2) {
    responderErro('Nome deve ter pelo menos 2 caracteres', 'INVALID_NAME', 400);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    responderErro('Email inválido', 'INVALID_EMAIL', 400);
}

if (strlen($senha) < 6) {
    responderErro('Senha deve ter pelo menos 6 caracteres', 'INVALID_PASSWORD', 400);
}

try {
    $db = getConnection();
    
    // Verificar se email já está cadastrado
    $stmt = $db->prepare('SELECT id FROM usuarios WHERE email = ?');
    $stmt->execute([$email]);
    
    if ($stmt->fetch()) {
        responderErro('Este email já está cadastrado', 'EMAIL_ALREADY_EXISTS', 409);
    }
    
    // Criar hash da senha
    $senhaHash = password_hash($senha, PASSWORD_DEFAULT);
    
    // Inserir novo usuário
    $stmt = $db->prepare('
        INSERT INTO usuarios (nome, email, senha_hash, tipo_conta, criado_em) 
        VALUES (?, ?, ?, "free", NOW())
    ');
    $stmt->execute([$nome, $email, $senhaHash]);
    
    $usuarioId = $db->lastInsertId();
    
    // Buscar usuário criado
    $stmt = $db->prepare('
        SELECT id, nome, email, avatar_url, tipo_conta 
        FROM usuarios 
        WHERE id = ?
    ');
    $stmt->execute([$usuarioId]);
    $usuario = $stmt->fetch();
    
    // Gerar token JWT
    $token = gerarToken($usuario);
    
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
    ], 201);
    
} catch (PDOException $e) {
    error_log('Erro no registro: ' . $e->getMessage());
    responderErro('Erro interno do servidor', 'SERVER_ERROR', 500);
}
