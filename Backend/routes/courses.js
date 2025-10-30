const express = require('express')
const { body, validationResult } = require('express-validator')
const Course = require('../models/Course')
const User = require('../models/User')
const Enrollment = require('../models/Enrollment')
const { authenticate, isInstructorOrAdmin } = require('../middleware/auth')
const upload = require('../utils/upload')

const router = express.Router()

// @route   GET /api/courses
// @desc    Get all courses
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { search, category, level, page = 1, limit = 10 } = req.query
    
    const query = { isPublished: true }
    
    if (category && category !== 'All') {
      query.category = category
    }
    
    if (level) {
      query.level = level
    }

    if (search) {
      query.$text = { $search: search }
    }

    const courses = await Course.find(query)
      .populate('instructor', 'name email avatar')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)

    const total = await Course.countDocuments(query)

    res.json({
      courses,
      total,
      pages: Math.ceil(total / limit),
      currentPage: page
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   GET /api/courses/:id
// @desc    Get course by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('instructor', 'name email avatar')
      .populate('modules.lessons')

    if (!course) {
      return res.status(404).json({ message: 'Course not found' })
    }

    res.json(course)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   POST /api/courses
// @desc    Create a new course
// @access  Private (Instructor/Admin)
router.post('/', authenticate, isInstructorOrAdmin, upload.single('thumbnail'), [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('category').notEmpty().withMessage('Category is required'),
  body('price').isNumeric().withMessage('Price must be a number')
], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    const courseData = {
      ...req.body,
      instructor: req.user._id
    }

    if (req.file) {
      courseData.thumbnail = `/uploads/${req.file.filename}`
    }

    const course = new Course(courseData)
    await course.save()

    res.status(201).json({
      message: 'Course created successfully',
      course
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   PUT /api/courses/:id
// @desc    Update course
// @access  Private (Instructor/Admin)
router.put('/:id', authenticate, upload.single('thumbnail'), async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
    
    if (!course) {
      return res.status(404).json({ message: 'Course not found' })
    }

    // Check if user is the instructor or admin
    if (course.instructor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' })
    }

    const updateData = { ...req.body }
    
    if (req.file) {
      updateData.thumbnail = `/uploads/${req.file.filename}`
    }

    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    )

    res.json({
      message: 'Course updated successfully',
      course: updatedCourse
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   DELETE /api/courses/:id
// @desc    Delete course
// @access  Private (Instructor/Admin)
router.delete('/:id', authenticate, isInstructorOrAdmin, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
    
    if (!course) {
      return res.status(404).json({ message: 'Course not found' })
    }

    // Check if user is the instructor or admin
    if (course.instructor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' })
    }

    await Course.findByIdAndDelete(req.params.id)
    await Enrollment.deleteMany({ course: req.params.id })

    res.json({ message: 'Course deleted successfully' })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   POST /api/courses/:id/enroll
// @desc    Enroll in a course
// @access  Private
router.post('/:id/enroll', authenticate, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
    
    if (!course) {
      return res.status(404).json({ message: 'Course not found' })
    }

    // Check if already enrolled
    const existingEnrollment = await Enrollment.findOne({
      student: req.user._id,
      course: req.params.id
    })

    if (existingEnrollment) {
      return res.status(400).json({ message: 'Already enrolled in this course' })
    }

    // Create enrollment
    const enrollment = new Enrollment({
      student: req.user._id,
      course: req.params.id
    })

    await enrollment.save()

    // Update course enrolled students count
    course.enrolledStudents += 1
    await course.save()

    // Add course to user's enrolled courses
    const user = await User.findById(req.user._id)
    user.enrolledCourses.push(req.params.id)
    await user.save()

    res.status(201).json({
      message: 'Successfully enrolled in course',
      enrollment
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   GET /api/courses/:id/progress
// @desc    Get course progress
// @access  Private
router.get('/:id/progress', authenticate, async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({
      student: req.user._id,
      course: req.params.id
    })

    if (!enrollment) {
      return res.status(404).json({ message: 'Not enrolled in this course' })
    }

    res.json(enrollment)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router

