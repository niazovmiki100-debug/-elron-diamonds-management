
import express from 'express'
import ProcessWorkflow, { ProcessStage } from '../models/ProcessWorkflow.js'

const router = express.Router()

// Get all process workflows
router.get('/workflows', async (req, res) => {
  try {
    const { shape, isActive } = req.query
    
    const filter = {}
    if (shape) filter.shape = shape
    if (isActive !== undefined) filter.isActive = isActive === 'true'

    const workflows = await ProcessWorkflow.find(filter)
      .populate('stages.stage')
      .sort({ shape: 1, version: -1 })

    res.json(workflows)
  } catch (error) {
    console.error('Get workflows error:', error)
    res.status(500).json({ error: 'Failed to fetch workflows' })
  }
})

// Get single workflow
router.get('/workflows/:id', async (req, res) => {
  try {
    const workflow = await ProcessWorkflow.findById(req.params.id)
      .populate('stages.stage')
      .populate('changes.changedBy')

    if (!workflow) {
      return res.status(404).json({ error: 'Workflow not found' })
    }

    res.json(workflow)
  } catch (error) {
    console.error('Get workflow error:', error)
    res.status(500).json({ error: 'Failed to fetch workflow' })
  }
})

// Create new workflow
router.post('/workflows', async (req, res) => {
  try {
    const workflow = new ProcessWorkflow(req.body)
    await workflow.save()
    await workflow.populate('stages.stage')

    res.status(201).json(workflow)
  } catch (error) {
    console.error('Create workflow error:', error)
    res.status(500).json({ error: 'Failed to create workflow' })
  }
})

// Update workflow
router.put('/workflows/:id', async (req, res) => {
  try {
    // Set the user who made the change (in real app, this would come from auth)
    req.body._updatedBy = req.user?.id

    const workflow = await ProcessWorkflow.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('stages.stage')

    if (!workflow) {
      return res.status(404).json({ error: 'Workflow not found' })
    }

    res.json(workflow)
  } catch (error) {
    console.error('Update workflow error:', error)
    res.status(500).json({ error: 'Failed to update workflow' })
  }
})

// Get process stages
router.get('/stages', async (req, res) => {
  try {
    const stages = await ProcessStage.find().sort({ name: 1 })
    res.json(stages)
  } catch (error) {
    console.error('Get stages error:', error)
    res.status(500).json({ error: 'Failed to fetch stages' })
  }
})

// Analyze process performance
router.get('/workflows/:id/analysis', async (req, res) => {
  try {
    const workflow = await ProcessWorkflow.findById(req.params.id)
    if (!workflow) {
      return res.status(404).json({ error: 'Workflow not found' })
    }

    // Here you would typically aggregate data from stones and quality issues
    // to calculate actual performance metrics
    const analysis = {
      workflow: workflow.name,
      shape: workflow.shape,
      totalStonesProcessed: 0, // Would come from actual data
      averageActualDuration: 0, // Would come from actual data
      deviationFromExpected: 0,
      bottleneckStages: [],
      improvementSuggestions: []
    }

    res.json(analysis)
  } catch (error) {
    console.error('Process analysis error:', error)
    res.status(500).json({ error: 'Failed to analyze process' })
  }
})

// Get workflow for stone shape
router.get('/workflows/shape/:shape', async (req, res) => {
  try {
    const workflow = await ProcessWorkflow.findOne({
      shape: req.params.shape,
      isActive: true
    }).populate('stages.stage')

    if (!workflow) {
      return res.status(404).json({ error: 'No active workflow found for this shape' })
    }

    res.json(workflow)
  } catch (error) {
    console.error('Get workflow by shape error:', error)
    res.status(500).json({ error: 'Failed to fetch workflow' })
  }
})

export default router