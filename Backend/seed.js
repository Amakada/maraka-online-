const mongoose = require('mongoose')
const dotenv = require('dotenv')
const User = require('./models/User')
const Course = require('./models/Course')

dotenv.config()

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/lms')
    console.log('Connected to MongoDB')

    // Clear existing data
    await User.deleteMany()
    await Course.deleteMany()
    console.log('Cleared existing data')

    // Create admin user
    const admin = new User({
      name: 'Admin User',
      email: 'admin@lms.com',
      password: 'admin123',
      role: 'admin'
    })
    await admin.save()
    console.log('Created admin user')

    // Create instructor user
    const instructor = new User({
      name: 'Sarah Johnson',
      email: 'instructor@lms.com',
      password: 'instructor123',
      role: 'instructor'
    })
    await instructor.save()
    console.log('Created instructor user')

    // Create sample student
    const student = new User({
      name: 'John Doe',
      email: 'student@lms.com',
      password: 'student123',
      role: 'student'
    })
    await student.save()
    console.log('Created student user')

    // Create sample courses
    const courses = [
      {
        title: 'Fullstack Web Development',
        description: 'Master full-stack web development with modern technologies including React, Node.js, MongoDB, and Express. Build real-world applications from scratch.',
        instructor: instructor._id,
        category: 'Full Stack Development',
        duration: '12 weeks',
        level: 'Intermediate',
        price: 299,
        thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500',
        enrolledStudents: 0,
        rating: 4.9,
        modules: [
          {
            title: 'Introduction to Web Development',
            description: 'Get started with web development basics',
            order: 1,
            lessons: [
              {
                title: 'Introduction to HTML',
                type: 'video',
                duration: '15:30',
                order: 1
              },
              {
                title: 'HTML Elements and Attributes',
                type: 'video',
                duration: '20:15',
                order: 2
              }
            ]
          },
          {
            title: 'CSS and Styling',
            description: 'Learn CSS fundamentals',
            order: 2,
            lessons: [
              {
                title: 'CSS Basics',
                type: 'video',
                duration: '18:45',
                order: 1
              },
              {
                title: 'Flexbox and Grid',
                type: 'video',
                duration: '25:00',
                order: 2
              }
            ]
          }
        ],
        requirements: [
          'Basic computer skills',
          'Internet connection',
          'Willingness to learn'
        ],
        isPublished: true
      },
      {
        title: 'Data Analysis',
        description: 'Learn to analyze and interpret data using Python, pandas, numpy, and visualization tools.',
        instructor: instructor._id,
        category: 'Data Science',
        duration: '10 weeks',
        level: 'Intermediate',
        price: 249,
        thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500',
        enrolledStudents: 0,
        rating: 4.8,
        modules: [
          {
            title: 'Python Fundamentals',
            description: 'Introduction to Python for data analysis',
            order: 1,
            lessons: [
              {
                title: 'Python Basics',
                type: 'video',
                duration: '30:00',
                order: 1
              }
            ]
          }
        ],
        requirements: [
          'Basic programming knowledge',
          'Python installed'
        ],
        isPublished: true
      }
    ]

    for (const courseData of courses) {
      const course = new Course(courseData)
      await course.save()
      console.log(`Created course: ${course.title}`)
    }

    console.log('Database seeded successfully!')
    process.exit(0)
  } catch (error) {
    console.error('Error seeding database:', error)
    process.exit(1)
  }
}

seedData()

