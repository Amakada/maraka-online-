const express = require('express')
const Enrollment = require('../models/Enrollment')
const Course = require('../models/Course')
const { authenticate } = require('../middleware/auth')

const router = express.Router()

// @route   GET /api/enrollments
// @desc    Get user's enrollments
// @access  Private
router.get('/', authenticate, async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user._id })
      .populate('course')
      .sort({ createdAt: -1 })

    res.json(enrollments)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   GET /api/enrollments/:id
// @desc    Get enrollment by ID
// @access  Private
router.get('/:id', authenticate, async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({
      _id: req.params.id,
      student: req.user._id
    })
      .populate('course')

    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found' })
    }

    res.json(enrollment)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   PUT /api/enrollments/:id/complete
// @desc    Mark lesson as complete
// @access  Private
router.put('/:id/complete', authenticate, async (req, res) => {
  try {
    const { lessonId } = req.body

    const enrollment = await Enrollment.findOne({
      _id: req.params.id,
      student: req.user._id
    })

    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found' })
    }

    if (!enrollment.completedLessons.includes(lessonId)) {
      enrollment.completedLessons.push(lessonId)
    }

    await enrollment.save()

    res.json({
      message: 'Lesson marked as complete',
      enrollment
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   PUT /api/enrollments/:id/progress
// @desc    Update course progress
// @access  Private
router.put('/:id/progress', authenticate, async (req, res) => {
  try {
    const { progress } = req.body

    const enrollment = await Enrollment.findOne({
      _id: req.params.id,
      student: req.user._id
    })

    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found' })
    }

    enrollment.progress = Math.min(100, Math.max(0, progress))

    if (progress === 100) {
      enrollment.status = 'completed'
      enrollment.completedAt = new Date()
    }

    await enrollment.save()

    res.json({
      message: 'Progress updated',
      enrollment
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router

