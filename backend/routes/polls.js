const express = require('express')
const Poll = require('../models/Poll')
const { auth, requireRole } = require('../middleware/auth')

const router = express.Router()

// Get all polls
router.get('/', async (req, res) => {
  try {
    const polls = await Poll.find().populate('createdBy', 'name')
    res.json(polls)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Create poll (Secretariat only)
router.post('/', auth, requireRole(['Secretariat', 'Admin']), async (req, res) => {
  try {
    const { question, options } = req.body
    const poll = new Poll({
      question,
      options,
      createdBy: req.user.id
    })
    await poll.save()
    res.status(201).json(poll)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Vote on poll
router.post('/vote', auth, async (req, res) => {
  try {
    const { pollId, option } = req.body
    const poll = await Poll.findById(pollId)
    if (!poll) return res.status(404).json({ message: 'Poll not found' })

    // Check if user already voted
    if (poll.voters.includes(req.user.id)) {
      return res.status(400).json({ message: 'Already voted' })
    }

    // Update votes
    poll.votes.set(option, (poll.votes.get(option) || 0) + 1)
    poll.voters.push(req.user.id)
    await poll.save()

    res.json({ message: 'Vote recorded' })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

module.exports = router