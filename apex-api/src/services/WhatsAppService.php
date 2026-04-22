<?php

namespace Apex\Services;

use GuzzleHttp\Client;

class WhatsAppService
{
    private Client $client;
    private string $apiUrl;
    private string $phone;
    private string $token;

    public function __construct()
    {
        $this->client = new Client();
        $this->apiUrl = $_ENV['WHATSAPP_API_URL'] ?? 'https://api.whatsapp.com/send';
        $this->phone = $_ENV['WHATSAPP_PHONE'] ?? '';
        $this->token = $_ENV['WHATSAPP_TOKEN'] ?? '';
    }

    public function sendMessage(string $message): array
    {
        try {
            $response = $this->client->post($this->apiUrl, [
                'headers' => [
                    'Authorization' => 'Bearer ' . $this->token,
                    'Content-Type' => 'application/json',
                ],
                'json' => [
                    'phone' => $this->phone,
                    'message' => $message,
                ],
            ]);

            $statusCode = $response->getStatusCode();
            $body = json_decode($response->getBody()->getContents(), true);

            return [
                'success' => $statusCode === 200,
                'data' => $body,
            ];
        } catch (\Exception $e) {
            error_log("WhatsApp send error: " . $e->getMessage());
            return [
                'success' => false,
                'error' => $e->getMessage(),
            ];
        }
    }

    public function formatAppointmentMessage(array $data): string
    {
        $date = new \DateTime($data['date']);
        $dayName = $date->format('l');
        $formattedDate = $date->format('F j, Y');

        return sprintf(
            "Hello! I am %s, from %s, %s. I would like to book an appointment on %s %s by %s. Kindly confirm by WhatsApp or SMS that you are available so that we could conduct real estate business. Thank you",
            $data['fullName'],
            $data['state'],
            $data['lga'],
            $dayName,
            $formattedDate,
            $data['time']
        );
    }
}
