import mongoose from 'mongoose'

const productionFileSchema = new mongoose.Schema({
  fileNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  customerName: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['active', 'paused', 'completed', 'archived'],
    default: 'active'
  },
  expectedStones: {
    type: Number,
    default: 0
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  completedAt: Date,
  archivedAt: Date,
  finalNotes: String
}, {
  timestamps: true
})

// Index for faster queries
productionFileSchema.index({ fileNumber: 1 })
productionFileSchema.index({ status: 1 })
productionFileSchema.index({ createdAt: -1 })

const ProductionFile = mongoose.model('ProductionFile', productionFileSchema)

export default ProductionFile

