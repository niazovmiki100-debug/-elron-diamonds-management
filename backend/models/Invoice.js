
import mongoose from 'mongoose'

const invoiceSchema = new mongoose.Schema({
  // מספר סידורי של תעודת החיוב
  invoiceNumber: {
    type: String,
    required: true,
    unique: true
  },

  // קישור לתעודת משלוח
  deliveryCertificate: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'DeliveryCertificate',
    required: true
  },

  // פועל
  worker: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Worker',
    required: true
  },

  // פריטי חיוב
  items: [{
    description: String,
    stone: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Stone'
    },
    weight: Number,
    rate: Number,
    amount: Number,
    stage: String
  }],

  // סיכום תשלום
  paymentSummary: {
    subtotal: {
      type: Number,
      required: true
    },
    tax: {
      type: Number,
      default: 0
    },
    total: {
      type: Number,
      required: true
    },
    currency: {
      type: String,
      default: 'ILS'
    }
  },

  // סטטוס תשלום
  paymentStatus: {
    type: String,
    enum: ['pending', 'approved', 'paid', 'cancelled'],
    default: 'pending'
  },

  // תאריכים
  invoiceDate: {
    type: Date,
    default: Date.now
  },
  dueDate: Date,
  paidAt: Date,

  // אישורים
  approvals: [{
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    approvedAt: {
      type: Date,
      default: Date.now
    },
    notes: String
  }],

  // היסטוריית תשלומים
  paymentHistory: [{
    amount: Number,
    paymentDate: Date,
    method: String,
    reference: String,
    recordedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }]
}, {
  timestamps: true
})

// Middleware לחישוב אוטומטי
invoiceSchema.pre('save', function(next) {
  // חישוב סכומים
  this.items.forEach(item => {
    if (item.weight && item.rate) {
      item.amount = item.weight * item.rate
    }
  })

  // חישוב סיכום
  const subtotal = this.items.reduce((sum, item) => sum + (item.amount || 0), 0)
  this.paymentSummary.subtotal = subtotal
  this.paymentSummary.total = subtotal + (this.paymentSummary.tax || 0)

  next()
})

// Middleware ליצירת מספר תעודה אוטומטי
invoiceSchema.pre('save', async function(next) {
  if (this.isNew) {
    const count = await mongoose.model('Invoice').countDocuments()
    this.invoiceNumber = `INV-${String(count + 1).padStart(6, '0')}`
  }
  next()
})

export default mongoose.model('Invoice', invoiceSchema)