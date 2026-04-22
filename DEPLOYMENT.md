# Deployment Guide - Apex Real Estate

## 🌐 Deploy Frontend to Vercel (Recommended)

### Option 1: Vercel CLI
```bash
cd apex-real-estate
npm install -g vercel
vercel
```

### Option 2: Vercel Dashboard
1. Go to https://vercel.com
2. Click "New Project"
3. Import from GitHub
4. Select `apex-real-estate` folder
5. Configure:
   - Framework: Next.js
   - Root Directory: `apex-real-estate`
   - Build Command: `npm run build`
   - Output Directory: `.next`
6. Add Environment Variables:
   ```
   NEXT_PUBLIC_WHATSAPP_PHONE=+2347060539956
   ```
7. Deploy!

**Result:** Your site will be live at `https://your-project.vercel.app`

## 🚀 Deploy Backend to DigitalOcean

### Step 1: Create App
1. Go to https://cloud.digitalocean.com/apps
2. Click "Create App"
3. Connect GitHub repository
4. Select `apex-api` folder

### Step 2: Configure
- **Type:** Web Service
- **Environment:** PHP 8.2
- **Build Command:** `composer install`
- **Run Command:** Leave default
- **HTTP Port:** 8080

### Step 3: Add Redis
1. In app settings, go to "Components"
2. Click "Add Component"
3. Select "Database"
4. Choose "Redis"
5. Select plan (Dev Database is free)

### Step 4: Environment Variables
```
REDIS_URL=${redis.DATABASE_URL}
WHATSAPP_API_URL=https://api.whatsapp.com/send
WHATSAPP_PHONE=+2347060539956
WHATSAPP_TOKEN=your_token_here
CORS_ORIGIN=https://your-frontend.vercel.app
```

### Step 5: Deploy
Click "Create Resources" and wait for deployment.

**Result:** API will be live at `https://your-api.ondigitalocean.app`

## 🏠 Deploy to Shared Hosting (Alternative)

### Frontend (Static Export)
```bash
cd apex-real-estate
npm run build
```
Upload `.next` folder to hosting via FTP/cPanel

### Backend (PHP Hosting)
1. Upload `apex-api` folder
2. Run `composer install` via SSH
3. Create `.htaccess`:
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ index.php [QSA,L]
```
4. Configure Redis connection
5. Set environment variables in `.env`

## 🐳 Deploy with Docker

### Frontend Dockerfile
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY apex-real-estate/package*.json ./
RUN npm install
COPY apex-real-estate/ ./
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Backend Dockerfile
```dockerfile
FROM php:8.2-apache
RUN apt-get update && apt-get install -y redis-tools
RUN docker-php-ext-install pdo pdo_mysql
COPY apex-api/ /var/www/html/
RUN composer install
EXPOSE 80
```

### Docker Compose
```yaml
version: '3.8'
services:
  frontend:
    build: ./apex-real-estate
    ports:
      - "3000:3000"
  
  backend:
    build: ./apex-api
    ports:
      - "8000:80"
    environment:
      - REDIS_URL=redis://redis:6379
  
  redis:
    image: redis:alpine
    ports:
      - "6379:6379"
```

Run: `docker-compose up -d`

## 🔒 SSL/HTTPS Setup

### Vercel
- Automatic SSL included
- Custom domain: Add in project settings

### DigitalOcean
- Automatic SSL included
- Custom domain: Configure in app settings

### Cloudflare (Recommended)
1. Add your domain to Cloudflare
2. Update nameservers
3. Enable "Always Use HTTPS"
4. Set SSL mode to "Full"
5. Point DNS to your servers

## 📊 Post-Deployment Checklist

- [ ] Frontend loads correctly
- [ ] Appointment form works
- [ ] WhatsApp link opens properly
- [ ] Mobile responsive
- [ ] SSL certificate active
- [ ] Backend API responds
- [ ] Redis connection works
- [ ] CORS configured correctly
- [ ] Environment variables set
- [ ] Custom domain configured (optional)

## 🔍 Testing Production

### Frontend
```bash
curl https://your-site.vercel.app
```

### Backend
```bash
# Health check
curl https://your-api.ondigitalocean.app/health

# Test appointment
curl -X POST https://your-api.ondigitalocean.app/api/appointments \
  -H "Content-Type: application/json" \
  -d '{"fullName":"Test","phone":"+2347012345678","state":"Adamawa","lga":"Yola North","date":"2026-05-01","time":"10:00"}'
```

## 💰 Cost Estimates

### Vercel (Frontend)
- **Hobby Plan:** FREE
- **Pro Plan:** $20/month (for production)

### DigitalOcean (Backend + Redis)
- **Basic App:** $5/month
- **Dev Redis:** FREE
- **Production Redis:** $15/month

### Total: $0-40/month depending on plan

## 🎯 Recommended Setup

**For Testing:**
- Vercel Free (Frontend)
- DigitalOcean Basic + Dev Redis (Backend)
- **Cost:** ~$5/month

**For Production:**
- Vercel Pro (Frontend)
- DigitalOcean Professional + Production Redis (Backend)
- Cloudflare (CDN/SSL)
- **Cost:** ~$40/month

## 📞 Support

Need help deploying? Contact:
- WhatsApp: +234 706 053 9956
- Facebook: https://www.facebook.com/profile.php?id=61577054956406
