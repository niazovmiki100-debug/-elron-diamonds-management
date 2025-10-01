
import mongoose from 'mongoose'

const workerSchema = new mongoose.Schema({
  // פרטים אישיים
  personalInfo: {
    firstName: {
      type: String,
      required: true,
      trim: true
    },
    lastName: {
      type: String,
      required: true,
      trim: true
    },
    phone: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      trim: true,
      lowercase: true
    },
    role: {
      type: String,
      enum: ['locksmith', 'cutter', 'polisher', 'quality_checker', 'manager'],
      required: true
    },
    address: {
      street: String,
      city: String,
      zipCode: String
    }
  },

  // הסכם עבודה ותשלומים
  workAgreement: {
    paymentType: {
      type: String,
      enum: ['per_carat', 'per_stone', 'hourly', 'monthly'],
      required: true
    },
    baseRate: {
      type: Number,
      required: true
    },
    specialRates: {
      cutting: Number,
      polishing: Number,
      brilliant: Number,
      closing: Number,
      cooking: Number
    },
    currency: {
      type: String,
      default: 'ILS'
    },
    startDate: {
      type: Date,
      default: Date.now
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },

  // הסמכות ויכולות
  certifications: {
    internalStress: {
      type: Boolean,
      default: false
    },
    specialStones: {
      type: Boolean,
      default: false
    },
    complexShapes: {
      type: Boolean,
      default: false
    },
    allowedStages: [{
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
    }]
  },

  // סטטיסטיקות וביצועים
  performance: {
    totalStonesProcessed: {
      type: Number,
      default: 0
    },
    totalCaratsProcessed: {
      type: Number,
      default: 0
    },
    averageCompletionTime: Number, // בשעות
    qualityRating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },
    reworkRate: {
      type: Number,
      default: 0
    }
  },

  // הרשאות גישה למערכת
  systemAccess: {
    username: {
      type: String,
      trim: true,
      sparse: true
    },
    password: String,
    lastLogin: Date,
    accessLevel: {
      type: String,
      enum: ['worker', 'supervisor', 'manager', 'admin'],
      default: 'worker'
    },
    isActive: {
      type: Boolean,
      default: true
    }
  }
}, {
  timestamps: true
})

// Middleware לעדכון סטטיסטיקות
workerSchema.methods.updatePerformanceStats = async function() {
  const Stone = mongoose.model('Stone')
  
  const stats = await Stone.aggregate([
    {
      $match: {
        assignedWorker: this._id,
        status: { $in: ['finished', 'returned_from_worker'] }
      }
    },
    {
      $group: {
        _id: null,
        totalStones: { $sum: 1 },
        totalCarats: { $sum: '$currentWeight' },
        avgCompletionTime: { $avg: '$processingTime' }
      }
    }
  ])

  if (stats.length > 0) {
    this.performance.totalStonesProcessed = stats[0].totalStones
    this.performance.totalCaratsProcessed = stats[0].totalCarats
    this.performance.averageCompletionTime = stats[0].avgCompletionTime
  }

  await this.save()
}

// אינדקסים
workerSchema.index({ 'personalInfo.phone': 1 }, { unique: true, sparse: true })
workerSchema.index({ 'systemAccess.username': 1 }, { unique: true, sparse: true })
workerSchema.index({ 'personalInfo.role': 1 })
workerSchema.index({ 'workAgreement.isActive': 1 })

export default mongoose.model('Worker', workerSchema)