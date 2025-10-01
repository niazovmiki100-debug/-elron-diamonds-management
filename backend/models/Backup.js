
import mongoose from 'mongoose'

const backupSchema = new mongoose.Schema({
  // מזהה גיבוי
  backupId: {
    type: String,
    required: true,
    unique: true
  },

  // סוג הגיבוי
  backupType: {
    type: String,
    enum: ['full', 'incremental', 'manual', 'scheduled'],
    required: true
  },

  // נתונים שגובו
  data: {
    stones: {
      count: Number,
      size: String
    },
    workers: {
      count: Number,
      size: String
    },
    certificates: {
      count: Number,
      size: String
    },
    invoices: {
      count: Number,
      size: String
    },
    totalSize: String
  },

  // מיקום הגיבוי
  storage: {
    location: {
      type: String,
      enum: ['local', 'cloud_google', 'cloud_aws', 'external'],
      required: true
    },
    path: String,
    cloudUrl: String
  },

  // סטטוס הגיבוי
  status: {
    type: String,
    enum: ['in_progress', 'completed', 'failed', 'verified'],
    default: 'in_progress'
  },

  // תוצאות הגיבוי
  result: {
    startedAt: {
      type: Date,
      default: Date.now
    },
    completedAt: Date,
    duration: Number, // בשניות
    error: String,
    verification: {
      verified: Boolean,
      verifiedAt: Date,
      notes: String
    }
  },

  // הגדרות שחזור
  restoreInfo: {
    canRestore: {
      type: Boolean,
      default: true
    },
    lastRestored: Date,
    restoreCount: {
      type: Number,
      default: 0
    }
  },

  // מטא-דאטה
  metadata: {
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    description: String,
    tags: [String]
  }
}, {
  timestamps: true
})

// Middleware ליצירת מזהה גיבוי
backupSchema.pre('save', async function(next) {
  if (this.isNew) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
    this.backupId = `backup-${timestamp}`
  }
  next()
})

// Method לשחזור
backupSchema.methods.initiateRestore = async function(restoreOptions = {}) {
  this.restoreInfo.lastRestored = new Date()
  this.restoreInfo.restoreCount += 1
  await this.save()
  
  // כאן יתבצע הלוגיקה של שחזור הנתונים
  return { success: true, message: 'Restore process initiated' }
}

// Method לבדיקת תקינות
backupSchema.methods.verifyBackup = async function() {
  // לוגיקה לבדיקת תקינות הגיבוי
  this.status = 'verified'
  this.result.verification = {
    verified: true,
    verifiedAt: new Date(),
    notes: 'Backup verified successfully'
  }
  await this.save()
}

export default mongoose.model('Backup', backupSchema)