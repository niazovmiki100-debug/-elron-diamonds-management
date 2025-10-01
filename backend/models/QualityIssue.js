
import mongoose from 'mongoose'

const qualityIssueSchema = new mongoose.Schema({
  // אבן מקושרת
  stone: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Stone',
    required: true
  },

  // סוג הפגם
  issueType: {
    type: String,
    required: true,
    enum: [
      'crack',
      'cutting_imperfection', 
      'polishing_issue',
      'weight_discrepancy',
      'internal_flaw',
      'color_issue',
      'clarity_issue',
      'shape_imperfection',
      'other'
    ]
  },

  // חומרת הפגם
  severity: {
    type: String,
    enum: ['minor', 'major', 'critical'],
    required: true
  },

  // תיאור מפורט
  description: {
    type: String,
    required: true
  },

  // שלב בו התגלה הפגם
  detectedAtStage: {
    type: String,
    required: true
  },

  // מי גילה את הפגם
  detectedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  // תמונות תיעוד
  images: [{
    url: String,
    caption: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],

  // סטטוס טיפול
  status: {
    type: String,
    enum: ['reported', 'under_review', 'approved_for_rework', 'reworked', 'rejected', 'archived'],
    default: 'reported'
  },

  // החלטת טיפול
  resolution: {
    action: {
      type: String,
      enum: ['rework', 'adjust_weight', 'change_shape', 'downgrade', 'scrap', 'other']
    },
    targetStage: String, // לאיזה שלב לחזור
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    approvedAt: Date,
    notes: String,
    cost: Number // עלות התיקון
  },

  // היסטוריית טיפול
  treatmentHistory: [{
    action: String,
    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    performedAt: {
      type: Date,
      default: Date.now
    },
    notes: String,
    result: String
  }],

  // השפעה על תשלומים
  paymentImpact: {
    workerPenalty: Number,
    companyCost: Number,
    resolved: {
      type: Boolean,
      default: false
    }
  },

  // מניעה עתידית
  preventiveActions: [{
    action: String,
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    deadline: Date,
    completed: {
      type: Boolean,
      default: false
    }
  }]
}, {
  timestamps: true
})

// Middleware לעדכון סטטוס האבן
qualityIssueSchema.post('save', async function() {
  const Stone = mongoose.model('Stone')
  
  if (this.status === 'reported') {
    await Stone.findByIdAndUpdate(this.stone, {
      status: 'requires_check',
      $push: {
        qualityIssues: {
          description: this.description,
          detectedBy: this.detectedBy,
          detectedAt: new Date()
        }
      }
    })
  }
})

// אינדקסים
qualityIssueSchema.index({ stone: 1 })
qualityIssueSchema.index({ status: 1 })
qualityIssueSchema.index({ detectedAtStage: 1 })
qualityIssueSchema.index({ severity: 1 })

export default mongoose.model('QualityIssue', qualityIssueSchema)