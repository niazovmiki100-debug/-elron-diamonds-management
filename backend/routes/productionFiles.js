import express from 'express'
import ProductionFile from '../models/ProductionFile.js'
import Stone from '../models/Stone.js'

const router = express.Router()

// Get all production files
router.get('/', async (req, res) => {
  try {
    const { status, page = 1, limit = 50 } = req.query

    const filter = {}
    if (status) filter.status = status

    const files = await ProductionFile.find(filter)
      .populate('createdBy', 'firstName lastName')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)

    const total = await ProductionFile.countDocuments(filter)

    // Add stone count for each file
    const filesWithCount = await Promise.all(
      files.map(async (file) => {
        const stoneCount = await Stone.countDocuments({ productionFile: file._id })
        return {
          ...file.toObject(),
          stoneCount
        }
      })
    )

    res.json({
      files: filesWithCount,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      total
    })
  } catch (error) {
    console.error('Get production files error:', error)
    res.status(500).json({ error: 'Failed to fetch production files' })
  }
})

// Get single production file
router.get('/:id', async (req, res) => {
  try {
    const file = await ProductionFile.findById(req.params.id)
      .populate('createdBy', 'firstName lastName')

    if (!file) {
      return res.status(404).json({ error: 'Production file not found' })
    }

    // Get stones in this file
    const stones = await Stone.find({ productionFile: file._id })

    res.json({
      file,
      stones,
      stoneCount: stones.length,
      totalWeight: stones.reduce((sum, s) => sum + (s.currentWeight || 0), 0)
    })
  } catch (error) {
    console.error('Get production file error:', error)
    res.status(500).json({ error: 'Failed to fetch production file' })
  }
})

// Create new production file
router.post('/', async (req, res) => {
  try {
    const { fileNumber, description, customerName, expectedStones } = req.body

    // Check if file number already exists
    const existing = await ProductionFile.findOne({ fileNumber })
    if (existing) {
      return res.status(400).json({ error: 'תיק ייצור עם מספר זה כבר קיים במערכת' })
    }

    const file = new ProductionFile({
      fileNumber,
      description,
      customerName,
      expectedStones,
      status: 'active',
      createdBy: req.user?.id || null
    })

    await file.save()
    await file.populate('createdBy', 'firstName lastName')

    res.status(201).json({
      message: 'Production file created successfully',
      file
    })
  } catch (error) {
    console.error('Create production file error:', error)
    res.status(500).json({ error: 'Failed to create production file' })
  }
})

// Update production file
router.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params
    const updates = req.body

    // Don't allow changing fileNumber or status through this endpoint
    delete updates.fileNumber
    delete updates.createdBy

    const file = await ProductionFile.findByIdAndUpdate(id, updates, { new: true })
      .populate('createdBy', 'firstName lastName')

    if (!file) {
      return res.status(404).json({ error: 'Production file not found' })
    }

    res.json({
      message: 'Production file updated successfully',
      file
    })
  } catch (error) {
    console.error('Update production file error:', error)
    res.status(500).json({ error: 'Failed to update production file' })
  }
})

// Close production file
router.post('/:id/close', async (req, res) => {
  try {
    const { id } = req.params
    const { finalNotes } = req.body

    const file = await ProductionFile.findById(id)
    if (!file) {
      return res.status(404).json({ error: 'Production file not found' })
    }

    // Check if all stones are finished
    const unfinishedStones = await Stone.countDocuments({
      productionFile: id,
      status: { $nin: ['finished', 'comparison_completed'] }
    })

    if (unfinishedStones > 0) {
      return res.status(400).json({ 
        error: `לא ניתן לסגור תיק - יש ${unfinishedStones} אבנים שטרם הסתיימו` 
      })
    }

    file.status = 'completed'
    file.completedAt = new Date()
    file.finalNotes = finalNotes

    await file.save()

    res.json({
      message: 'Production file closed successfully',
      file
    })
  } catch (error) {
    console.error('Close production file error:', error)
    res.status(500).json({ error: 'Failed to close production file' })
  }
})

// Archive production file
router.post('/:id/archive', async (req, res) => {
  try {
    const { id } = req.params

    const file = await ProductionFile.findById(id)
    if (!file) {
      return res.status(404).json({ error: 'Production file not found' })
    }

    if (file.status !== 'completed') {
      return res.status(400).json({ error: 'רק תיקים סגורים ניתנים לארכוב' })
    }

    file.status = 'archived'
    file.archivedAt = new Date()
    await file.save()

    res.json({
      message: 'Production file archived successfully',
      file
    })
  } catch (error) {
    console.error('Archive production file error:', error)
    res.status(500).json({ error: 'Failed to archive production file' })
  }
})

// Get active production file (for import validation)
router.get('/active/current', async (req, res) => {
  try {
    const activeFile = await ProductionFile.findOne({ status: 'active' })
      .sort({ createdAt: -1 })
      .populate('createdBy', 'firstName lastName')

    if (!activeFile) {
      return res.status(404).json({ 
        error: 'לא נמצא תיק ייצור פעיל. יש ליצור תיק חדש לפני ייבוא אבנים.',
        requiresFile: true
      })
    }

    // Get stone count
    const stoneCount = await Stone.countDocuments({ productionFile: activeFile._id })

    res.json({
      file: activeFile,
      stoneCount
    })
  } catch (error) {
    console.error('Get active file error:', error)
    res.status(500).json({ error: 'Failed to fetch active production file' })
  }
})

// Set production file as active
router.post('/:id/activate', async (req, res) => {
  try {
    const { id } = req.params

    // Deactivate all other files
    await ProductionFile.updateMany(
      { status: 'active', _id: { $ne: id } },
      { status: 'paused' }
    )

    // Activate this file
    const file = await ProductionFile.findByIdAndUpdate(
      id,
      { status: 'active' },
      { new: true }
    ).populate('createdBy', 'firstName lastName')

    if (!file) {
      return res.status(404).json({ error: 'Production file not found' })
    }

    res.json({
      message: 'Production file activated successfully',
      file
    })
  } catch (error) {
    console.error('Activate file error:', error)
    res.status(500).json({ error: 'Failed to activate production file' })
  }
})

// Get production file statistics
router.get('/:id/stats', async (req, res) => {
  try {
    const { id } = req.params

    const file = await ProductionFile.findById(id)
    if (!file) {
      return res.status(404).json({ error: 'Production file not found' })
    }

    // Aggregate stone statistics
    const stats = await Stone.aggregate([
      { $match: { productionFile: file._id } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          totalWeight: { $sum: '$currentWeight' }
        }
      }
    ])

    const totalStones = await Stone.countDocuments({ productionFile: id })
    const totalWeight = await Stone.aggregate([
      { $match: { productionFile: file._id } },
      { $group: { _id: null, total: { $sum: '$currentWeight' } } }
    ])

    res.json({
      file,
      totalStones,
      totalWeight: totalWeight[0]?.total || 0,
      statusBreakdown: stats
    })
  } catch (error) {
    console.error('Get file stats error:', error)
    res.status(500).json({ error: 'Failed to fetch statistics' })
  }
})

export default router

