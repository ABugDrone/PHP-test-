# Apex Real Estate - Complete Setup Guide

## Project Structure

```
apex-real-estate/          # Next.js Frontend
├── app/
│   ├── components/
│   │   ├── AppointmentForm.tsx
│   │   ├── BusinessShowcase.tsx
│   │   └── SocialLinks.tsx
│   ├── data/
│   │   └── nigeria.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── package.json
└── tailwind.config.ts

apex-api/                  # PHP Backend
├── src/
│   ├── middleware/
│   │   └── CorsMiddleware.php
│   ├── routes/
│   │   ├── appointments.php
│   │   └── cache.php
│   └── services/
│       ├── CacheService.php
│       ├── ValidationService.php
│       └── WhatsAppService.php
├── public/
│   └── index.php
└── composer.json
```

## Frontend Setup (Next.js)

### 1. Install Dependencies
```bash
cd apex-real-estate
npm install
```

### 2. Environment Configuration
Create `.env.local`:
```
NEXT_PUBLIC_API_URL=https://your-api-domain.com
NEXT_PUBLIC_WHATSAPP_PHONE=+2347060539956
```

### 3. Run Development Server
```bash
npm run dev
```
Visit: http://localhost:3000

### 4. Build for Production
```bash
npm run build
npm start
```

## Backend Setup (PHP)

### 1. Install PHP Dependencies
```bash
cd apex-api
composer install
```

### 2. Install Redis
**Windows:**
- Download Redis from: https://github.com/microsoftarchive/redis/releases
- Or use Docker: `docker run -d -p 6379:6379 redis`

**Linux/Mac:**
```bash
# Ubuntu/Debian
sudo apt-get install redis-server

# Mac
brew install redis
```

### 3. Environment Configuration
Create `.env`:
```
REDIS_URL=redis://localhost:6379
WHATSAPP_API_URL=https://api.whatsapp.com/send
WHATSAPP_PHONE=+2347060539956
WHATSAPP_TOKEN=your_token_here
CORS_ORIGIN=http://localhost:3000
```

### 4. Start Redis
```bash
redis-server
```

### 5. Run PHP Server
```bash
php -S localhost:8000 -t public
```

## Features Implemented

### ✅ Frontend
- Liquid glass/glassmorphism UI design
- Responsive mobile-first layout
- Appointment booking form with validation
- Nigerian states and LGA dropdowns
- Direct WhatsApp integration
- Form validation (React Hook Form + Zod)
- Success/error feedback
- Animated background effects

### ✅ Backend
- RESTful API with Slim Framework
- Redis cache storage (no database)
- WhatsApp API integration
- Form validation and sanitization
- CORS middleware
- Health check endpoint
- Cache management endpoints

## API Endpoints

### Appointments
- `POST /api/appointments` - Create new appointment
- `GET /api/appointments` - List all appointments
- `GET /api/appointments/{id}` - Get specific appointment

### Cache
- `GET /api/cache/stats` - Cache statistics
- `DELETE /api/cache/{key}` - Delete cache entry

### Health
- `GET /health` - API health check

## WhatsApp Integration

The appointment form generates a formatted message and opens WhatsApp:

**Message Format:**
```
Hello! I am [Full Name], from [State], [LGA]. 
I would like to book an appointment on [Day] [Date] by [Time]. 
Kindly confirm by WhatsApp or SMS that you are available 
so that we could conduct real estate business. Thank you
```

**WhatsApp URL:**
```
https://wa.me/2347060539956?text=[encoded_message]
```

## Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy automatically

### Backend (DigitalOcean App Platform)
1. Create new app from GitHub
2. Select PHP 8.2 buildpack
3. Set environment variables
4. Configure Redis addon
5. Deploy

### Alternative: Shared Hosting
- Upload `apex-api` to server
- Configure `.htaccess` for Slim routing
- Ensure Redis is available
- Update CORS settings

## Testing

### Test Frontend
```bash
cd apex-real-estate
npm run dev
```
Open http://localhost:3000 and test the form

### Test Backend
```bash
# Health check
curl http://localhost:8000/health

# Create appointment
curl -X POST http://localhost:8000/api/appointments \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "phone": "+2347012345678",
    "state": "Adamawa",
    "lga": "Yola North",
    "date": "2026-05-01",
    "time": "10:00"
  }'

# List appointments
curl http://localhost:8000/api/appointments
```

## Troubleshooting

### Frontend Issues
- **Port 3000 in use:** Change port with `npm run dev -- -p 3001`
- **Build errors:** Delete `.next` folder and rebuild
- **Module not found:** Run `npm install` again

### Backend Issues
- **Redis connection failed:** Check if Redis is running
- **CORS errors:** Update `CORS_ORIGIN` in `.env`
- **Composer errors:** Ensure PHP 8.2+ is installed

## Business Information

- **Company:** Apex Real Estate
- **Location:** Bekaji, Yola Adamawa State, Nigeria
- **WhatsApp:** +234 706 053 9956
- **Facebook:** https://www.facebook.com/profile.php?id=61577054956406

## Tech Stack

**Frontend:**
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React Hook Form
- Zod validation
- Zustand (state management)

**Backend:**
- PHP 8.2
- Slim Framework 4
- Redis (Predis client)
- Guzzle HTTP
- DotEnv

## Next Steps

1. ✅ Install frontend dependencies
2. ✅ Install backend dependencies
3. ✅ Configure environment variables
4. ✅ Test locally
5. ⏳ Deploy to production
6. ⏳ Configure custom domain
7. ⏳ Set up SSL certificates
8. ⏳ Monitor and optimize

## Support

For issues or questions, contact the development team or refer to:
- Next.js docs: https://nextjs.org/docs
- Slim Framework: https://www.slimframework.com/
- Redis: https://redis.io/documentation
