
import express from 'express'
import Stone from '../models/Stone.js'

const router = express.Router()

// Enter pre-work data
router.post('/:id/pre-work', async (req, res) => {
  try {
    const stone = await Stone.findById(req.params.id)
    
    if (!stone) {
      return res.status(404).json({ error: 'Stone not found' })
    }

    stone.gemologyData.preWork = {
      ...req.body,
      source: 'pre_work',
      recordedBy: req.user?.id // From authentication
    }

    await stone.save()
    await stone.populate('gemologyData.preWork.recordedBy')

    res.json(stone)
  } catch (error) {
    console.error('Enter pre-work data error:', error)
    res.status(500).json({ error: 'Failed to enter pre-work data' })
  }
})

// Enter post-work data
router.post('/:id/post-work', async (req, res) => {
  try {
    const stone = await Stone.findById(req.params.id)
    
    if (!stone) {
      return res.status(404).json({ error: 'Stone not found' })
    }

    if (!stone.gemologyData.preWork) {
      return res.status(400).json({ error: 'Pre-work data must be entered first' })
    }

    stone.gemologyData.postWork = {
      ...req.body,
      source: 'post_work',
      recordedBy: req.user?.id
    }

    await stone.save()
    await stone.populate('gemologyData.postWork.recordedBy')

    res.json(stone)
  } catch (error) {
    console.error('Enter post-work data error:', error)
    res.status(500).json({ error: 'Failed to enter post-work data' })
  }
})

// Import GIA data
router.post('/:id/gia', async (req, res) => {
  try {
    const stone = await Stone.findById(req.params.id)
    
    if (!stone) {
      return res.status(404).json({ error: 'Stone not found' })
    }

    if (!stone.gemologyData.preWork) {
      return res.status(400).json({ error: 'Pre-work data must be entered before GIA data' })
    }

    stone.gemologyData.gia = {
      ...req.body,
      source: 'gia',
      recordedBy: req.user?.id
    }

    // Auto-run comparison
    stone.compareGemologyData()

    await stone.save()
    await stone.populate('gemologyData.gia.recordedBy')

    res.json(stone)
  } catch (error) {
    console.error('Import GIA data error:', error)
    res.status(500).json({ error: 'Failed to import GIA data' })
  }
})

// Run comparison manually
router.post('/:id/compare', async (req, res) => {
  try {
    const stone = await Stone.findById(req.params.id)
    
    if (!stone) {
      return res.status(404).json({ error: 'Stone not found' })
    }

    if (!stone.gemologyData.preWork || !stone.gemologyData.gia) {
      return res.status(400).json({ error: 'Both pre-work and GIA data are required for comparison' })
    }

    const comparison = stone.compareGemologyData()
    await stone.save()

    res.json({
      stone,
      comparison
    })
  } catch (error) {
    console.error('Run comparison error:', error)
    res.status(500).json({ error: 'Failed to run comparison' })
  }
})

// Approve comparison results
router.post('/:id/approve', async (req, res) => {
  try {
    const stone = await Stone.findById(req.params.id)
    
    if (!stone) {
      return res.status(404).json({ error: 'Stone not found' })
    }

    if (stone.comparison.status !== 'completed') {
      return res.status(400).json({ error: 'Comparison must be completed before approval' })
    }

    stone.approvalHistory.push({
      action: 'approve',
      performedBy: req.user?.id,
      notes: req.body.notes
    })

    stone.status = 'finished'
    stone.finishedAt = new Date()

    await stone.save()
    await stone.populate('approvalHistory.performedBy')

    res.json(stone)
  } catch (error) {
    console.error('Approve comparison error:', error)
    res.status(500).json({ error: 'Failed to approve comparison' })
  }
})

// Appeal comparison results
router.post('/:id/appeal', async (req, res) => {
  try {
    const stone = await Stone.findById(req.params.id)
    
    if (!stone) {
      return res.status(404).json({ error: 'Stone not found' })
    }

    stone.approvalHistory.push({
      action: 'appeal',
      performedBy: req.user?.id,
      appealReason: req.body.appealReason,
      notes: req.body.notes
    })

    stone.status = 'appealed'
    stone.comparison.status = 'needs_review'

    await stone.save()
    await stone.populate('approvalHistory.performedBy')

    res.json(stone)
  } catch (error) {
    console.error('Appeal comparison error:', error)
    res.status(500).json({ error: 'Failed to appeal comparison' })
  }
})

// Get stones requiring comparison or approval
router.get('/pending-comparison', async (req, res) => {
  try {
    const stones = await Stone.find({
      $or: [
        { status: 'gia_pending' },
        { status: 'comparison_pending' },
        { status: 'requires_approval' }
      ]
    })
    .populate('productionFile')
    .populate('gemologyData.preWork.recordedBy')
    .populate('gemologyData.postWork.recordedBy')
    .populate('gemologyData.gia.recordedBy')
    .sort({ updatedAt: -1 })

    res.json(stones)
  } catch (error) {
    console.error('Get pending comparison error:', error)
    res.status(500).json({ error: 'Failed to fetch stones pending comparison' })
  }
})

// Get comparison statistics
router.get('/stats/comparison', async (req, res) => {
  try {
    const stats = await Stone.aggregate([
      {
        $match: {
          'comparison.status': 'completed'
        }
      },
      {
        $group: {
          _id: '$comparison.overallAssessment',
          count: { $sum: 1 },
          avgPriceDeviation: { $avg: '$comparison.results.price.deviation' }
        }
      }
    ])

    const totalStones = await Stone.countDocuments({ 'comparison.status': 'completed' })
    const pendingApproval = await Stone.countDocuments({ status: 'requires_approval' })

    res.json({
      byAssessment: stats,
      totalCompared: totalStones,
      pendingApproval: pendingApproval
    })
  } catch (error) {
    console.error('Get comparison stats error:', error)
    res.status(500).json({ error: 'Failed to fetch comparison statistics' })
  }
})

// Get deviation report
router.get('/reports/deviations', async (req, res) => {
  try {
    const { month, productionFile, minDeviation = 5 } = req.query

    const matchStage = {
      'comparison.status': 'completed'
    }

    if (month) {
      const startDate = new Date(month)
      const endDate = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0)
      matchStage.updatedAt = { $gte: startDate, $lte: endDate }
    }

    if (productionFile) {
      matchStage.productionFile = productionFile
    }

    const stones = await Stone.aggregate([
      { $match: matchStage },
      {
        $project: {
          serialNumber: 1,
          shape: 1,
          productionFile: 1,
          'comparison.overallAssessment': 1,
          'comparison.results.price.deviation': 1,
          'comparison.results.carat.deviation': 1,
          deviationScore: {
            $abs: '$comparison.results.price.deviation'
          }
        }
      },
      { $match: { deviationScore: { $gte: parseFloat(minDeviation) } } },
      { $sort: { deviationScore: -1 } }
    ])

    res.json(stones)
  } catch (error) {
    console.error('Get deviations report error:', error)
    res.status(500).json({ error: 'Failed to generate deviations report' })
  }
})

export default router