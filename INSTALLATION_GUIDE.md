# 🚀 University ERP - Installation & Setup Guide

Complete step-by-step guide to set up and run the University ERP system.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (v16 or higher)
   - Download: https://nodejs.org/
   - Verify: `node --version`

2. **MongoDB** (v4.4 or higher)
   - Download: https://www.mongodb.com/try/download/community
   - Verify: `mongod --version`

3. **npm** or **yarn**
   - Comes with Node.js
   - Verify: `npm --version`

4. **Git** (optional)
   - Download: https://git-scm.com/

## 🔧 Installation Steps

### Step 1: Navigate to Project Directory

```bash
cd "C:\Users\himan\Desktop\New folder"
```

### Step 2: Backend Setup

#### 2.1 Navigate to server folder
```bash
cd server
```

#### 2.2 Install dependencies
```bash
npm install
```

#### 2.3 Configure environment variables

Create or update `.env` file in server folder:

```
MONGODB_URI=mongodb://localhost:27017/university_erp
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_EXPIRE=7d
PORT=5000
HOST=localhost
NODE_ENV=development
API_PREFIX=/api/v1
```

#### 2.4 Start MongoDB

**Windows:**
```bash
# If MongoDB is installed as a service
net start MongoDB
# Or run mongod directly
mongod
```

**Mac/Linux:**
```bash
brew services start mongodb-community
# Or
mongod
```

#### 2.5 Start Backend Server

```bash
npm run dev
```

You should see:
```
✅ MongoDB Connected: localhost
🚀 Server is running on http://localhost:5000
📡 API Base URL: http://localhost:5000/api/v1
✅ Environment: development
```

**Keep this terminal open!**

### Step 3: Frontend Setup

#### 3.1 Open a new terminal/command prompt

#### 3.2 Navigate to project root
```bash
cd "C:\Users\himan\Desktop\New folder"
```

#### 3.3 Install dependencies
```bash
npm install
```

#### 3.4 Configure environment variables

Create or update `.env` file in root folder:

```
VITE_API_URL=http://localhost:5000/api/v1
```

#### 3.5 Start Frontend Server

```bash
npm run dev
```

You should see output showing:
```
  VITE v7.2.4  ready in 200 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

## ✅ Verify Installation

### Check Backend is Running
1. Open browser: http://localhost:5000/health
2. You should see: `{"status":"OK","timestamp":"..."}`

### Check Frontend is Running
1. Open browser: http://localhost:5173
2. You should see the login page

## 🌱 Seed Sample Data (Optional)

To populate the database with test data:

```bash
cd server
npm run seed
```

This will create:
- 1 Admin user
- 2 Faculty users
- 2 Student users
- 2 Courses
- 2 Admission applications

**Test Credentials:**
```
Admin:   admin@example.com / admin123
Faculty: smith@example.com / faculty123
Student: john@example.com / student123
```

## 🚀 Quick Start (All-in-One)

### Windows Users
Double-click `start.bat` file in the project root:
```
start.bat
```

### Mac/Linux Users
Run the shell script:
```bash
chmod +x start.sh
./start.sh
```

This will:
1. Install all dependencies
2. Start MongoDB
3. Start backend on port 5000
4. Start frontend on port 5173

## 🌐 Access the Application

Once both servers are running:

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api/v1
- **Health Check**: http://localhost:5000/health

## 📚 First Steps

1. **Login or Register**
   - Go to login page
   - Register a new account (choose your role: student/faculty)
   - Or use test credentials if you seeded data

2. **Explore as Admin** (admin@example.com / admin123)
   - View students list
   - Manage courses
   - Review admissions

3. **Explore as Faculty** (smith@example.com / faculty123)
   - View assigned courses
   - Mark attendance
   - Enter grades

4. **Explore as Student** (john@example.com / student123)
   - View enrolled courses
   - Check attendance
   - View grades

## 🔧 Troubleshooting

### MongoDB Connection Error
```
❌ MongoDB Connection Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Make sure MongoDB is running:
```bash
mongod
```

### Port Already in Use

**Backend (Port 5000 in use):**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

**Frontend (Port 5173 in use):**
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5173
kill -9 <PID>
```

### Dependencies Installation Failed

Try clearing cache and reinstalling:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### CORS Errors in Frontend

Make sure the API URL in `.env` is correct:
```
VITE_API_URL=http://localhost:5000/api/v1
```

### Cannot find module errors

Make sure all dependencies are installed:
```bash
npm install
```

## 📁 Project File Structure Explained

```
project-root/
├── server/                    # Backend (Node.js)
│   ├── config/               # Database & config
│   ├── models/               # MongoDB schemas
│   ├── controllers/          # Business logic
│   ├── routes/               # API endpoints
│   ├── middlewares/          # Auth & error handling
│   ├── validators/           # Input validation
│   ├── utils/                # Helper functions
│   ├── server.js             # Entry point
│   ├── package.json
│   ├── .env
│   └── seedData.js           # Sample data
│
├── src/                      # Frontend (React)
│   ├── components/           # Reusable components
│   ├── pages/                # Page components
│   ├── context/              # State management
│   ├── services/             # API calls
│   ├── App.jsx
│   └── App.css
│
├── .env                      # Frontend config
├── package.json
├── start.bat                 # Windows start script
└── start.sh                  # Mac/Linux start script
```

## 🔐 Security Notes

⚠️ **Important for Production:**

1. **Change JWT Secret**
   ```
   JWT_SECRET=generate_a_strong_random_string_here
   ```

2. **Set NODE_ENV to production**
   ```
   NODE_ENV=production
   ```

3. **Use MongoDB Atlas for cloud DB**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database
   ```

4. **Update CORS settings** in server.js for specific domains

5. **Use HTTPS** instead of HTTP

6. **Enable rate limiting** for API endpoints

## 📞 Support & Documentation

- **Project Guide**: See `PROJECT_GUIDE.md`
- **API Endpoints**: See `PROJECT_GUIDE.md` (API Endpoints section)
- **Frontend Components**: Check component files with detailed comments

## 🎓 Learning Resources

- Express.js: https://expressjs.com/
- MongoDB: https://docs.mongodb.com/
- React: https://react.dev/
- Mongoose: https://mongoosejs.com/
- JWT: https://jwt.io/

## ✨ Next Steps

After successful installation:

1. **Explore the Code**
   - Review API routes
   - Check component structure
   - Understand database models

2. **Customize**
   - Modify color scheme in `App.css`
   - Add your own components
   - Extend API functionality

3. **Deploy**
   - Use Heroku, Vercel, or AWS
   - Set up CI/CD pipeline
   - Configure production database

## 📝 Notes

- Keep both backend and frontend terminals open during development
- Check console for error messages if something doesn't work
- Use browser DevTools (F12) to debug frontend issues
- Use MongoDB Compass to visually manage database

---

**Happy Coding! 🎉**

If you encounter any issues, please check the troubleshooting section or refer to the project documentation.
