
import React from 'react'
import { TrendingUp, Users, Gem, AlertTriangle, Clock, CheckCircle2 } from 'lucide-react'

const ManagerDashboard = () => {
  // Mock data for dashboard
  const dashboardData = {
    overview: {
      totalStones: 1248,
      activeWorkers: 24,
      completedToday: 47,
      pendingIssues: 12
    },
    performance: {
      productionRate: 96.5,
      qualityRate: 98.2,
      onTimeDelivery: 94.7,
      reworkRate: 2.1
    },
    alerts: [
      { id: 1, type: 'warning', message: '3 אבנים עברו זמן יעד', time: 'לפני 2 שעות' },
      { id: 2, type: 'info', message: 'גיבוי יומי הושלם', time: 'לפני 4 שעות' },
      { id: 3, type: 'error', message: 'אבן #2451 סומנה כפגומה', time: 'לפני 1 שעה' }
    ],
    recentActivities: [
      { id: 1, action: 'יובאו 15 אבנים חדשות', user: 'מנהל מערכת', time: 'לפני 30 דקות' },
      { id: 2, action: 'תעודת משלוח #DC-000012 נשלחה', user: 'אוטומטי', time: 'לפני 45 דקות' },
      { id: 3, action: 'אבן #2448 הושלמה', user: 'אמיל', time: 'לפני 1 שעה' },
      { id: 4, action: 'פועל חדש נוסף למערכת', user: 'מנהל מערכת', time: 'לפני 2 שעות' }
    ]
  }

  const getAlertIcon = (type) => {
    switch (type) {
      case 'warning': return <AlertTriangle className="h-4 w-4 text-orange-500" />
      case 'error': return <AlertTriangle className="h-4 w-4 text-red-500" />
      case 'info': return <Clock className="h-4 w-4 text-blue-500" />
      default: return <CheckCircle2 className="h-4 w-4 text-green-500" />
    }
  }

  const getAlertColor = (type) => {
    switch (type) {
      case 'warning': return 'bg-orange-50 border-orange-200'
      case 'error': return 'bg-red-50 border-red-200'
      case 'info': return 'bg-blue-50 border-blue-200'
      default: return 'bg-green-50 border-green-200'
    }
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">לוח בקרה - מנהל</h1>
            <p className="text-blue-100 text-lg">
              סקירה כללית של ביצועי המערכת ותהליכי הייצור
            </p>
          </div>
          <div className="bg-white/20 p-4 rounded-xl">
            <TrendingUp className="h-12 w-12" />
          </div>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card text-center">
          <div className="flex items-center justify-center mb-3">
            <Gem className="h-8 w-8 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {dashboardData.overview.totalStones}
          </div>
          <div className="text-sm text-gray-600">אבנים פעילות</div>
        </div>

        <div className="card text-center">
          <div className="flex items-center justify-center mb-3">
            <Users className="h-8 w-8 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {dashboardData.overview.activeWorkers}
          </div>
          <div className="text-sm text-gray-600">פועלים פעילים</div>
        </div>

        <div className="card text-center">
          <div className="flex items-center justify-center mb-3">
            <CheckCircle2 className="h-8 w-8 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {dashboardData.overview.completedToday}
          </div>
          <div className="text-sm text-gray-600">הושלמו היום</div>
        </div>

        <div className="card text-center">
          <div className="flex items-center justify-center mb-3">
            <AlertTriangle className="h-8 w-8 text-orange-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {dashboardData.overview.pendingIssues}
          </div>
          <div className="text-sm text-gray-600">בעיות ממתינות</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Metrics */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">מדדי ביצוע</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-gray-700">קצב ייצור</span>
                <span className="text-sm font-bold text-green-600">{dashboardData.performance.productionRate}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-600 h-2 rounded-full" 
                  style={{ width: `${dashboardData.performance.productionRate}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-gray-700">איכות</span>
                <span className="text-sm font-bold text-blue-600">{dashboardData.performance.qualityRate}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full" 
                  style={{ width: `${dashboardData.performance.qualityRate}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-gray-700">עמידה בזמנים</span>
                <span className="text-sm font-bold text-purple-600">{dashboardData.performance.onTimeDelivery}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-purple-600 h-2 rounded-full" 
                  style={{ width: `${dashboardData.performance.onTimeDelivery}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-gray-700">חזרה לעבודה</span>
                <span className="text-sm font-bold text-orange-600">{dashboardData.performance.reworkRate}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-orange-600 h-2 rounded-full" 
                  style={{ width: `${dashboardData.performance.reworkRate}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Alerts */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">התראות אחרונות</h3>
          <div className="space-y-3">
            {dashboardData.alerts.map((alert) => (
              <div 
                key={alert.id}
                className={`p-3 rounded-lg border ${getAlertColor(alert.type)}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    {getAlertIcon(alert.type)}
                    <span className="mr-2 text-sm font-medium">{alert.message}</span>
                  </div>
                  <span className="text-xs text-gray-500">{alert.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">פעילות אחרונה</h3>
          <div className="space-y-3">
            {dashboardData.recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between py-2">
                <div>
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.user}</p>
                </div>
                <span className="text-xs text-gray-400">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">פעולות מהירות</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="p-3 bg-blue-50 rounded-lg text-blue-700 hover:bg-blue-100 transition-colors duration-200">
              <div className="font-medium text-sm">דוח ייצור</div>
              <div className="text-xs">הפק דוח יומי</div>
            </button>
            <button className="p-3 bg-green-50 rounded-lg text-green-700 hover:bg-green-100 transition-colors duration-200">
              <div className="font-medium text-sm">ניהול פועלים</div>
              <div className="text-xs">הוסף/ערוך פועלים</div>
            </button>
            <button className="p-3 bg-purple-50 rounded-lg text-purple-700 hover:bg-purple-100 transition-colors duration-200">
              <div className="font-medium text-sm">תעודות משלוח</div>
              <div className="text-xs">צור תעודה חדשה</div>
            </button>
            <button className="p-3 bg-orange-50 rounded-lg text-orange-700 hover:bg-orange-100 transition-colors duration-200">
              <div className="font-medium text-sm">ניהול איכות</div>
              <div className="text-xs">פקד איכות</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ManagerDashboard