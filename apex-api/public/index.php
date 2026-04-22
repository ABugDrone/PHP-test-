<?php

use Slim\Factory\AppFactory;
use Dotenv\Dotenv;
use Apex\Middleware\CorsMiddleware;

require __DIR__ . '/../vendor/autoload.php';

$dotenv = Dotenv::createImmutable(__DIR__ . '/..');
$dotenv->load();

$app = AppFactory::create();
$app->addBodyParsingMiddleware();
$app->add(new CorsMiddleware());

require __DIR__ . '/../src/routes/appointments.php';
require __DIR__ . '/../src/routes/cache.php';

$app->get('/health', function ($request, $response) {
    $response->getBody()->write(json_encode(['status' => 'ok', 'timestamp' => time()]));
    return $response->withHeader('Content-Type', 'application/json');
});

$app->run();
