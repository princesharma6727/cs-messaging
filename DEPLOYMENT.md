# Deployment Guide

This guide covers various deployment options for the Branch CS Messaging application.

## 🏠 Local Development

Already covered in README.md:
```bash
npm run dev
```

## 🐳 Docker Deployment

### Option 1: Docker Compose (Recommended)

```bash
# Build and start
docker-compose up --build

# Run in background
docker-compose up -d

# Stop
docker-compose down
```

Access at: http://localhost:5000

### Option 2: Docker Only

```bash
# Build image
docker build -t branch-cs-messaging .

# Run container
docker run -p 5000:5000 -p 3000:3000 branch-cs-messaging
```

## ☁️ Cloud Deployment

### Heroku

1. **Create Heroku app**
```bash
heroku create branch-cs-messaging
```

2. **Add buildpacks**
```bash
heroku buildpacks:add heroku/nodejs
```

3. **Set environment variables**
```bash
heroku config:set NODE_ENV=production
```

4. **Deploy**
```bash
git push heroku master
```

5. **Open app**
```bash
heroku open
```

### AWS EC2

1. **Launch EC2 instance** (Ubuntu 20.04 or later)

2. **SSH into instance**
```bash
ssh -i your-key.pem ubuntu@your-instance-ip
```

3. **Install Node.js**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

4. **Clone/upload project**
```bash
git clone your-repo-url
cd branch-cs-messaging
```

5. **Install dependencies**
```bash
npm run install-all
```

6. **Install PM2** (process manager)
```bash
sudo npm install -g pm2
```

7. **Start application**
```bash
pm2 start server/index.js --name branch-cs
cd client && pm2 start "npm run dev" --name branch-cs-client
pm2 startup
pm2 save
```

8. **Configure Nginx** (optional, for reverse proxy)
```bash
sudo apt-get install nginx

# Create Nginx config
sudo nano /etc/nginx/sites-available/branch-cs

# Add configuration:
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /socket.io {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
    }
}

# Enable site
sudo ln -s /etc/nginx/sites-available/branch-cs /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### DigitalOcean App Platform

1. **Create new app** in DigitalOcean dashboard

2. **Connect repository**

3. **Configure build settings:**
   - Build Command: `npm run install-all && cd client && npm run build`
   - Run Command: `node server/index.js`

4. **Set environment variables:**
   - `NODE_ENV=production`
   - `PORT=5000`

5. **Deploy**

### Vercel (Frontend) + Railway/Render (Backend)

#### Frontend on Vercel:

1. **Deploy client folder**
```bash
cd client
vercel
```

2. **Set environment variables:**
   - `VITE_API_URL=your-backend-url`

#### Backend on Railway:

1. **Create new project** on Railway.app

2. **Connect repository**

3. **Configure:**
   - Root directory: `/`
   - Start command: `node server/index.js`

4. **Set environment variables:**
   - `NODE_ENV=production`
   - `PORT=5000`

## 🔒 Production Checklist

Before deploying to production, ensure:

- [ ] Change default ports if needed
- [ ] Set up proper authentication
- [ ] Enable HTTPS/WSS
- [ ] Configure CORS properly
- [ ] Set up database backups
- [ ] Enable error logging (e.g., Sentry)
- [ ] Set up monitoring (e.g., New Relic)
- [ ] Configure rate limiting
- [ ] Set up SSL certificates
- [ ] Enable firewall rules
- [ ] Configure environment variables
- [ ] Set up CI/CD pipeline
- [ ] Test real-time features in production
- [ ] Set up domain name
- [ ] Configure email notifications

## 🗄️ Database Migration

For production, consider migrating from SQLite to PostgreSQL:

1. **Install PostgreSQL adapter:**
```bash
npm install pg
```

2. **Update database.js:**
```javascript
import pg from 'pg';
const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});
```

3. **Update queries** to use parameterized queries for PostgreSQL

## 📊 Monitoring

### Recommended Tools:
- **PM2**: Process management and monitoring
- **New Relic**: Application performance monitoring
- **Sentry**: Error tracking
- **LogRocket**: Session replay
- **Grafana**: Metrics visualization

### Basic PM2 Monitoring:
```bash
pm2 monitor
pm2 logs
pm2 status
```

## 🔄 CI/CD Pipeline

### GitHub Actions Example:

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: npm run install-all
    
    - name: Build frontend
      run: cd client && npm run build
    
    - name: Deploy to server
      run: |
        # Your deployment script here
        ssh user@server 'cd /app && git pull && npm install && pm2 restart all'
```

## 🆘 Troubleshooting Production Issues

### WebSocket Not Connecting
- Check firewall rules allow WebSocket connections
- Ensure proxy (Nginx/Apache) configured for WebSocket
- Verify CORS settings include production domain

### Database Issues
- Check file permissions for SQLite
- Ensure database file path is writable
- Consider moving to PostgreSQL for production

### Performance Issues
- Enable gzip compression
- Set up CDN for static assets
- Add Redis for caching
- Scale horizontally with load balancer

## 📞 Support

For deployment issues:
1. Check server logs: `pm2 logs` or `docker logs`
2. Verify environment variables
3. Test locally first with production settings
4. Review firewall and security group settings

---

**Note**: This is a demo application. Production deployment requires additional security hardening, authentication, and infrastructure setup.


