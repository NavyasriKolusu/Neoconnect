const mongoose = require('mongoose')

const caseSchema = new mongoose.Schema({
  trackingId: { type: String, required: true, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  category: { type: String, enum: ['Safety', 'Policy', 'Facilities', 'HR', 'Other'], required: true },
  department: { type: String, required: true },
  location: { type: String, required: true },
  severity: { type: String, enum: ['Low', 'Medium', 'High'], required: true },
  description: { type: String, required: true },
  anonymous: { type: Boolean, default: false },
  status: { type: String, enum: ['New', 'Assigned', 'In Progress', 'Pending', 'Resolved', 'Escalated'], default: 'New' },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  notes: [{ type: String, timestamp: Date }],
  lastActivity: { type: Date, default: Date.now },
}, { timestamps: true })

module.exports = mongoose.model('Case', caseSchema)