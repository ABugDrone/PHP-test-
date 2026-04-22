<?php

use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Apex\Services\CacheService;

$app->get('/api/cache/stats', function (Request $request, Response $response) {
    $cacheService = new CacheService();
    $keys = $cacheService->getKeys('*');
    
    $stats = [
        'total_keys' => count($keys),
        'appointments' => count($cacheService->getKeys('appointment:*')),
    ];

    $response->getBody()->write(json_encode($stats));
    return $response->withHeader('Content-Type', 'application/json');
});

$app->delete('/api/cache/{key}', function (Request $request, Response $response, array $args) {
    $cacheService = new CacheService();
    $success = $cacheService->delete($args['key']);

    $response->getBody()->write(json_encode(['success' => $success]));
    return $response->withHeader('Content-Type', 'application/json');
});
