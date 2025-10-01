import express from 'express'
import Notification from '../models/Notification.js'

const router = express.Router()

// Get all notifications for current user
router.get('/', async (req, res) => {
  try {
    const userId = req.user?.id || 'mock-user-id' // TODO: Replace with real auth
    const { page = 1, limit = 20, unreadOnly = false } = req.query

    const query = {
      $or: [
        { 'recipients.user': userId },
        { isGlobal: true }
      ]
    }

    if (unreadOnly === 'true') {
      query['recipients.read'] = false
    }

    const notifications = await Notification.find(query)
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)

    const total = await Notification.countDocuments(query)
    const unreadCount = await Notification.getUnreadCount(userId)

    res.json({
      notifications,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      total,
      unreadCount
    })
  } catch (error) {
    console.error('Get notifications error:', error)
    res.status(500).json({ error: 'Failed to fetch notifications' })
  }
})

// Mark notification as read
router.patch('/:id/read', async (req, res) => {
  try {
    const userId = req.user?.id || 'mock-user-id'
    const notification = await Notification.findById(req.params.id)

    if (!notification) {
      return res.status(404).json({ error: 'Notification not found' })
    }

    await notification.markAsRead(userId)

    res.json({ message: 'Notification marked as read', notification })
  } catch (error) {
    console.error('Mark notification as read error:', error)
    res.status(500).json({ error: 'Failed to mark notification as read' })
  }
})

// Mark all as read for user
router.post('/mark-all-read', async (req, res) => {
  try {
    const userId = req.user?.id || 'mock-user-id'

    await Notification.updateMany(
      { 'recipients.user': userId, 'recipients.read': false },
      { $set: { 'recipients.$.read': true, 'recipients.$.readAt': new Date() } }
    )

    res.json({ message: 'All notifications marked as read' })
  } catch (error) {
    console.error('Mark all as read error:', error)
    res.status(500).json({ error: 'Failed to mark all as read' })
  }
})

// Delete notification
router.delete('/:id', async (req, res) => {
  try {
    const userId = req.user?.id || 'mock-user-id'
    const notification = await Notification.findById(req.params.id)

    if (!notification) {
      return res.status(404).json({ error: 'Notification not found' })
    }

    // Only allow deletion if user is recipient or creator
    const isRecipient = notification.recipients.some(r => r.user.toString() === userId)
    const isCreator = notification.createdBy?.toString() === userId

    if (!isRecipient && !isCreator) {
      return res.status(403).json({ error: 'Not authorized to delete this notification' })
    }

    await notification.deleteOne()

    res.json({ message: 'Notification deleted successfully' })
  } catch (error) {
    console.error('Delete notification error:', error)
    res.status(500).json({ error: 'Failed to delete notification' })
  }
})

// Create notification (admin only)
router.post('/', async (req, res) => {
  try {
    const { type, title, message, severity, recipients, isGlobal, relatedTo, actionUrl, actionText, metadata } = req.body

    const notification = await Notification.createNotification({
      type,
      title,
      message,
      severity: severity || 'info',
      recipients: recipients?.map(userId => ({ user: userId, read: false })) || [],
      isGlobal: isGlobal || false,
      relatedTo,
      actionUrl,
      actionText,
      metadata,
      createdBy: req.user?.id
    })

    res.status(201).json({
      message: 'Notification created successfully',
      notification
    })
  } catch (error) {
    console.error('Create notification error:', error)
    res.status(500).json({ error: 'Failed to create notification' })
  }
})

// Get notification stats
router.get('/stats', async (req, res) => {
  try {
    const userId = req.user?.id || 'mock-user-id'

    const stats = await Notification.aggregate([
      {
        $match: {
          $or: [
            { 'recipients.user': mongoose.Types.ObjectId(userId) },
            { isGlobal: true }
          ]
        }
      },
      {
        $group: {
          _id: '$severity',
          count: { $sum: 1 }
        }
      }
    ])

    const unreadCount = await Notification.getUnreadCount(userId)

    res.json({
      stats,
      unreadCount,
      totalNotifications: stats.reduce((sum, item) => sum + item.count, 0)
    })
  } catch (error) {
    console.error('Get notification stats error:', error)
    res.status(500).json({ error: 'Failed to fetch notification stats' })
  }
})

export default router

