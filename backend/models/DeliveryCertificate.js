
import mongoose from 'mongoose'

const deliveryCertificateSchema = new mongoose.Schema({
  // מספר סידורי של תעודת המשלוח
  certificateNumber: {
    type: String,
    required: true,
    unique: true
  },

  // פועל מקבל
  worker: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Worker',
    required: true
  },

  // אבנים שנמסרו
  stones: [{
    stone: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Stone',
      required: true
    },
    weight: {
      type: Number,
      required: true
    },
    stage: {
      type: String,
      required: true
    }
  }],

  // שלב עבודה
  workStage: {
    type: String,
    required: true,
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

  // חתימות
  signatures: {
    preparedBy: {
      name: String,
      signature: String, // Base64 image
      signedAt: Date
    },
    receivedBy: {
      name: String,
      signature: String, // Base64 image from mobile
      signedAt: Date
    },
    approvedBy: {
      name: String,
      signature: String,
      signedAt: Date
    }
  },

  // סטטוס תעודה
  status: {
    type: String,
    enum: ['draft', 'sent', 'received', 'completed', 'cancelled'],
    default: 'draft'
  },

  // תאריכים
  preparedAt: {
    type: Date,
    default: Date.now
  },
  sentAt: Date,
  receivedAt: Date,
  completedAt: Date,

  // מעקב
  tracking: {
    sentVia: String, // whatsapp, email, etc
    sentTo: String, // phone number or email
    deliveryConfirmation: String // confirmation data
  },

  // הערות
  notes: String,

  // תעודת חיוב מקושרת
  invoice: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Invoice'
  }
}, {
  timestamps: true
})

// Middleware ליצירת מספר תעודה אוטומטי
deliveryCertificateSchema.pre('save', async function(next) {
  if (this.isNew) {
    const count = await mongoose.model('DeliveryCertificate').countDocuments()
    this.certificateNumber = `DC-${String(count + 1).padStart(6, '0')}`
  }
  next()
})

// Method לשליחת תעודה
deliveryCertificateSchema.methods.sendCertificate = async function(via, to) {
  this.tracking = {
    sentVia: via,
    sentTo: to,
    sentAt: new Date()
  }
  this.status = 'sent'
  await this.save()
}

// Method לחתימה דיגיטלית
deliveryCertificateSchema.methods.addSignature = async function(type, signatureData, name) {
  this.signatures[type] = {
    name: name,
    signature: signatureData,
    signedAt: new Date()
  }
  
  if (type === 'receivedBy') {
    this.status = 'received'
    this.receivedAt = new Date()
  }
  
  await this.save()
}

export default mongoose.model('DeliveryCertificate', deliveryCertificateSchema)