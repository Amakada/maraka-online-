# Learning Management System (LMS) - Frontend

A comprehensive Learning Management System built with React, Vite, Tailwind CSS, and DaisyUI.

## Features

### Student Features
- 📚 Browse and explore courses
- 🎓 Enroll in courses
- 📖 View course content with progress tracking
- 📊 Dashboard with learning statistics
- 👤 Profile management
- 🔍 Search and filter courses by category
- 🏆 View completed courses and certificates

### Admin Features
- 👥 User management
- 📝 Course management (Create, Edit, Delete)
- 📈 Dashboard with analytics
- 📊 View statistics (students, courses, revenue)
- 🎯 Track user activity

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Navigation
- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Component library for Tailwind CSS
- **Zustand** - State management
- **Axios** - HTTP client
- **React Hot Toast** - Toast notifications
- **React Icons** - Icon library

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
cd Fullstack_Project
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/          # Reusable components
│   └── Layout.jsx      # Main layout with navigation
├── pages/              # Page components
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── Courses.jsx
│   ├── CourseDetails.jsx
│   ├── MyCourses.jsx
│   ├── CourseContent.jsx
│   ├── Profile.jsx
│   ├── AdminDashboard.jsx
│   ├── AdminCourses.jsx
│   └── AdminUsers.jsx
├── store/              # State management
│   └── authStore.js    # Authentication store (Zustand)
├── utils/              # Utility functions
│   ├── api.js          # API configuration
│   └── mockData.js     # Mock data for development
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Key Features Implementation

### Authentication
- Login/Register pages with form validation
- Protected routes
- Role-based access control (Student/Admin)
- Persistent authentication state

### Course Management
- Course listing with search and filters
- Detailed course pages
- Course enrollment
- Progress tracking
- Lesson-based learning structure

### Admin Panel
- Dashboard with statistics
- Course management (CRUD operations)
- User management
- Analytics and reports

### UI/UX
- Responsive design (mobile, tablet, desktop)
- Modern, clean interface using DaisyUI
- Toast notifications for user feedback
- Loading states
- Interactive components

## Mock Data

The application uses mock data for demonstration purposes. In a real application, this would be replaced with API calls to a backend server.

## Theme Customization

The project uses DaisyUI themes. You can customize the theme by modifying the `tailwind.config.js` file.

## Next Steps

To complete the full MERN stack implementation:

1. **Backend Setup**
   - Create Node.js/Express backend
   - Set up MongoDB database
   - Implement authentication API
   - Create course management APIs
   - Add user management APIs

2. **Integration**
   - Replace mock data with API calls
   - Add proper authentication flow
   - Implement file uploads for course images
   - Add video hosting integration

3. **Enhancements**
   - Add real-time notifications
   - Implement payment processing
   - Add email functionality
   - Enhance analytics

## License

MIT
