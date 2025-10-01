import mongoose from 'mongoose'

const notificationSchema = new mongoose.Schema({
  // סוג ההתראה
  type: {
    type: String,
    enum: [
      'stone_status_changed',
      'stone_returned',
      'stone_delayed',
      'delivery_certificate_created',
      'payment_approved',
      'quality_issue',
      'backup_completed',
      'backup_failed',
      'report_generated',
      'stone_assigned',
      'critical_alert',
      'system_notification'
    ],
    required: true
  },

  // כותרת ההתראה
  title: {
    type: String,
    required: true
  },

  // תוכן ההתראה
  message: {
    type: String,
    required: true
  },

  // חומרת ההתראה
  severity: {
    type: String,
    enum: ['info', 'success', 'warning', 'error', 'critical'],
    default: 'info'
  },

  // מקבלי ההתראה
  recipients: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    read: {
      type: Boolean,
      default: false
    },
    readAt: Date
  }],

  // התראה גלובלית (לכל המשתמשים)
  isGlobal: {
    type: Boolean,
    default: false
  },

  // הפניה לאובייקט קשור
  relatedTo: {
    model: String, // 'Stone', 'Worker', 'DeliveryCertificate', etc.
    id: mongoose.Schema.Types.ObjectId
  },

  // פרטים נוספים (JSON)
  metadata: mongoose.Schema.Types.Mixed,

  // יוצר ההתראה
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },

  // פעולה מומלצת
  actionUrl: String,
  actionText: String,

  // תוקף ההתראה
  expiresAt: Date,

  // האם נשלחה באמצעי חיצוני
  externalDelivery: {
    whatsapp: {
      sent: Boolean,
      sentAt: Date,
      to: String
    },
    email: {
      sent: Boolean,
      sentAt: Date,
      to: String
    }
  }
}, {
  timestamps: true
})

// Indexes for better performance
notificationSchema.index({ 'recipients.user': 1, 'recipients.read': 1 })
notificationSchema.index({ type: 1, createdAt: -1 })
notificationSchema.index({ isGlobal: 1 })
notificationSchema.index({ severity: 1 })
notificationSchema.index({ expiresAt: 1 })

// Method to mark as read for a specific user
notificationSchema.methods.markAsRead = async function(userId) {
  const recipient = this.recipients.find(r => r.user.toString() === userId.toString())
  if (recipient) {
    recipient.read = true
    recipient.readAt = new Date()
    await this.save()
  }
}

// Static method to create notification
notificationSchema.statics.createNotification = async function(data) {
  const notification = new this(data)
  await notification.save()
  
  // TODO: Emit socket event here
  // io.emit('new_notification', notification)
  
  return notification
}

// Static method to get unread count for user
notificationSchema.statics.getUnreadCount = async function(userId) {
  const count = await this.countDocuments({
    $or: [
      { 'recipients.user': userId, 'recipients.read': false },
      { isGlobal: true, createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } }
    ]
  })
  return count
}

// Auto-delete expired notifications
notificationSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 })

const Notification = mongoose.model('Notification', notificationSchema)

export default Notification

