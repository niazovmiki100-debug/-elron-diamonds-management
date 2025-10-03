
import mongoose from 'mongoose'

const gemologyDataSchema = new mongoose.Schema({
  // Basic gemology data
  carat: {
    type: Number,
    required: true,
    min: 0
  },
  color: {
    type: String,
    required: true,
    enum: ['D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N-Z']
  },
  clarity: {
    type: String,
    required: true,
    enum: ['IF', 'VVS1', 'VVS2', 'VS1', 'VS2', 'SI1', 'SI2', 'I1', 'I2', 'I3']
  },
  priceEstimation: {
    type: Number,
    required: true,
    min: 0
  },
  
  // Additional GIA data (for final version)
  polish: {
    type: String,
    enum: ['EX', 'VG', 'G', 'F', 'P']
  },
  symmetry: {
    type: String,
    enum: ['EX', 'VG', 'G', 'F', 'P']
  },
  fluorescence: {
    type: String,
    enum: ['None', 'Faint', 'Medium', 'Strong', 'Very Strong']
  },
  
  // Metadata
  recordedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  recordedAt: {
    type: Date,
    default: Date.now
  },
  source: {
    type: String,
    enum: ['pre_work', 'post_work', 'gia'],
    required: true
  },
  notes: String,
  
  // For GIA certificates
  giaCertificateNumber: String,
  giaReportDate: Date,
  giaImage: String // Base64 or URL to scanned certificate
})

const stoneSchema = new mongoose.Schema({
  // Basic identification
  serialNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  
  // Weight information
  originalWeight: {
    type: Number,
    required: true,
    min: 0
  },
  currentWeight: {
    type: Number,
    required: true,
    min: 0
  },
  
  // Three versions of gemology data
  gemologyData: {
    preWork: gemologyDataSchema,    // Forecast before production
    postWork: gemologyDataSchema,   // Internal assessment after work
    gia: gemologyDataSchema         // Final GIA certificate data
  },
  
  // Comparison results and status
  comparison: {
    status: {
      type: String,
      enum: ['pending', 'completed', 'needs_review', 'approved', 'appealed'],
      default: 'pending'
    },
    results: {
      carat: {
        preVsGia: { type: String, enum: ['better', 'worse', 'match'] },
        postVsGia: { type: String, enum: ['better', 'worse', 'match'] },
        deviation: Number
      },
      color: {
        preVsGia: { type: String, enum: ['better', 'worse', 'match'] },
        postVsGia: { type: String, enum: ['better', 'worse', 'match'] }
      },
      clarity: {
        preVsGia: { type: String, enum: ['better', 'worse', 'match'] },
        postVsGia: { type: String, enum: ['better', 'worse', 'match'] }
      },
      price: {
        preVsGia: { type: String, enum: ['better', 'worse', 'match'] },
        deviation: Number
      }
    },
    overallAssessment: {
      type: String,
      enum: ['exceeds_expectations', 'meets_expectations', 'below_expectations', 'needs_investigation']
    },
    alerts: [{
      type: String,
      field: String,
      message: String,
      severity: {
        type: String,
        enum: ['success', 'warning', 'error']
      }
    }]
  },
  
  // Approval and appeal history
  approvalHistory: [{
    action: {
      type: String,
      enum: ['approve', 'appeal'],
      required: true
    },
    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    performedAt: {
      type: Date,
      default: Date.now
    },
    notes: String,
    appealReason: String
  }],
  
  // Production file reference
  productionFile: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ProductionFile',
    required: true
  },
  
  // Stone characteristics
  shape: {
    type: String,
    enum: ['Round', 'Princess', 'Emerald', 'Oval', 'Cushion', 'Radiant', 'Pear', 'Marquise', 'Other'],
    required: true
  },
  
  // Status tracking
  status: {
    type: String,
    enum: [
      'new',
      'pre_work_entered',
      'in_production',
      'assigned_to_worker',
      'returned_from_worker',
      'post_work_entered',
      'gia_pending',
      'comparison_pending',
      'comparison_completed',
      'finished',
      'requires_approval',
      'appealed',
      'rework_needed'
    ],
    default: 'new'
  },
  
  // Worker assignment (Step 4-5)
  assignedWorker: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Worker'
  },
  currentStage: {
    type: String,
    enum: [
      'cutting_opening',
      'cutting_closing',
      'roundish_polishing',
      'brilliant',
      'closing',
      'cooking',
      'model_polishing',
      'opening',
      'contour'
    ]
  },
  assignedAt: Date,
  
  // Work history (Step 5, 7, 9)
  workHistory: [{
    worker: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Worker'
    },
    stage: String,
    startedAt: Date,
    completedAt: Date,
    duration: Number, // in hours
    weightBefore: Number,
    weightAfter: Number,
    qualityNotes: String,
    paymentAmount: Number
  }],
  
  // Special stone flags (Step 23, 32)
  specialFlags: {
    isRare: {
      type: Boolean,
      default: false
    },
    isExpensive: {
      type: Boolean,
      default: false
    },
    requiresCarefulHandling: {
      type: Boolean,
      default: false
    },
    hasInternalStress: {
      type: Boolean,
      default: false
    },
    customWorkflow: String
  },
  
  // Barcode data
  barcode: {
    qrCode: String,
    code128: String,
    generatedAt: {
      type: Date,
      default: Date.now
    }
  },
  
  // Timestamps
  importedAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  finishedAt: Date,
  
  // Additional metadata
  notes: String,
  qualityIssues: [{
    description: String,
    detectedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    detectedAt: {
      type: Date,
      default: Date.now
    },
    resolved: {
      type: Boolean,
      default: false
    }
  }]
}, {
  timestamps: true
})

// Color and clarity value mappings for comparison
const COLOR_VALUES = {
  'D': 1, 'E': 2, 'F': 3, 'G': 4, 'H': 5, 'I': 6, 'J': 7, 'K': 8, 'L': 9, 'M': 10, 'N-Z': 11
}

const CLARITY_VALUES = {
  'IF': 1, 'VVS1': 2, 'VVS2': 3, 'VS1': 4, 'VS2': 5, 'SI1': 6, 'SI2': 7, 'I1': 8, 'I2': 9, 'I3': 10
}

// Method to compare gemology data
stoneSchema.methods.compareGemologyData = function() {
  if (!this.gemologyData.preWork || !this.gemologyData.gia) {
    throw new Error('Both pre-work and GIA data are required for comparison')
  }

  const pre = this.gemologyData.preWork
  const post = this.gemologyData.postWork
  const gia = this.gemologyData.gia

  const results = {
    carat: { preVsGia: 'match', postVsGia: 'match', deviation: 0 },
    color: { preVsGia: 'match', postVsGia: 'match' },
    clarity: { preVsGia: 'match', postVsGia: 'match' },
    price: { preVsGia: 'match', deviation: 0 }
  }

  const alerts = []

  // Carat comparison
  const caratDeviation = Math.abs(gia.carat - pre.carat)
  results.carat.deviation = caratDeviation
  
  if (gia.carat > pre.carat) {
    results.carat.preVsGia = 'better'
    alerts.push({
      field: 'carat',
      message: 'GIA weight better than forecast',
      severity: 'success'
    })
  } else if (gia.carat < pre.carat) {
    results.carat.preVsGia = 'worse'
    alerts.push({
      field: 'carat',
      message: 'יש לערער על הנתון משקל - GIA נמוך מהצפי',
      severity: 'error'
    })
  }

  if (post) {
    if (gia.carat > post.carat) {
      results.carat.postVsGia = 'better'
    } else if (gia.carat < post.carat) {
      results.carat.postVsGia = 'worse'
    }
  }

  // Color comparison
  const preColorVal = COLOR_VALUES[pre.color]
  const giaColorVal = COLOR_VALUES[gia.color]
  
  if (giaColorVal < preColorVal) {
    results.color.preVsGia = 'better'
    alerts.push({
      field: 'color',
      message: 'נא לאשר את הממצאים - GIA color better than forecast',
      severity: 'success'
    })
  } else if (giaColorVal > preColorVal) {
    results.color.preVsGia = 'worse'
    alerts.push({
      field: 'color',
      message: 'יש לערער על הנתון צבע - GIA נמוך מהצפי',
      severity: 'error'
    })
  }

  if (post) {
    const postColorVal = COLOR_VALUES[post.color]
    if (giaColorVal < postColorVal) {
      results.color.postVsGia = 'better'
    } else if (giaColorVal > postColorVal) {
      results.color.postVsGia = 'worse'
    }
  }

  // Clarity comparison
  const preClarityVal = CLARITY_VALUES[pre.clarity]
  const giaClarityVal = CLARITY_VALUES[gia.clarity]
  
  if (giaClarityVal < preClarityVal) {
    results.clarity.preVsGia = 'better'
    alerts.push({
      field: 'clarity',
      message: 'נא לאשר את הממצאים - GIA clarity better than forecast',
      severity: 'success'
    })
  } else if (giaClarityVal > preClarityVal) {
    results.clarity.preVsGia = 'worse'
    alerts.push({
      field: 'clarity',
      message: 'יש לערער על הנתון ניקיון - GIA נמוך מהצפי',
      severity: 'error'
    })
  }

  if (post) {
    const postClarityVal = CLARITY_VALUES[post.clarity]
    if (giaClarityVal < postClarityVal) {
      results.clarity.postVsGia = 'better'
    } else if (giaClarityVal > postClarityVal) {
      results.clarity.postVsGia = 'worse'
    }
  }

  // Price comparison
  const priceDeviation = ((gia.priceEstimation - pre.priceEstimation) / pre.priceEstimation) * 100
  results.price.deviation = priceDeviation
  
  if (gia.priceEstimation > pre.priceEstimation) {
    results.price.preVsGia = 'better'
  } else if (gia.priceEstimation < pre.priceEstimation) {
    results.price.preVsGia = 'worse'
  }

  // Overall assessment
  const errorCount = alerts.filter(alert => alert.severity === 'error').length
  const successCount = alerts.filter(alert => alert.severity === 'success').length

  if (errorCount > 0) {
    this.comparison.overallAssessment = 'below_expectations'
  } else if (successCount > 0) {
    this.comparison.overallAssessment = 'exceeds_expectations'
  } else {
    this.comparison.overallAssessment = 'meets_expectations'
  }

  this.comparison.results = results
  this.comparison.alerts = alerts
  this.comparison.status = 'completed'
  
  if (errorCount > 0) {
    this.status = 'requires_approval'
  } else {
    this.status = 'comparison_completed'
  }

  return this.comparison
}

// Middleware to generate barcode when stone is created
stoneSchema.pre('save', async function(next) {
  if (this.isNew) {
    try {
      const barcodeService = (await import('./services/barcodeService.js')).default
      const barcodes = await barcodeService.generateBarcodes(this.serialNumber)
      this.barcode = {
        qrCode: barcodes.qrCode,
        code128: barcodes.code128,
        generatedAt: new Date()
      }
    } catch (error) {
      console.error('Failed to generate barcode:', error)
    }
  }
  
  // Update stone status based on gemology data
  if (this.gemologyData.preWork && this.status === 'new') {
    this.status = 'pre_work_entered'
  }
  
  if (this.gemologyData.postWork && this.status === 'pre_work_entered') {
    this.status = 'post_work_entered'
  }
  
  if (this.gemologyData.gia && this.status === 'post_work_entered') {
    this.status = 'gia_pending'
    // Auto-run comparison when all three data points are available
    if (this.gemologyData.preWork && this.gemologyData.postWork) {
      this.compareGemologyData()
    }
  }
  
  this.updatedAt = Date.now()
  next()
})

// Index for better query performance
stoneSchema.index({ serialNumber: 1 })
stoneSchema.index({ productionFile: 1 })
stoneSchema.index({ status: 1 })
stoneSchema.index({ 'comparison.status': 1 })
stoneSchema.index({ 'comparison.overallAssessment': 1 })

export default mongoose.model('Stone', stoneSchema)