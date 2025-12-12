# 🚀 Deployment Guide

Complete guide to deploy University ERP system to production.

## 📋 Pre-Deployment Checklist

### Code Quality
- [ ] All code is commented
- [ ] No console.log() statements for sensitive data
- [ ] Error handling is comprehensive
- [ ] Input validation is in place
- [ ] Dependencies are up-to-date

### Configuration
- [ ] JWT_SECRET is strong and random
- [ ] NODE_ENV=production
- [ ] CORS is configured for allowed domains
- [ ] Database connection string is correct
- [ ] API URL is correctly set

### Testing
- [ ] Unit tests pass (if any)
- [ ] API endpoints tested with Postman
- [ ] Frontend pages load correctly
- [ ] Login/logout works
- [ ] Sample data loads properly

### Security
- [ ] No hardcoded passwords/secrets
- [ ] HTTPS enabled
- [ ] Rate limiting configured
- [ ] CORS properly restricted
- [ ] SQL injection prevention (N/A - using Mongoose)

---

## 🌐 Hosting Options

### Option 1: Heroku (Easiest)

#### Backend Deployment

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku App**
   ```bash
   heroku create your-app-name
   ```

4. **Set Environment Variables**
   ```bash
   heroku config:set JWT_SECRET=your_random_secret
   heroku config:set NODE_ENV=production
   heroku config:set MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
   ```

5. **Create Procfile** in server folder
   ```
   web: node server.js
   ```

6. **Deploy**
   ```bash
   cd server
   git push heroku main
   ```

#### Frontend Deployment (Vercel)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Set Environment Variables**
   ```
   VITE_API_URL=https://your-heroku-app.herokuapp.com/api/v1
   ```

---

### Option 2: AWS

#### Backend on EC2

1. **Launch EC2 Instance**
   - AMI: Ubuntu Server
   - Instance type: t2.micro (free tier)
   - Security group: Allow ports 22, 5000

2. **Connect and Setup**
   ```bash
   ssh -i key.pem ubuntu@your-instance-ip
   
   # Update system
   sudo apt-get update
   sudo apt-get upgrade
   
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   
   # Install MongoDB
   sudo apt-get install -y mongodb
   
   # Clone repository
   git clone your-repo
   cd server
   npm install
   npm start
   ```

3. **Use PM2 for Process Management**
   ```bash
   npm install -g pm2
   pm2 start server.js
   pm2 save
   ```

#### Frontend on S3 + CloudFront

1. **Build Frontend**
   ```bash
   npm run build
   ```

2. **Upload to S3**
   ```bash
   aws s3 sync dist/ s3://your-bucket-name/
   ```

3. **Configure CloudFront**
   - Create distribution pointing to S3
   - Enable SSL/TLS

---

### Option 3: DigitalOcean

1. **Create Droplet**
   - Size: Basic ($5/month)
   - OS: Ubuntu 20.04

2. **SSH and Setup**
   ```bash
   ssh root@your-droplet-ip
   
   # Install dependencies
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs mongodb nginx
   
   # Start MongoDB
   sudo systemctl start mongodb
   sudo systemctl enable mongodb
   ```

3. **Deploy Application**
   ```bash
   git clone your-repo
   cd server
   npm install
   npm start
   ```

4. **Configure Nginx as Reverse Proxy**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       location / {
           proxy_pass http://localhost:5000;
       }
   }
   ```

---

## 📊 Environment Configuration for Production

### Backend (.env)

```properties
# Database - Use MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster-0.abc123.mongodb.net/university_erp?retryWrites=true&w=majority

# Security
JWT_SECRET=generate-a-strong-random-secret-here-min-32-chars
JWT_EXPIRE=7d

# Server
PORT=5000
HOST=0.0.0.0
NODE_ENV=production
API_PREFIX=/api/v1

# CORS
CORS_ORIGIN=https://your-frontend-domain.com
```

### Frontend (.env.production)

```properties
VITE_API_URL=https://your-api-domain.com/api/v1
```

---

## 🗄️ Database Migration to MongoDB Atlas

### Step 1: Create MongoDB Atlas Account
- Go to https://www.mongodb.com/cloud/atlas
- Sign up (free tier available)
- Create cluster

### Step 2: Get Connection String
- Click "Connect"
- Choose "Connect your application"
- Copy connection string
- Looks like: `mongodb+srv://user:pass@cluster.mongodb.net/dbname`

### Step 3: Whitelist IP Addresses
- Add your server IP to Network Access
- Or add 0.0.0.0/0 (not recommended for production)

### Step 4: Update .env
```
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/university_erp?retryWrites=true&w=majority
```

### Step 5: Migrate Data (Optional)

```bash
# Export from local
mongodump --out ./dump

# Import to Atlas
mongorestore --uri="mongodb+srv://user:pass@cluster.mongodb.net" ./dump
```

---

## 🔒 SSL/TLS Certificate

### Let's Encrypt (Free)

#### Using Certbot with Nginx

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d your-domain.com
```

#### Configure Nginx

```nginx
server {
    listen 443 ssl;
    server_name your-domain.com;
    
    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;
    
    location / {
        proxy_pass http://localhost:5000;
    }
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}
```

---

## 📈 Performance Optimization

### Backend Optimization

1. **Enable Gzip Compression**
   ```javascript
   const compression = require('compression');
   app.use(compression());
   ```

2. **Database Indexing** (Already implemented)
   - Indexes on frequently queried fields
   - See models for existing indexes

3. **Caching**
   ```javascript
   app.use((req, res, next) => {
     res.set('Cache-Control', 'public, max-age=3600');
     next();
   });
   ```

### Frontend Optimization

1. **Build Optimization**
   ```bash
   npm run build
   ```

2. **Code Splitting** (Automatic with Vite)

3. **Image Optimization**
   - Use WebP format
   - Compress images
   - Lazy load images

4. **CSS/JS Minification** (Automatic)

---

## 🔍 Monitoring & Logging

### Application Monitoring

Use services like:
- **New Relic**: https://newrelic.com/
- **DataDog**: https://www.datadoghq.com/
- **Sentry**: https://sentry.io/

### Error Tracking

```javascript
// Add to server.js
const Sentry = require('@sentry/node');

Sentry.init({ dsn: process.env.SENTRY_DSN });

app.use(Sentry.Handlers.errorHandler());
```

### Log Aggregation

Use services like:
- **CloudWatch** (AWS)
- **Stackdriver** (Google Cloud)
- **ELK Stack** (Self-hosted)

---

## 🚨 Backup Strategy

### Daily Backups

```bash
# Create backup script
#!/bin/bash
BACKUP_DIR="/backups/$(date +%Y%m%d_%H%M%S)"
mkdir -p $BACKUP_DIR
mongodump --uri="mongodb+srv://..." --out $BACKUP_DIR

# Add to crontab
0 2 * * * /scripts/backup.sh
```

### Retention Policy

- Keep daily backups for 7 days
- Keep weekly backups for 4 weeks
- Keep monthly backups for 1 year

---

## 📋 Deployment Checklist

### Week Before Deployment
- [ ] Code review completed
- [ ] Security audit done
- [ ] Database migration tested
- [ ] Load testing performed
- [ ] Disaster recovery plan created

### Day of Deployment
- [ ] Backup current production data
- [ ] Deploy to staging first
- [ ] Run smoke tests
- [ ] Monitor application
- [ ] Be ready to rollback

### Post-Deployment
- [ ] Verify all endpoints working
- [ ] Check database connectivity
- [ ] Monitor error logs
- [ ] Verify backups are running
- [ ] Document any issues

---

## 🔄 Rollback Plan

If deployment fails:

```bash
# Heroku rollback
heroku releases
heroku rollback v123

# Manual rollback
git revert <commit-hash>
git push production main

# Database rollback
mongorestore from-backup
```

---

## 📞 Support & Monitoring

### Health Check URLs

**Production**: `https://your-domain.com/health`

Response should be:
```json
{
  "status": "OK",
  "timestamp": "2024-12-12T..."
}
```

### Critical Alerts

Set up alerts for:
- [ ] Application down
- [ ] Database connection failed
- [ ] High error rate
- [ ] High memory usage
- [ ] High CPU usage

---

## 💰 Cost Estimation

### Monthly Costs

| Service | Cost |
|---------|------|
| MongoDB Atlas (free tier) | $0 |
| Heroku (1 dyno) | $7 |
| Domain (.com) | $12 |
| SSL Certificate | $0 (Let's Encrypt) |
| **Total** | **~$19/month** |

Or upgrade to premium tiers as needed.

---

## 🎓 Post-Deployment

### Monitoring
- Check logs daily
- Monitor performance
- Review error rates

### Maintenance
- Update dependencies monthly
- Patch security vulnerabilities
- Optimize database indexes

### Scaling
- Monitor user growth
- Upgrade resources as needed
- Consider load balancing

---

## ✅ Deployment Success Indicators

- ✅ All endpoints respond correctly
- ✅ Database connections stable
- ✅ Authentication working
- ✅ Error logs minimal
- ✅ Response times acceptable
- ✅ Backups running
- ✅ Monitoring alerts configured

---

## 📚 Deployment Resources

- Heroku Docs: https://devcenter.heroku.com/
- AWS EC2: https://aws.amazon.com/ec2/
- DigitalOcean: https://www.digitalocean.com/
- MongoDB Atlas: https://www.mongodb.com/cloud/atlas
- Let's Encrypt: https://letsencrypt.org/

---

**Created**: December 2024
**Version**: 1.0.0
**Status**: Ready for Deployment ✅
