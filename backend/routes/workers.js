
import express from 'express'
import Worker from '../models/Worker.js'

const router = express.Router()

// Get all workers with filtering
router.get('/', async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 50, 
      role, 
      isActive,
      search 
    } = req.query

    const filter = {}
    
    if (role) filter['personalInfo.role'] = role
    if (isActive !== undefined) filter['workAgreement.isActive'] = isActive === 'true'
    
    if (search) {
      filter.$or = [
        { 'personalInfo.firstName': { $regex: search, $options: 'i' } },
        { 'personalInfo.lastName': { $regex: search, $options: 'i' } },
        { 'personalInfo.phone': { $regex: search, $options: 'i' } }
      ]
    }

    const workers = await Worker.find(filter)
      .sort({ 'personalInfo.firstName': 1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)

    const total = await Worker.countDocuments(filter)

    res.json({
      workers,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    })
  } catch (error) {
    console.error('Get workers error:', error)
    res.status(500).json({ error: 'Failed to fetch workers' })
  }
})

// Get single worker
router.get('/:id', async (req, res) => {
  try {
    const worker = await Worker.findById(req.params.id)
    
    if (!worker) {
      return res.status(404).json({ error: 'Worker not found' })
    }

    res.json(worker)
  } catch (error) {
    console.error('Get worker error:', error)
    res.status(500).json({ error: 'Failed to fetch worker' })
  }
})

// Create new worker
router.post('/', async (req, res) => {
  try {
    const worker = new Worker(req.body)
    await worker.save()
    
    res.status(201).json(worker)
  } catch (error) {
    console.error('Create worker error:', error)
    
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Worker with this phone or username already exists' })
    }
    
    res.status(500).json({ error: 'Failed to create worker' })
  }
})

// Update worker
router.put('/:id', async (req, res) => {
  try {
    const worker = await Worker.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!worker) {
      return res.status(404).json({ error: 'Worker not found' })
    }

    res.json(worker)
  } catch (error) {
    console.error('Update worker error:', error)
    res.status(500).json({ error: 'Failed to update worker' })
  }
})

// Get worker performance stats
router.get('/:id/performance', async (req, res) => {
  try {
    const worker = await Worker.findById(req.params.id)
    
    if (!worker) {
      return res.status(404).json({ error: 'Worker not found' })
    }

    await worker.updatePerformanceStats()
    await worker.populate('performance.recentStones')

    res.json(worker.performance)
  } catch (error) {
    console.error('Get worker performance error:', error)
    res.status(500).json({ error: 'Failed to fetch worker performance' })
  }
})

// Assign stone to worker
router.post('/:id/assign-stone', async (req, res) => {
  try {
    const { stoneId, stage } = req.body
    const worker = await Worker.findById(req.params.id)
    
    if (!worker) {
      return res.status(404).json({ error: 'Worker not found' })
    }

    // Check if worker is certified for this stage
    if (!worker.certifications.allowedStages.includes(stage)) {
      return res.status(400).json({ error: 'Worker not certified for this work stage' })
    }

    // Update stone assignment
    const Stone = mongoose.model('Stone')
    const stone = await Stone.findByIdAndUpdate(
      stoneId,
      { 
        assignedWorker: worker._id,
        currentStage: stage,
        status: 'assigned_to_worker'
      },
      { new: true }
    )

    if (!stone) {
      return res.status(404).json({ error: 'Stone not found' })
    }

    res.json({
      message: 'Stone assigned successfully',
      stone,
      worker
    })
  } catch (error) {
    console.error('Assign stone error:', error)
    res.status(500).json({ error: 'Failed to assign stone to worker' })
  }
})

export default router