<?php
/**
 * Funções utilitárias para respostas da API
 * 
 * Padroniza as respostas JSON da API para consistência
 */

/**
 * Envia resposta JSON de sucesso
 * 
 * @param mixed $dados Dados a serem retornados
 * @param int $codigo Código HTTP (padrão: 200)
 */
function responderSucesso($dados, int $codigo = 200): void {
    http_response_code($codigo);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode([
        'sucesso' => true,
        'dados' => $dados
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * Envia resposta JSON de erro
 * 
 * @param string $mensagem Mensagem de erro
 * @param string $codigoErro Código do erro (ex: AUTH_INVALID_TOKEN)
 * @param int $codigoHttp Código HTTP (padrão: 400)
 */
function responderErro(string $mensagem, string $codigoErro, int $codigoHttp = 400): void {
    http_response_code($codigoHttp);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode([
        'sucesso' => false,
        'erro' => [
            'codigo' => $codigoErro,
            'mensagem' => $mensagem
        ]
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * Configura headers CORS para permitir requisições do frontend
 */
function configurarCORS(): void {
    header('Access-Control-Allow-Origin: ' . (defined('CORS_ORIGIN') ? CORS_ORIGIN : '*'));
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
    header('Access-Control-Max-Age: 86400');

    // Responder imediatamente a requisições OPTIONS (preflight)
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}

/**
 * Obtém o corpo da requisição como JSON decodificado
 * 
 * @return array Dados da requisição
 */
function obterCorpoRequisicao(): array {
    $corpo = file_get_contents('php://input');
    $dados = json_decode($corpo, true);
    
    if (json_last_error() !== JSON_ERROR_NONE) {
        responderErro('Corpo da requisição inválido', 'INVALID_JSON', 400);
    }
    
    return $dados ?? [];
}

/**
 * Valida campos obrigatórios na requisição
 * 
 * @param array $dados Dados da requisição
 * @param array $camposObrigatorios Lista de campos obrigatórios
 */
function validarCamposObrigatorios(array $dados, array $camposObrigatorios): void {
    foreach ($camposObrigatorios as $campo) {
        if (!isset($dados[$campo]) || trim($dados[$campo]) === '') {
            responderErro("Campo '$campo' é obrigatório", 'MISSING_FIELD', 400);
        }
    }
}

/**
 * Formata tamanho de arquivo em bytes para exibição legível
 * 
 * @param int $bytes Tamanho em bytes
 * @return string Tamanho formatado (ex: "4.2 MB")
 */
function formatarTamanho(int $bytes): string {
    $unidades = ['B', 'KB', 'MB', 'GB', 'TB'];
    $indice = 0;
    
    while ($bytes >= 1024 && $indice < count($unidades) - 1) {
        $bytes /= 1024;
        $indice++;
    }
    
    return round($bytes, 1) . ' ' . $unidades[$indice];
}
