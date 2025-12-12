# ⚙️ Configuration Reference Guide

## Backend Configuration

### Environment Variables (server/.env)

```properties
# Database
MONGODB_URI=mongodb://localhost:27017/university_erp

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_EXPIRE=7d

# Server
PORT=5000
HOST=localhost
NODE_ENV=development
API_PREFIX=/api/v1
```

### Changing Configuration

#### Database Connection
- **Local MongoDB**:
  ```
  MONGODB_URI=mongodb://localhost:27017/university_erp
  ```

- **MongoDB Atlas (Cloud)**:
  ```
  MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/university_erp
  ```

#### JWT Secret
Generate a strong random secret:
```bash
# On Linux/Mac
openssl rand -base64 32

# Online generator
https://www.random.org/bytes/
```

#### Port Changes
If port 5000 is already in use:
```properties
PORT=5001
```

---

## Frontend Configuration

### Environment Variables (.env)

```properties
VITE_API_URL=http://localhost:5000/api/v1
```

### Changing API URL

#### Development
```
VITE_API_URL=http://localhost:5000/api/v1
```

#### Production
```
VITE_API_URL=https://api.yourdomain.com/api/v1
```

---

## Database Setup

### MongoDB Local Installation

#### Windows
```bash
# Download from https://www.mongodb.com/try/download/community
# Run installer
# MongoDB Compass will be installed

# Start MongoDB service
net start MongoDB

# Or run manually
mongod
```

#### Mac
```bash
# Install with Homebrew
brew install mongodb-community

# Start service
brew services start mongodb-community

# Or run manually
mongod
```

#### Linux
```bash
# Ubuntu/Debian
sudo apt-get install -y mongodb

# Start service
sudo service mongodb start

# Or run manually
mongod
```

### MongoDB Connection Test
```bash
# Connect to MongoDB shell
mongosh

# Show databases
show dbs

# Use university_erp database
use university_erp

# Show collections
show collections
```

---

## API Configuration

### CORS Settings

Location: `server/server.js`

```javascript
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
  optionsSuccessStatus: 200
}));
```

#### Allow Multiple Domains
```javascript
app.use(cors({
  origin: ['http://localhost:5173', 'https://yourdomain.com'],
  credentials: true
}));
```

### API Prefix

The API prefix can be customized in `.env`:
```
API_PREFIX=/api/v1
```

Or in `server/server.js`:
```javascript
const API_PREFIX = process.env.API_PREFIX || '/api/v1';
```

---

## Authentication Configuration

### JWT Expiration

Set in `server/.env`:
```properties
JWT_EXPIRE=7d    # 7 days
JWT_EXPIRE=24h   # 24 hours
JWT_EXPIRE=30d   # 30 days
```

### Password Hashing

Location: `server/models/User.js`

Current salt rounds: 10 (adjust if needed)
```javascript
const salt = await bcrypt.genSalt(10);
```

---

## Frontend Configuration

### API Client Setup

Location: `src/services/api.js`

Base URL is set from environment:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL;
```

### Auth Token Storage

Current implementation uses localStorage:
```javascript
localStorage.getItem('token')
localStorage.setItem('token', newToken)
localStorage.removeItem('token')
```

To use sessionStorage instead:
```javascript
sessionStorage.getItem('token')
sessionStorage.setItem('token', newToken)
sessionStorage.removeItem('token')
```

---

## Logging Configuration

### Backend Logging

Customize in `server/server.js`:

```javascript
console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
console.log(`🚀 Server is running on http://${HOST}:${PORT}`);
```

### Frontend Logging

Enable/disable in console:
```javascript
// In development
console.log('Debug info');

// In production - use error boundary
try {
  // code
} catch (error) {
  console.error('Error:', error);
}
```

---

## Validation Configuration

### Express Validator

Location: `server/validators/validators.js`

Customize validation rules:

```javascript
body('email')
  .isEmail()
  .normalizeEmail()
  .withMessage('Valid email is required')
```

### Form Validation (Frontend)

Location: `src/components/Form.jsx`

Add required fields indicator:
```javascript
{field.required && <span className="required">*</span>}
```

---

## Database Schema Configuration

### User Roles

Available roles defined in `User.js`:
```javascript
role: {
  type: String,
  enum: ['admin', 'faculty', 'student'],
  default: 'student'
}
```

To add new roles:
1. Update User model enum
2. Update controllers authorization
3. Update frontend role checks

### Student Status

`Student.js`:
```javascript
status: {
  type: String,
  enum: ['active', 'graduated', 'suspended', 'dropped'],
  default: 'active'
}
```

### Course Status

`Course.js`:
```javascript
status: {
  type: String,
  enum: ['active', 'completed', 'cancelled'],
  default: 'active'
}
```

---

## Email Configuration (Future Setup)

To add email notifications:

1. Install nodemailer:
```bash
npm install nodemailer
```

2. Create email configuration:
```javascript
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});
```

3. Add to `.env`:
```properties
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

---

## File Upload Configuration (Future Setup)

To add file upload for documents:

1. Install multer:
```bash
npm install multer
```

2. Create upload middleware:
```javascript
const upload = multer({ dest: 'uploads/' });

router.post('/upload', upload.single('document'), controller);
```

3. Configure in route:
```javascript
const maxSize = 5 * 1024 * 1024; // 5MB
```

---

## Rate Limiting Configuration (Future Setup)

To protect APIs from abuse:

1. Install express-rate-limit:
```bash
npm install express-rate-limit
```

2. Configure in `server.js`:
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

---

## Production Configuration Checklist

### Backend
- [ ] Change JWT_SECRET to strong random value
- [ ] Set NODE_ENV=production
- [ ] Use MongoDB Atlas instead of local
- [ ] Configure CORS for specific domains
- [ ] Enable HTTPS
- [ ] Add rate limiting
- [ ] Set up error logging service
- [ ] Configure database backups

### Frontend
- [ ] Update VITE_API_URL to production domain
- [ ] Run `npm run build`
- [ ] Configure error tracking
- [ ] Set up CDN for static assets
- [ ] Enable gzip compression
- [ ] Configure cache headers

---

## Monitoring Configuration

### Application Health

Check endpoint: `http://localhost:5000/health`

Response:
```json
{
  "status": "OK",
  "timestamp": "2024-12-12T10:00:00Z"
}
```

### Database Monitoring

Using MongoDB Compass:
1. Download: https://www.mongodb.com/products/compass
2. Connect: mongodb://localhost:27017
3. View collections and data

---

## Backup Configuration

### MongoDB Backup

```bash
# Backup
mongodump --out /backup/folder

# Restore
mongorestore /backup/folder
```

### Environment Backups

Keep backups of:
- `.env` files (without secrets)
- Database configuration
- API keys and secrets (separate secure storage)

---

## Troubleshooting Configuration

### Port Already in Use

Change in `.env`:
```properties
PORT=5001
```

### CORS Errors

Check in `.env` (frontend):
```properties
VITE_API_URL=http://localhost:5000/api/v1
```

### Database Connection Failed

Verify MongoDB is running:
```bash
mongosh

# Should show connection to localhost:27017
```

### JWT Errors

Ensure:
- JWT_SECRET matches between .env and code
- Token format: `Bearer <token>`
- Token not expired

---

## Configuration Best Practices

✅ Never commit `.env` files to git
✅ Use different secrets for dev and production
✅ Keep database backups
✅ Document all configuration changes
✅ Use environment-specific configs
✅ Validate configuration on startup
✅ Log configuration errors
✅ Rotate secrets regularly
✅ Use secrets management service in production

---

**Last Updated**: December 2024
**Configuration Version**: 1.0.0
