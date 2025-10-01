import mongoose from 'mongoose'

const productionFileSchema = new mongoose.Schema({
  fileNumber: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['active', 'completed', 'archived'],
    default: 'active'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
})

// Index for faster queries
productionFileSchema.index({ fileNumber: 1 })
productionFileSchema.index({ status: 1 })
productionFileSchema.index({ createdAt: -1 })

const ProductionFile = mongoose.model('ProductionFile', productionFileSchema)

export default ProductionFile

