<?php

use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Apex\Services\CacheService;
use Apex\Services\ValidationService;
use Apex\Services\WhatsAppService;

$app->post('/api/appointments', function (Request $request, Response $response) {
    $data = $request->getParsedBody();
    
    $errors = ValidationService::validateAppointment($data);
    if (!empty($errors)) {
        $response->getBody()->write(json_encode(['errors' => $errors]));
        return $response->withStatus(400)->withHeader('Content-Type', 'application/json');
    }

    $sanitizedData = [
        'fullName' => ValidationService::sanitize($data['fullName']),
        'phone' => ValidationService::sanitize($data['phone']),
        'state' => ValidationService::sanitize($data['state']),
        'lga' => ValidationService::sanitize($data['lga']),
        'date' => $data['date'],
        'time' => $data['time'],
        'timestamp' => date('c'),
        'status' => 'pending',
    ];

    $uuid = uniqid('apt_', true);
    $cacheKey = "appointment:{$uuid}";

    $cacheService = new CacheService();
    $whatsappService = new WhatsAppService();

    if (!$cacheService->set($cacheKey, $sanitizedData)) {
        $response->getBody()->write(json_encode(['error' => 'Failed to save appointment']));
        return $response->withStatus(500)->withHeader('Content-Type', 'application/json');
    }

    $message = $whatsappService->formatAppointmentMessage($sanitizedData);
    $result = $whatsappService->sendMessage($message);

    $sanitizedData['status'] = $result['success'] ? 'sent' : 'failed';
    $cacheService->set($cacheKey, $sanitizedData);

    $response->getBody()->write(json_encode([
        'success' => true,
        'id' => $uuid,
        'whatsapp' => $result,
    ]));
    
    return $response->withHeader('Content-Type', 'application/json');
});

$app->get('/api/appointments', function (Request $request, Response $response) {
    $cacheService = new CacheService();
    $keys = $cacheService->getKeys('appointment:*');
    
    $appointments = [];
    foreach ($keys as $key) {
        $data = $cacheService->get($key);
        if ($data) {
            $appointments[] = array_merge(['id' => str_replace('appointment:', '', $key)], $data);
        }
    }

    $response->getBody()->write(json_encode(['appointments' => $appointments]));
    return $response->withHeader('Content-Type', 'application/json');
});

$app->get('/api/appointments/{id}', function (Request $request, Response $response, array $args) {
    $cacheService = new CacheService();
    $data = $cacheService->get("appointment:{$args['id']}");

    if (!$data) {
        $response->getBody()->write(json_encode(['error' => 'Appointment not found']));
        return $response->withStatus(404)->withHeader('Content-Type', 'application/json');
    }

    $response->getBody()->write(json_encode($data));
    return $response->withHeader('Content-Type', 'application/json');
});
