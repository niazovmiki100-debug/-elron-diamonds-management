
import mongoose from 'mongoose'

const dashboardWidgetSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['chart', 'metric', 'table', 'list'],
    required: true
  },
  dataSource: {
    type: String,
    required: true
  },
  filters: mongoose.Schema.Types.Mixed,
  position: {
    x: Number,
    y: Number,
    w: Number,
    h: Number
  },
  refreshInterval: {
    type: Number,
    default: 300000 // 5 דקות
  },
  isVisible: {
    type: Boolean,
    default: true
  }
})

const dashboardSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: String,
  widgets: [dashboardWidgetSchema],
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isShared: {
    type: Boolean,
    default: false
  },
  sharedWith: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    permission: {
      type: String,
      enum: ['view', 'edit'],
      default: 'view'
    }
  }],
  layout: {
    type: String,
    enum: ['grid', 'freeform'],
    default: 'grid'
  }
}, {
  timestamps: true
})

// Method לקבלת נתונים עדכניים
dashboardSchema.methods.getWidgetData = async function(widgetId) {
  const widget = this.widgets.id(widgetId)
  if (!widget) return null

  // כאן תהיה הלוגיקה לקבלת נתונים ממקורות שונים
  switch (widget.dataSource) {
    case 'stones_status':
      return await getStonesStatusData(widget.filters)
    case 'worker_performance':
      return await getWorkerPerformanceData(widget.filters)
    case 'production_metrics':
      return await getProductionMetricsData(widget.filters)
    case 'quality_issues':
      return await getQualityIssuesData(widget.filters)
    default:
      return null
  }
}

// פונקציות עזר (ייושמו בשירות נפרד)
async function getStonesStatusData(filters) {
  const Stone = mongoose.model('Stone')
  const statusCounts = await Stone.aggregate([
    { $match: filters || {} },
    { $group: { _id: '$status', count: { $sum: 1 } } }
  ])
  return statusCounts
}

async function getWorkerPerformanceData(filters) {
  const Worker = mongoose.model('Worker')
  return await Worker.find(filters || {})
    .select('personalInfo performance workAgreement')
    .limit(10)
}

async function getProductionMetricsData(filters) {
  const Stone = mongoose.model('Stone')
  const metrics = await Stone.aggregate([
    { $match: filters || {} },
    {
      $group: {
        _id: null,
        totalStones: { $sum: 1 },
        totalCarats: { $sum: '$currentWeight' },
        avgProcessingTime: { $avg: '$processingTime' }
      }
    }
  ])
  return metrics[0] || {}
}

async function getQualityIssuesData(filters) {
  const QualityIssue = mongoose.model('QualityIssue')
  return await QualityIssue.find(filters || {})
    .populate('stone detectedBy')
    .sort({ createdAt: -1 })
    .limit(10)
}

export default mongoose.model('Dashboard', dashboardSchema)