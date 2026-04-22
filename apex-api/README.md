# Apex Real Estate API

PHP backend with Slim Framework and Redis cache for appointment management.

## Requirements

- PHP 8.2+
- Redis server
- Composer

## Setup

1. Install dependencies:
```bash
composer install
```

2. Copy environment file:
```bash
cp .env.example .env
```

3. Configure `.env` with your settings:
   - Redis connection URL
   - WhatsApp API credentials
   - CORS origin

4. Start Redis (if not running):
```bash
redis-server
```

5. Run development server:
```bash
php -S localhost:8000 -t public
```

## API Endpoints

### Appointments
- `POST /api/appointments` - Create appointment
- `GET /api/appointments` - List all appointments
- `GET /api/appointments/{id}` - Get specific appointment

### Cache Management
- `GET /api/cache/stats` - Get cache statistics
- `DELETE /api/cache/{key}` - Delete cache key

### Health Check
- `GET /health` - API health status

## Deployment

Deploy to DigitalOcean App Platform, Heroku, or any PHP hosting with Redis support.

## Cache Structure

Appointments stored as: `appointment:{uuid}`
TTL: 24 hours

## WhatsApp Integration

Uses WhatsApp Business API to send appointment confirmations directly to business phone.
