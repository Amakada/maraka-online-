const express = require('express')
const { body, validationResult } = require('express-validator')
const User = require('../models/User')
const Enrollment = require('../models/Enrollment')
const { authenticate, isAdmin } = require('../middleware/auth')

const router = express.Router()

// @route   GET /api/users
// @desc    Get all users (Admin only)
// @access  Private (Admin)
router.get('/', authenticate, isAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query

    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)

    const total = await User.countDocuments()

    res.json({
      users,
      total,
      pages: Math.ceil(total / limit),
      currentPage: page
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Private
router.get('/:id', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password')
      .populate('enrolledCourses')
      .populate('completedCourses')

    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    res.json(user)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   PUT /api/users/:id
// @desc    Update user
// @access  Private
router.put('/:id', authenticate, [
  body('name').optional().trim().notEmpty(),
  body('email').optional().isEmail()
], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    const user = await User.findById(req.params.id)
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    // Check if user is updating their own profile or is admin
    if (user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' })
    }

    const { name, email, role, avatar } = req.body

    if (name) user.name = name
    if (email) user.email = email
    if (avatar) user.avatar = avatar
    if (req.user.role === 'admin' && role) {
      user.role = role
    }

    await user.save()

    res.json({
      message: 'User updated successfully',
      user
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   DELETE /api/users/:id
// @desc    Delete user
// @access  Private (Admin or self)
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    // Check if user is deleting their own account or is admin
    if (user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' })
    }

    await User.findByIdAndDelete(req.params.id)
    await Enrollment.deleteMany({ student: req.params.id })

    res.json({ message: 'User deleted successfully' })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   GET /api/users/:id/enrollments
// @desc    Get user enrollments
// @access  Private
router.get('/:id/enrollments', authenticate, async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.params.id })
      .populate('course')
      .sort({ createdAt: -1 })

    res.json(enrollments)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   GET /api/users/:id/statistics
// @desc    Get user statistics
// @access  Private
router.get('/:id/statistics', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
    const enrollments = await Enrollment.find({ student: req.params.id })
    
    const completed = await Enrollment.countDocuments({
      student: req.params.id,
      status: 'completed'
    })

    const inProgress = await Enrollment.countDocuments({
      student: req.params.id,
      status: 'enrolled'
    })

    res.json({
      totalEnrollments: enrollments.length,
      completedCourses: completed,
      inProgressCourses: inProgress,
      enrolledCourses: user.enrolledCourses.length,
      completedCourses: user.completedCourses.length
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router

