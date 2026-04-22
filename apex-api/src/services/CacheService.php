<?php

namespace Apex\Services;

use Predis\Client;

class CacheService
{
    private Client $redis;
    private const TTL = 86400; // 24 hours

    public function __construct()
    {
        $redisUrl = $_ENV['REDIS_URL'] ?? 'redis://localhost:6379';
        $this->redis = new Client($redisUrl);
    }

    public function set(string $key, array $data, int $ttl = self::TTL): bool
    {
        try {
            $this->redis->setex($key, $ttl, json_encode($data));
            return true;
        } catch (\Exception $e) {
            error_log("Cache set error: " . $e->getMessage());
            return false;
        }
    }

    public function get(string $key): ?array
    {
        try {
            $data = $this->redis->get($key);
            return $data ? json_decode($data, true) : null;
        } catch (\Exception $e) {
            error_log("Cache get error: " . $e->getMessage());
            return null;
        }
    }

    public function delete(string $key): bool
    {
        try {
            $this->redis->del([$key]);
            return true;
        } catch (\Exception $e) {
            error_log("Cache delete error: " . $e->getMessage());
            return false;
        }
    }

    public function getKeys(string $pattern): array
    {
        try {
            return $this->redis->keys($pattern);
        } catch (\Exception $e) {
            error_log("Cache keys error: " . $e->getMessage());
            return [];
        }
    }
}
