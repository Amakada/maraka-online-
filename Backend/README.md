# LMS Backend API

A comprehensive backend API for a Learning Management System built with Express.js and MongoDB.

## Features

- **User Authentication**: Register, login, JWT-based authentication
- **Course Management**: CRUD operations for courses
- **Enrollment System**: Students can enroll in courses
- **File Upload**: Multer-based image upload for course thumbnails
- **User Profiles**: Manage user information and settings
- **Progress Tracking**: Track student progress in courses

## Tech Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt for password hashing
- Multer for file uploads
- Express Validator for input validation

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)

### Installation

1. Navigate to the Backend directory:
```bash
cd Backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the Backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/lms
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

4. Make sure you have the `uploads` directory:
```bash
mkdir uploads
```

5. Start the server:
```bash
npm run dev
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/password` - Change password

### Courses

- `GET /api/courses` - Get all courses (with filtering)
- `GET /api/courses/:id` - Get course by ID
- `POST /api/courses` - Create a new course (Instructor/Admin only)
- `PUT /api/courses/:id` - Update course (Instructor/Admin only)
- `DELETE /api/courses/:id` - Delete course (Instructor/Admin only)
- `POST /api/courses/:id/enroll` - Enroll in a course
- `GET /api/courses/:id/progress` - Get course progress

### Users

- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `GET /api/users/:id/enrollments` - Get user enrollments
- `GET /api/users/:id/statistics` - Get user statistics

### Enrollments

- `GET /api/enrollments` - Get user's enrollments
- `GET /api/enrollments/:id` - Get enrollment by ID
- `PUT /api/enrollments/:id/complete` - Mark lesson as complete
- `PUT /api/enrollments/:id/progress` - Update course progress

## Database Models

### User
- name, email, password
- role (student, instructor, admin)
- enrolledCourses, completedCourses
- profile information

### Course
- title, description, category
- instructor reference
- modules (with lessons)
- pricing, enrollment count
- rating and reviews

### Enrollment
- student and course references
- progress tracking
- completed lessons
- status (enrolled, completed, dropped)

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Role-based access control
- Input validation with express-validator
- File upload size limits

## Development

The backend uses nodemon for hot-reloading during development:

```bash
npm run dev
```

## Production

For production deployment:

1. Set `NODE_ENV=production` in your `.env`
2. Use a strong `JWT_SECRET`
3. Configure proper MongoDB connection
4. Set up proper CORS policies
5. Use process managers like PM2

## License

MIT

