
import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Gem, 
  Users, 
  Factory, 
  BarChart3, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle2,
  Clock,
  Database
} from 'lucide-react'

const Dashboard = () => {
  const stats = [
    {
      name: 'אבנים פעילות',
      value: '1,248',
      change: '+12%',
      changeType: 'positive',
      icon: Gem,
      color: 'bg-blue-500'
    },
    {
      name: 'פועלים פעילים',
      value: '24',
      change: '+2',
      changeType: 'positive',
      icon: Users,
      color: 'bg-green-500'
    },
    {
      name: 'תיקי ייצור',
      value: '18',
      change: '+3',
      changeType: 'positive',
      icon: Factory,
      color: 'bg-purple-500'
    },
    {
      name: 'אבנים שהסתיימו',
      value: '892',
      change: '+8%',
      changeType: 'positive',
      icon: CheckCircle2,
      color: 'bg-emerald-500'
    }
  ]

  const recentActivities = [
    { id: 1, action: 'יובאו אבנים חדשות', user: 'מנהל מערכת', time: 'לפני 5 דקות', type: 'import' },
    { id: 2, action: 'אבן #2456 הושלמה', user: 'אמיל', time: 'לפני 15 דקות', type: 'completion' },
    { id: 3, action: 'נוצר תיק ייצור חדש', user: 'מנהל מערכת', time: 'לפני 30 דקות', type: 'production' },
    { id: 4, action: 'אבן #2451 סומנה כפגומה', user: 'בודק איכות', time: 'לפני 1 שעה', type: 'issue' }
  ]

  const quickActions = [
    { name: 'ייבוא אבנים', description: 'ייבוא אבנים מקובץ אקסל', href: '/stones/import', icon: Gem, color: 'bg-blue-500' },
    { name: 'ניהול פועלים', description: 'ניהול ושיוך פועלים', href: '/workers', icon: Users, color: 'bg-green-500' },
    { name: 'סריקת ברקודים', description: 'סריקה וניהול ברקודים', href: '/barcode', icon: BarChart3, color: 'bg-purple-500' },
    { name: 'דוחות', description: 'הפקת דוחות וניתוחים', href: '/reports', icon: TrendingUp, color: 'bg-orange-500' }
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">ברוך הבא, מנהל מערכת!</h1>
            <p className="text-primary-100 text-lg">
              מערכת ניהול היהלומים של יהלומי אלרון בע״מ מוכנה לעבודה
            </p>
          </div>
          <div className="bg-white/20 p-4 rounded-xl">
            <Gem className="h-12 w-12" />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className={`text-sm mt-1 ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change}
                  </p>
                </div>
                <div className={`p-3 rounded-xl ${stat.color}`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">פעולות מהירות</h2>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action) => {
              const Icon = action.icon
              return (
                <Link
                  key={action.name}
                  to={action.href}
                  className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-primary-300 hover:bg-primary-50 transition-colors duration-200 group"
                >
                  <div className={`p-3 rounded-lg ${action.color} mb-2 group-hover:scale-110 transition-transform duration-200`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <span className="font-medium text-gray-900 text-center">{action.name}</span>
                  <span className="text-sm text-gray-500 text-center mt-1">{action.description}</span>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">פעילות אחרונה</h2>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 space-x-reverse">
                <div className={`p-2 rounded-lg ${
                  activity.type === 'import' ? 'bg-blue-100 text-blue-600' :
                  activity.type === 'completion' ? 'bg-green-100 text-green-600' :
                  activity.type === 'production' ? 'bg-purple-100 text-purple-600' :
                  'bg-red-100 text-red-600'
                }`}>
                  {activity.type === 'issue' ? (
                    <AlertTriangle className="h-4 w-4" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-500">{activity.user}</p>
                </div>
                <div className="flex items-center text-sm text-gray-400">
                  <Clock className="h-4 w-4 ml-1" />
                  {activity.time}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* System Status */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">מצב המערכת</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
            <CheckCircle2 className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="font-medium text-green-900">מערכת פעילה</p>
            <p className="text-sm text-green-600">כל השירותים זמינים</p>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
            <Database className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <p className="font-medium text-blue-900">מסד נתונים</p>
            <p className="text-sm text-blue-600">מחובר ופעיל</p>
          </div>
          <div className="text-center p-4 bg-emerald-50 rounded-lg border border-emerald-200">
            <BarChart3 className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
            <p className="font-medium text-emerald-900">גיבויים</p>
            <p className="text-sm text-emerald-600">בוצע לאחרונה</p>
          </div>
          <div className="text-center p-4 bg-amber-50 rounded-lg border border-amber-200">
            <Clock className="h-8 w-8 text-amber-600 mx-auto mb-2" />
            <p className="font-medium text-amber-900">זמן פעולה</p>
            <p className="text-sm text-amber-600">99.8% יציבות</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard