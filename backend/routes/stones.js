
import express from 'express'
import Stone from '../models/Stone.js'
import ProductionFile from '../models/ProductionFile.js'
import barcodeService from '../services/barcodeService.js'

const router = express.Router()

// Import stones from data
router.post('/import', async (req, res) => {
  try {
    const { productionFileId, stones } = req.body

    // Verify production file exists (if provided)
    if (productionFileId) {
      try {
        const productionFile = await ProductionFile.findById(productionFileId)
        if (!productionFile) {
          return res.status(404).json({ error: 'Production file not found' })
        }
      } catch (err) {
        // If MongoDB is not connected or invalid ID, continue without validation
        console.log('ProductionFile validation skipped:', err.message)
      }
    }

    // Create stones
    const createdStones = []
    const errors = []

    for (const stoneData of stones) {
      try {
        // Check if stone already exists
        const existingStone = await Stone.findOne({ 
          serialNumber: stoneData.serialNumber 
        })
        
        if (existingStone) {
          errors.push(`מספר סידורי ${stoneData.serialNumber} כבר קיים במערכת`)
          continue
        }

        const stone = new Stone({
          ...stoneData,
          productionFile: productionFileId,
          currentWeight: stoneData.originalWeight
        })

        await stone.save()
        await stone.populate('productionFile')
        createdStones.push(stone)
      } catch (error) {
        errors.push(`שגיאה ביצירת אבן ${stoneData.serialNumber}: ${error.message}`)
      }
    }

    res.json({
      message: 'Stones import completed',
      importedCount: createdStones.length,
      errors: errors,
      stones: createdStones
    })
  } catch (error) {
    console.error('Import error:', error)
    res.status(500).json({ error: 'Failed to import stones' })
  }
})

// Split stone into multiple stones - WITHOUT weight restrictions
router.post('/:id/split', async (req, res) => {
  try {
    const { newStones, notes } = req.body
    const parentStone = await Stone.findById(req.params.id)

    if (!parentStone) {
      return res.status(404).json({ error: 'Parent stone not found' })
    }

    // Calculate total weight after split (can be different from original)
    const totalWeightAfterSplit = newStones.reduce((sum, stone) => sum + stone.originalWeight, 0)

    // Create new stones
    const createdStones = await Promise.all(
      newStones.map(async (newStone, index) => {
        const stone = new Stone({
          serialNumber: `${parentStone.serialNumber}${String.fromCharCode(97 + index)}`, // a, b, c, ...
          originalWeight: newStone.originalWeight,
          currentWeight: newStone.originalWeight,
          productionFile: parentStone.productionFile,
          parentStone: parentStone._id,
          shape: newStone.shape || parentStone.shape,
          notes: newStone.notes
        })
        return await stone.save()
      })
    )

    // Update parent stone with child references and split data
    parentStone.childStones = createdStones.map(stone => stone._id)
    parentStone.currentWeight = req.body.parentNewWeight || null // Can be null if stone is fully split
    parentStone.splitData = {
      splitAt: new Date(),
      originalWeightBeforeSplit: parentStone.originalWeight,
      totalWeightAfterSplit: totalWeightAfterSplit,
      notes: notes || ''
    }
    
    // If parent stone weight is 0 or not provided, mark it as split
    if (!req.body.parentNewWeight || req.body.parentNewWeight === 0) {
      parentStone.status = 'archived'
    }
    
    await parentStone.save()

    res.json({
      message: 'Stone split successfully',
      parentStone: await parentStone.populate('childStones'),
      newStones: createdStones,
      weightLoss: parentStone.originalWeight - totalWeightAfterSplit // Can be positive (loss) or negative (gain)
    })
  } catch (error) {
    console.error('Split stone error:', error)
    res.status(500).json({ error: 'Failed to split stone' })
  }
})

// Get stone barcodes
router.get('/:id/barcodes', async (req, res) => {
  try {
    const stone = await Stone.findById(req.params.id)
    
    if (!stone) {
      return res.status(404).json({ error: 'Stone not found' })
    }

    // Generate barcodes if they don't exist
    if (!stone.barcode || !stone.barcode.qrCode) {
      const barcodes = await barcodeService.generateBarcodes(stone.serialNumber)
      stone.barcode = {
        qrCode: barcodes.qrCode,
        code128: barcodes.code128,
        generatedAt: new Date()
      }
      await stone.save()
    }

    res.json({
      serialNumber: stone.serialNumber,
      barcodes: stone.barcode,
      stickerHtml: barcodeService.generateBarcodeSticker(
        stone.serialNumber,
        stone.barcode.qrCode,
        stone.barcode.code128,
        stone.currentWeight,
        stone.shape
      )
    })
  } catch (error) {
    console.error('Get barcodes error:', error)
    res.status(500).json({ error: 'Failed to generate barcodes' })
  }
})

// Get all stones with filtering and pagination
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 50,
      status,
      productionFile,
      shape,
      worker
    } = req.query

    const filter = {}
    if (status) filter.status = status
    if (productionFile) filter.productionFile = productionFile
    if (shape) filter.shape = shape
    if (worker) filter.assignedWorker = worker

    const stones = await Stone.find(filter)
      .populate('productionFile')
      .populate('assignedWorker')
      .populate('parentStone')
      .populate('childStones')
      .sort({ updatedAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)

    const total = await Stone.countDocuments(filter)

    res.json({
      stones,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    })
  } catch (error) {
    console.error('Get stones error:', error)
    res.status(500).json({ error: 'Failed to fetch stones' })
  }
})

// Get single stone
router.get('/:id', async (req, res) => {
  try {
    const stone = await Stone.findById(req.params.id)
      .populate('productionFile')
      .populate('assignedWorker')
      .populate('parentStone')
      .populate('childStones')

    if (!stone) {
      return res.status(404).json({ error: 'Stone not found' })
    }

    res.json(stone)
  } catch (error) {
    console.error('Get stone error:', error)
    res.status(500).json({ error: 'Failed to fetch stone' })
  }
})

// Update stone
router.put('/:id', async (req, res) => {
  try {
    const stone = await Stone.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('productionFile').populate('assignedWorker')

    if (!stone) {
      return res.status(404).json({ error: 'Stone not found' })
    }

    res.json(stone)
  } catch (error) {
    console.error('Update stone error:', error)
    res.status(500).json({ error: 'Failed to update stone' })
  }
})

// Return stones from worker (Step 5)
router.post('/:id/return-from-worker', async (req, res) => {
  try {
    const { workerId, actualWeight, workDuration, qualityNotes, paymentAmount } = req.body
    const stone = await Stone.findById(req.params.id)
    
    if (!stone) {
      return res.status(404).json({ error: 'Stone not found' })
    }

    if (!stone.assignedWorker || stone.assignedWorker.toString() !== workerId) {
      return res.status(400).json({ error: 'Stone is not assigned to this worker' })
    }

    // Update stone status and weight
    stone.status = 'returned_from_worker'
    if (actualWeight) {
      stone.currentWeight = actualWeight
    }
    
    // Add to work history
    if (!stone.workHistory) {
      stone.workHistory = []
    }
    
    stone.workHistory.push({
      worker: workerId,
      stage: stone.currentStage,
      startedAt: stone.assignedAt,
      completedAt: new Date(),
      duration: workDuration,
      weightBefore: stone.originalWeight,
      weightAfter: actualWeight || stone.currentWeight,
      qualityNotes,
      paymentAmount
    })

    // Clear current assignment
    const previousWorker = stone.assignedWorker
    stone.assignedWorker = null
    stone.currentStage = null
    
    await stone.save()

    // Credit the worker
    const Worker = mongoose.model('Worker')
    const worker = await Worker.findById(workerId)
    if (worker && paymentAmount) {
      worker.performance.totalStonesProcessed += 1
      worker.performance.totalCaratsProcessed += (actualWeight || stone.currentWeight)
      await worker.save()
    }

    res.json({
      message: 'Stone returned successfully',
      stone,
      workerCredited: paymentAmount || 0
    })
  } catch (error) {
    console.error('Return stone error:', error)
    res.status(500).json({ error: 'Failed to return stone from worker' })
  }
})

// Scan barcode to return stone (Step 5)
router.post('/scan/return', async (req, res) => {
  try {
    const { barcode, workerId } = req.body
    
    // Find stone by barcode (serial number)
    const stone = await Stone.findOne({ serialNumber: barcode })
      .populate('assignedWorker')
    
    if (!stone) {
      return res.status(404).json({ error: 'Stone not found with this barcode' })
    }

    if (!stone.assignedWorker) {
      return res.status(400).json({ error: 'Stone is not assigned to any worker' })
    }

    if (stone.assignedWorker._id.toString() !== workerId) {
      return res.status(400).json({ 
        error: 'Stone is assigned to a different worker',
        assignedTo: stone.assignedWorker.personalInfo.firstName + ' ' + stone.assignedWorker.personalInfo.lastName
      })
    }

    res.json({
      stone,
      canReturn: true
    })
  } catch (error) {
    console.error('Scan return error:', error)
    res.status(500).json({ error: 'Failed to scan barcode' })
  }
})

export default router