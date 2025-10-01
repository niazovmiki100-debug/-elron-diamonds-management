
import express from 'express'
import QualityIssue from '../models/QualityIssue.js'

const router = express.Router()

// Get all quality issues with filtering
router.get('/', async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 50, 
      status, 
      severity,
      stage,
      dateFrom,
      dateTo 
    } = req.query

    const filter = {}
    
    if (status) filter.status = status
    if (severity) filter.severity = severity
    if (stage) filter.detectedAtStage = stage
    
    if (dateFrom || dateTo) {
      filter.createdAt = {}
      if (dateFrom) filter.createdAt.$gte = new Date(dateFrom)
      if (dateTo) filter.createdAt.$lte = new Date(dateTo)
    }

    const issues = await QualityIssue.find(filter)
      .populate('stone')
      .populate('detectedBy')
      .populate('resolution.approvedBy')
      .populate('treatmentHistory.performedBy')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)

    const total = await QualityIssue.countDocuments(filter)

    res.json({
      issues,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    })
  } catch (error) {
    console.error('Get quality issues error:', error)
    res.status(500).json({ error: 'Failed to fetch quality issues' })
  }
})

// Get quality issue by ID
router.get('/:id', async (req, res) => {
  try {
    const issue = await QualityIssue.findById(req.params.id)
      .populate('stone')
      .populate('detectedBy')
      .populate('resolution.approvedBy')
      .populate('treatmentHistory.performedBy')
      .populate('preventiveActions.assignedTo')

    if (!issue) {
      return res.status(404).json({ error: 'Quality issue not found' })
    }

    res.json(issue)
  } catch (error) {
    console.error('Get quality issue error:', error)
    res.status(500).json({ error: 'Failed to fetch quality issue' })
  }
})

// Create new quality issue
router.post('/', async (req, res) => {
  try {
    const issue = new QualityIssue(req.body)
    await issue.save()
    
    await issue.populate('stone detectedBy')

    res.status(201).json(issue)
  } catch (error) {
    console.error('Create quality issue error:', error)
    res.status(500).json({ error: 'Failed to create quality issue' })
  }
})

// Update quality issue
router.put('/:id', async (req, res) => {
  try {
    const issue = await QualityIssue.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
    .populate('stone')
    .populate('detectedBy')
    .populate('resolution.approvedBy')

    if (!issue) {
      return res.status(404).json({ error: 'Quality issue not found' })
    }

    res.json(issue)
  } catch (error) {
    console.error('Update quality issue error:', error)
    res.status(500).json({ error: 'Failed to update quality issue' })
  }
})

// Add treatment record
router.post('/:id/treatment', async (req, res) => {
  try {
    const { action, notes, result } = req.body
    
    const issue = await QualityIssue.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          treatmentHistory: {
            action,
            notes,
            result,
            performedBy: req.user?.id // From authentication
          }
        }
      },
      { new: true }
    ).populate('treatmentHistory.performedBy')

    if (!issue) {
      return res.status(404).json({ error: 'Quality issue not found' })
    }

    res.json(issue)
  } catch (error) {
    console.error('Add treatment record error:', error)
    res.status(500).json({ error: 'Failed to add treatment record' })
  }
})

// Get quality statistics
router.get('/stats/overview', async (req, res) => {
  try {
    const stats = await QualityIssue.aggregate([
      {
        $group: {
          _id: null,
          totalIssues: { $sum: 1 },
          criticalIssues: {
            $sum: { $cond: [{ $eq: ['$severity', 'critical'] }, 1, 0] }
          },
          majorIssues: {
            $sum: { $cond: [{ $eq: ['$severity', 'major'] }, 1, 0] }
          },
          minorIssues: {
            $sum: { $cond: [{ $eq: ['$severity', 'minor'] }, 1, 0] }
          },
          resolvedIssues: {
            $sum: { $cond: [{ $eq: ['$status', 'reworked'] }, 1, 0] }
          }
        }
      }
    ])

    const stageStats = await QualityIssue.aggregate([
      {
        $group: {
          _id: '$detectedAtStage',
          count: { $sum: 1 },
          avgResolutionTime: { $avg: '$resolution.duration' }
        }
      },
      { $sort: { count: -1 } }
    ])

    res.json({
      overview: stats[0] || {},
      byStage: stageStats
    })
  } catch (error) {
    console.error('Get quality stats error:', error)
    res.status(500).json({ error: 'Failed to fetch quality statistics' })
  }
})

export default router