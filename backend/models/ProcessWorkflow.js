
import mongoose from 'mongoose'

const processStageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  code: {
    type: String,
    required: true,
    unique: true
  },
  description: String,
  expectedDuration: {
    type: Number, // בשעות
    required: true
  },
  allowedShapes: [{
    type: String,
    enum: ['Round', 'Princess', 'Emerald', 'Oval', 'Cushion', 'Radiant', 'Pear', 'Marquise', 'Other']
  }],
  requiredCertifications: [String],
  autoActions: [{
    type: String,
    enum: ['update_status', 'send_notification', 'create_certificate', 'assign_worker']
  }],
  nextStages: [{
    stage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ProcessStage'
    },
    conditions: mongoose.Schema.Types.Mixed
  }]
}, {
  timestamps: true
})

const processWorkflowSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: String,
  stages: [{
    stage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ProcessStage'
    },
    order: Number,
    isOptional: {
      type: Boolean,
      default: false
    }
  }],
  shape: {
    type: String,
    required: true,
    enum: ['Round', 'Princess', 'Emerald', 'Oval', 'Cushion', 'Radiant', 'Pear', 'Marquise', 'Other']
  },
  isActive: {
    type: Boolean,
    default: true
  },
  performanceMetrics: {
    averageCompletionTime: Number,
    successRate: Number,
    reworkRate: Number
  },
  version: {
    type: Number,
    default: 1
  },
  changes: [{
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    changedAt: {
      type: Date,
      default: Date.now
    },
    description: String,
    previousVersion: mongoose.Schema.Types.Mixed
  }]
}, {
  timestamps: true
})

// Middleware לשמירת גרסה קודמת לפני שינוי
processWorkflowSchema.pre('save', function(next) {
  if (this.isModified('stages') && !this.isNew) {
    this.changes.push({
      changedBy: this._updatedBy, // צריך להיות מוגדר מה-context
      description: 'Process workflow updated',
      previousVersion: {
        stages: this.stages,
        version: this.version
      }
    })
    this.version += 1
  }
  next()
})

export const ProcessStage = mongoose.model('ProcessStage', processStageSchema)
export default mongoose.model('ProcessWorkflow', processWorkflowSchema)