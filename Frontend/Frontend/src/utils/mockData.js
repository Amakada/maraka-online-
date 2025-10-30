// Mock data for development

export const mockCourses = [
  {
    _id: '1',
    title: 'Fullstack Web Development',
    description: 'Master full-stack web development with modern technologies including React, Node.js, MongoDB, and Express. Build real-world applications from scratch.',
    instructor: 'Sarah Johnson',
    category: 'Full Stack Development',
    duration: '12 weeks',
    level: 'Intermediate',
    price: 299,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500',
    enrolledStudents: 1234,
    rating: 4.9,
    lessons: 48,
    createdAt: '2024-01-15'
  },
  {
    _id: '2',
    title: 'Data Analysis',
    description: 'Learn to analyze and interpret data using Python, pandas, numpy, and visualization tools. Make data-driven decisions with statistical analysis.',
    instructor: 'Dr. Michael Chen',
    category: 'Data Science',
    duration: '10 weeks',
    level: 'Intermediate',
    price: 249,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500',
    enrolledStudents: 892,
    rating: 4.8,
    lessons: 40,
    createdAt: '2024-01-20'
  },
  {
    _id: '3',
    title: 'AI Software Engineering',
    description: 'Build intelligent software systems using machine learning, deep learning, and AI algorithms. Implement AI solutions for real-world problems.',
    instructor: 'Prof. David Lee',
    category: 'Artificial Intelligence',
    duration: '16 weeks',
    level: 'Advanced',
    price: 399,
    image: 'https://images.unsplash.com/photo-1677442136019-0c06b1b03b00?w=500',
    enrolledStudents: 567,
    rating: 4.9,
    lessons: 64,
    createdAt: '2024-01-10'
  },
  {
    _id: '4',
    title: 'Desktop Application Development',
    description: 'Create powerful desktop applications using Electron, C#, and modern frameworks. Build cross-platform apps with native performance.',
    instructor: 'James Wilson',
    category: 'Software Development',
    duration: '8 weeks',
    level: 'Intermediate',
    price: 199,
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500',
    enrolledStudents: 645,
    rating: 4.7,
    lessons: 32,
    createdAt: '2024-01-18'
  },
  {
    _id: '5',
    title: 'Mobile Application Development',
    description: 'Develop native and cross-platform mobile apps for iOS and Android using React Native, Flutter, and modern mobile frameworks.',
    instructor: 'Emily Rodriguez',
    category: 'Mobile Development',
    duration: '14 weeks',
    level: 'Intermediate',
    price: 349,
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500',
    enrolledStudents: 1023,
    rating: 4.8,
    lessons: 56,
    createdAt: '2024-01-12'
  },
  {
    _id: '6',
    title: 'Information Technology',
    description: 'Comprehensive IT course covering networking, cybersecurity, cloud computing, and system administration. Master IT infrastructure.',
    instructor: 'Robert Thompson',
    category: 'IT & Infrastructure',
    duration: '16 weeks',
    level: 'Intermediate',
    price: 279,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=500',
    enrolledStudents: 1456,
    rating: 4.6,
    lessons: 52,
    createdAt: '2024-01-22'
  },
  {
    _id: '7',
    title: 'Computer Science',
    description: 'Fundamentals of computer science including algorithms, data structures, programming paradigms, and software engineering principles.',
    instructor: 'Dr. Jennifer Martinez',
    category: 'Computer Science',
    duration: '20 weeks',
    level: 'Beginner to Advanced',
    price: 449,
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500',
    enrolledStudents: 2134,
    rating: 4.7,
    lessons: 80,
    createdAt: '2024-01-05'
  },
  {
    _id: '8',
    title: 'Electronics Engineering',
    description: 'Learn digital electronics, circuit design, microcontrollers, and embedded systems. Build and troubleshoot electronic circuits.',
    instructor: 'Prof. William Brown',
    category: 'Electronics',
    duration: '18 weeks',
    level: 'Intermediate',
    price: 379,
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500',
    enrolledStudents: 789,
    rating: 4.9,
    lessons: 72,
    createdAt: '2024-01-14'
  }
]

export const mockUser = {
  _id: 'user1',
  name: 'John Student',
  email: 'student@example.com',
  role: 'student',
  avatar: 'https://ui-avatars.com/api/?name=John+Student'
}

export const mockLessons = [
  {
    _id: 'l1',
    courseId: '1',
    title: 'Introduction to HTML',
    type: 'video',
    duration: '15:30',
    completed: true,
    content: 'Welcome to HTML basics...'
  },
  {
    _id: 'l2',
    courseId: '1',
    title: 'HTML Elements and Attributes',
    type: 'video',
    duration: '20:15',
    completed: true,
    content: 'Learn about HTML elements...'
  },
  {
    _id: 'l3',
    courseId: '1',
    title: 'Forms and Input Elements',
    type: 'video',
    duration: '18:45',
    completed: false,
    content: 'Creating forms in HTML...'
  }
]

export const mockEnrolledCourses = [
  mockCourses[0],
  mockCourses[2],
  mockCourses[5]
]
