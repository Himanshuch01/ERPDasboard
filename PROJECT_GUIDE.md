# University ERP - Integrated Student Management System

A comprehensive full-stack application for managing university operations including student admissions, academic records, attendance, grades, and more.

## 🏗 Project Structure

```
├── server/                  # Node.js Backend
│   ├── config/             # Configuration files
│   ├── models/             # Mongoose schemas
│   ├── controllers/        # Business logic
│   ├── routes/             # API endpoints
│   ├── middlewares/        # Express middlewares
│   ├── validators/         # Input validation
│   ├── utils/              # Utility functions
│   ├── package.json
│   ├── .env
│   └── server.js           # Main entry point
│
└── src/                    # React Frontend
    ├── components/         # Reusable components
    ├── pages/             # Page components
    ├── context/           # Context API setup
    ├── services/          # API service files
    ├── App.jsx            # Main App component
    ├── main.jsx           # Entry point
    └── App.css            # Global styles
```

## 🚀 Features

### Backend
- **User Management**: Registration, login, authentication with JWT
- **Student Management**: CRUD operations, enrollment, dashboard
- **Course Management**: Create and manage courses
- **Admissions**: Application workflow and status tracking
- **Attendance**: Mark and track student attendance
- **Grades**: Record and manage student grades
- **Role-Based Access Control**: Admin, Faculty, Student roles

### Frontend
- **Login/Register**: User authentication interface
- **Dashboards**: Customized dashboards for each role
- **Data Tables**: Interactive tables with sorting and pagination
- **Forms**: Reusable form components with validation
- **Responsive Design**: Mobile-friendly UI

## 📋 Prerequisites

- Node.js (v16+)
- MongoDB (local or cloud)
- npm or yarn

## ⚙️ Installation

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```
MONGODB_URI=mongodb://localhost:27017/university_erp
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
```

4. Start MongoDB:
```bash
# Using MongoDB Community
mongod
```

5. Start the backend server:
```bash
npm run dev
```

The API will be available at `http://localhost:5000/api/v1`

### Frontend Setup

1. From the root directory, install dependencies:
```bash
npm install
```

2. Configure environment variables in `.env`:
```
VITE_API_URL=http://localhost:5000/api/v1
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## 📡 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user
- `PUT /api/v1/auth/profile` - Update profile
- `POST /api/v1/auth/change-password` - Change password

### Students
- `POST /api/v1/students` - Create student
- `GET /api/v1/students` - Get all students
- `GET /api/v1/students/:id` - Get student by ID
- `PUT /api/v1/students/:id` - Update student
- `DELETE /api/v1/students/:id` - Delete student
- `POST /api/v1/students/:id/enroll/:courseId` - Enroll in course
- `GET /api/v1/students/:id/dashboard` - Get student dashboard

### Courses
- `POST /api/v1/courses` - Create course
- `GET /api/v1/courses` - Get all courses
- `GET /api/v1/courses/:id` - Get course by ID
- `PUT /api/v1/courses/:id` - Update course
- `DELETE /api/v1/courses/:id` - Delete course
- `GET /api/v1/courses/department/:department` - Get courses by department

### Admissions
- `POST /api/v1/admissions` - Create admission application
- `GET /api/v1/admissions` - Get all applications
- `GET /api/v1/admissions/:id` - Get application by ID
- `PUT /api/v1/admissions/:id` - Update application status
- `DELETE /api/v1/admissions/:id` - Delete application
- `GET /api/v1/admissions/stats/overview` - Get admission statistics

### Attendance
- `POST /api/v1/attendance` - Mark attendance
- `GET /api/v1/attendance` - Get attendance records
- `GET /api/v1/attendance/student/:studentId` - Get student attendance
- `GET /api/v1/attendance/course/:courseId` - Get course attendance
- `PUT /api/v1/attendance/:id` - Update attendance
- `DELETE /api/v1/attendance/:id` - Delete attendance

### Grades
- `POST /api/v1/grades` - Create grade
- `GET /api/v1/grades` - Get all grades
- `GET /api/v1/grades/student/:studentId` - Get student grades
- `GET /api/v1/grades/course/:courseId` - Get course grades
- `PUT /api/v1/grades/:id` - Update grade
- `DELETE /api/v1/grades/:id` - Delete grade

## 🔐 Authentication

The system uses JWT (JSON Web Tokens) for authentication:

1. User logs in with email and password
2. Backend returns a JWT token
3. Token is stored in localStorage
4. Token is sent with every request in Authorization header
5. Frontend intercepts requests/responses to handle auth

## 👥 User Roles

- **Admin**: Full access to all features, user management
- **Faculty**: Can create courses, mark attendance, enter grades
- **Student**: Can view their courses, attendance, and grades

## 🎨 Frontend Components

### Pages
- `Login.jsx` - User login page
- `Register.jsx` - User registration
- `AdminDashboard.jsx` - Admin panel
- `StudentDashboard.jsx` - Student panel
- `FacultyDashboard.jsx` - Faculty panel

### Components
- `Navbar.jsx` - Navigation bar
- `Sidebar.jsx` - Dashboard sidebar
- `Table.jsx` - Data table with pagination
- `Form.jsx` - Reusable form component
- `ProtectedRoute.jsx` - Route protection wrapper

## 📦 Key Dependencies

### Backend
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `jsonwebtoken` - JWT authentication
- `bcryptjs` - Password hashing
- `express-validator` - Input validation
- `cors` - Cross-origin resource sharing
- `helmet` - Security headers

### Frontend
- `react` - UI library
- `react-router-dom` - Routing
- `axios` - HTTP client
- `prop-types` - Type checking

## 🧪 Testing

To test the API endpoints, use Postman or cURL:

```bash
# Register
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "password": "password123",
    "role": "student"
  }'

# Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

## 📝 Best Practices Implemented

✅ MVC architecture for better code organization
✅ Async/await for clean asynchronous code
✅ Input validation using express-validator
✅ JWT-based authentication
✅ Role-based access control
✅ Error handling middleware
✅ Reusable components and services
✅ Environment variables for configuration
✅ Database indexing for performance
✅ Responsive design

## 🐛 Known Issues & TODOs

- [ ] Implement file upload for student documents
- [ ] Add email notifications
- [ ] Add advanced filtering and search
- [ ] Implement user profile pictures
- [ ] Add audit logging
- [ ] Create admin user management page
- [ ] Add course scheduling feature
- [ ] Implement student groups/sections

## 📧 Support

For issues and feature requests, please open an issue in the repository.

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🎓 Educational Purpose

This project is designed as a comprehensive learning tool for full-stack development, demonstrating:
- Backend API design with Node.js/Express
- MongoDB database design
- React frontend development
- JWT authentication
- Context API for state management
- Responsive UI/UX design

---

**Last Updated**: December 2024
**Version**: 1.0.0
