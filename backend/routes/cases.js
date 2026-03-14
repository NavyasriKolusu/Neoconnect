const express = require('express')
const Case = require('../models/Case')
const { auth, requireRole } = require('../middleware/auth')

const router = express.Router()

// Generate tracking ID
function generateTrackingId() {
  const year = new Date().getFullYear()
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
  return `NEO-${year}-${random}`
}

// Create case
router.post('/create', auth, async (req, res) => {
  try {
    const { category, department, location, severity, description, anonymous } = req.body
    const trackingId = generateTrackingId()
    const caseData = {
      trackingId,
      user: anonymous ? null : req.user.id,
      category,
      department,
      location,
      severity,
      description,
      anonymous
    }
    const newCase = new Case(caseData)
    await newCase.save()
    res.status(201).json(newCase)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Get cases
router.get('/', auth, async (req, res) => {
  try {
    let query = {}
    if (req.user.role === 'Staff') {
      query = { $or: [{ user: req.user.id }, { anonymous: true }] }
    }
    // For managers and secretariat, they can see all
    const cases = await Case.find(query).populate('user', 'name').populate('assignedTo', 'name').sort({ createdAt: -1 })
    res.json(cases)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Update case
router.put('/:id', auth, requireRole(['Case Manager', 'Secretariat', 'Admin']), async (req, res) => {
  try {
    const { status, notes, assignedTo } = req.body
    const updateData = { status, lastActivity: new Date() }
    if (notes) updateData.notes = [...(await Case.findById(req.params.id)).notes, { text: notes, timestamp: new Date() }]
    if (assignedTo) updateData.assignedTo = assignedTo
    const updatedCase = await Case.findByIdAndUpdate(req.params.id, updateData, { new: true })
    res.json(updatedCase)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

module.exports = router