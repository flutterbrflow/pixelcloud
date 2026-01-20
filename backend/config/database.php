<?php
/**
 * Configuração de conexão com o banco de dados MariaDB/MySQL
 * 
 * Este arquivo contém as credenciais e configurações para conexão
 * com o banco de dados do PixelCloud hospedado no NAS QNAP TS 433
 */

// Configurações do banco de dados
define('DB_HOST', '127.0.0.1');        // Endereço do servidor MariaDB
define('DB_PORT', '3307');             // Porta padrão do MariaDB
define('DB_NAME', 'pixelcloud');       // Nome do banco de dados
define('DB_USER', 'root');  // Usuário do banco (alterar conforme necessário)
define('DB_PASS', 'Jgiar770693130@');                 // Senha do banco (definir antes de usar!)

// Configurações de segurança
define('JWT_SECRET', 'sua_chave_secreta_aqui_altere_em_producao');  // Chave para tokens JWT
define('JWT_EXPIRATION', 86400);       // Tempo de expiração do token (24 horas)

// Configurações de upload
define('UPLOAD_DIR', __DIR__ . '/../uploads/');  // Diretório de uploads (dentro do backend)
define('MAX_FILE_SIZE', 52428800);     // Tamanho máximo: 50MB
define('ALLOWED_TYPES', [              // Tipos de arquivo permitidos
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
    'image/heic',
    'image/heif',
    'video/mp4',
    'video/quicktime',
    'video/x-msvideo'
]);

// Configurações do servidor
define('BASE_URL', 'http://nas2/pixelcloud/backend');  // URL base do backend
define('CORS_ORIGIN', '*');            // Origens permitidas para CORS (ajustar em produção)

/**
 * Estabelece conexão PDO com o banco de dados
 * 
 * @return PDO Instância da conexão PDO
 * @throws PDOException Em caso de erro de conexão
 */
function getConnection(): PDO {
    try {
        $dsn = sprintf(
            'mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4',
            DB_HOST,
            DB_PORT,
            DB_NAME
        );
        
        $options = [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,           // Lançar exceções em erros
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,      // Retornar arrays associativos
            PDO::ATTR_EMULATE_PREPARES => false,                   // Desabilitar prepared statements emulados
            PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4"    // Garantir charset UTF-8
        ];
        
        return new PDO($dsn, DB_USER, DB_PASS, $options);
    } catch (PDOException $e) {
        // Log do erro (não expor detalhes em produção)
        error_log('Erro de conexão com banco de dados: ' . $e->getMessage());
        throw new PDOException('Não foi possível conectar ao banco de dados');
    }
}
