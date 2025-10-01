import React, { useState } from 'react'
import { 
  FileText, Download, Calendar, Filter, TrendingUp, Users, 
  Gem, DollarSign, Clock, AlertCircle, CheckCircle2,
  BarChart3, PieChart, Activity
} from 'lucide-react'

const ReportsCenter = () => {
  const [selectedReport, setSelectedReport] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [selectedWorker, setSelectedWorker] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [generating, setGenerating] = useState(false)

  const reportTypes = [
    {
      id: 'worker_performance',
      name: 'דוח ביצועים לפועל',
      icon: Users,
      description: 'דוח מפורט על כמות אבנים, קראטים, זמנים ותשלומים לפי פועל',
      color: 'bg-blue-500'
    },
    {
      id: 'stones_in_process',
      name: 'אבנים בתהליך',
      icon: Activity,
      description: 'רשימת כל האבנים הפעילות עם סטטוס נוכחי ומיקום',
      color: 'bg-purple-500'
    },
    {
      id: 'finished_stones',
      name: 'אבנים גמורות',
      icon: CheckCircle2,
      description: 'סיכום אבנים שהשלימו תהליך ייצור',
      color: 'bg-green-500'
    },
    {
      id: 'quality_issues',
      name: 'דוח איכות ופגמים',
      icon: AlertCircle,
      description: 'אבנים שסומנו כפגומות או דורשות תיקון',
      color: 'bg-red-500'
    },
    {
      id: 'payments',
      name: 'זיכויים ותשלומים',
      icon: DollarSign,
      description: 'סיכום תשלומים לפי פועל או תקופה',
      color: 'bg-yellow-500'
    },
    {
      id: 'production_time',
      name: 'זמני ייצור',
      icon: Clock,
      description: 'ניתוח זמני עבודה ממוצעים לפי שלב',
      color: 'bg-indigo-500'
    },
    {
      id: 'work_history',
      name: 'היסטוריית עבודה',
      icon: FileText,
      description: 'לוג מלא של כל הפעולות שבוצעו על אבנים',
      color: 'bg-cyan-500'
    },
    {
      id: 'analytics',
      name: 'דוח אנליטי משולב',
      icon: BarChart3,
      description: 'תובנות עסקיות, גרפים וסטטיסטיקות מתקדמות',
      color: 'bg-pink-500'
    }
  ]

  const handleGenerateReport = async () => {
    if (!selectedReport) {
      alert('נא לבחור סוג דוח')
      return
    }

    setGenerating(true)

    try {
      // Build query parameters
      const params = new URLSearchParams()
      if (dateFrom) params.append('dateFrom', dateFrom)
      if (dateTo) params.append('dateTo', dateTo)
      if (selectedWorker) params.append('workerId', selectedWorker)
      if (selectedStatus) params.append('status', selectedStatus)

      const response = await fetch(`/api/reports/${selectedReport}?${params}`)
      
      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${selectedReport}_${new Date().toISOString().split('T')[0]}.pdf`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        window.URL.revokeObjectURL(url)
        
        alert('✅ הדוח הופק בהצלחה!')
      } else {
        alert('❌ שגיאה בהפקת הדוח')
      }
    } catch (error) {
      console.error('Error generating report:', error)
      alert('❌ שגיאה בחיבור לשרת')
    } finally {
      setGenerating(false)
    }
  }

  const mockWorkers = [
    'אריק', 'ישראל', 'אבנר', 'אמיל', 'רמי', 
    'ניר', 'סימון', 'גבי', 'אהרון', 'בוריס'
  ]

  const statuses = [
    { value: 'new', label: 'חדש' },
    { value: 'in_production', label: 'בייצור' },
    { value: 'assigned_to_worker', label: 'הוקצה לפועל' },
    { value: 'returned_from_worker', label: 'הוחזר מפועל' },
    { value: 'finished', label: 'סיים' },
    { value: 'rework_needed', label: 'דרוש תיקון' }
  ]

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">מרכז דוחות</h1>
            <p className="text-gray-600">הפק דוחות מפורטים ומותאמים אישית</p>
          </div>
          <TrendingUp className="h-12 w-12 text-primary-500" />
        </div>

        {/* Report Type Selection */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">בחר סוג דוח</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {reportTypes.map((report) => {
              const Icon = report.icon
              return (
                <div
                  key={report.id}
                  onClick={() => setSelectedReport(report.id)}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    selectedReport === report.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-primary-300'
                  }`}
                >
                  <div className="flex items-start space-x-3 space-x-reverse">
                    <div className={`p-2 rounded-lg ${report.color} bg-opacity-10`}>
                      <Icon className={`h-5 w-5 ${report.color.replace('bg-', 'text-')}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 text-sm">{report.name}</h3>
                      <p className="text-xs text-gray-600 mt-1">{report.description}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Filters */}
        {selectedReport && (
          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <div className="flex items-center mb-4">
              <Filter className="h-5 w-5 text-gray-600 ml-2" />
              <h3 className="font-semibold text-gray-900">סינון נתונים</h3>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Date From */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="h-4 w-4 inline ml-1" />
                  מתאריך
                </label>
                <input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="input-field"
                />
              </div>

              {/* Date To */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="h-4 w-4 inline ml-1" />
                  עד תאריך
                </label>
                <input
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="input-field"
                />
              </div>

              {/* Worker Filter (if applicable) */}
              {['worker_performance', 'payments', 'work_history'].includes(selectedReport) && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Users className="h-4 w-4 inline ml-1" />
                    פועל
                  </label>
                  <select
                    value={selectedWorker}
                    onChange={(e) => setSelectedWorker(e.target.value)}
                    className="input-field"
                  >
                    <option value="">כל הפועלים</option>
                    {mockWorkers.map((worker, index) => (
                      <option key={index} value={`worker-${index}`}>{worker}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Status Filter */}
              {['stones_in_process', 'work_history'].includes(selectedReport) && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Activity className="h-4 w-4 inline ml-1" />
                    סטטוס
                  </label>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="input-field"
                  >
                    <option value="">כל הסטטוסים</option>
                    {statuses.map((status) => (
                      <option key={status.value} value={status.value}>{status.label}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Generate Button */}
        <div className="flex items-center justify-between pt-6 border-t border-gray-200">
          <div className="text-sm text-gray-600">
            {selectedReport ? (
              <>הדוח יופק בפורמט PDF ויהיה זמין להורדה</>
            ) : (
              <>בחר סוג דוח כדי להתחיל</>
            )}
          </div>
          <button
            onClick={handleGenerateReport}
            disabled={!selectedReport || generating}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {generating ? (
              <>
                <Clock className="h-4 w-4 ml-1 animate-spin" />
                מפיק דוח...
              </>
            ) : (
              <>
                <Download className="h-4 w-4 ml-1" />
                הפק דוח
              </>
            )}
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">אבנים פעילות</p>
              <p className="text-2xl font-bold text-gray-900">243</p>
            </div>
            <Gem className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">פועלים פעילים</p>
              <p className="text-2xl font-bold text-gray-900">12</p>
            </div>
            <Users className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">זמן ייצור ממוצע</p>
              <p className="text-2xl font-bold text-gray-900">18ש</p>
            </div>
            <Clock className="h-8 w-8 text-purple-500" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">תשלומים החודש</p>
              <p className="text-2xl font-bold text-gray-900">₪45K</p>
            </div>
            <DollarSign className="h-8 w-8 text-yellow-500" />
          </div>
        </div>
      </div>

      {/* Recent Reports */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">דוחות אחרונים</h2>
        <div className="space-y-3">
          {[
            { name: 'דוח ביצועים פועלים - ינואר 2025', date: '2025-01-15', size: '245 KB' },
            { name: 'אבנים בתהליך - שבועי', date: '2025-01-10', size: '128 KB' },
            { name: 'דוח תשלומים - דצמבר 2024', date: '2024-12-31', size: '312 KB' }
          ].map((report, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center space-x-3 space-x-reverse">
                <FileText className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">{report.name}</p>
                  <p className="text-sm text-gray-500">{report.date} • {report.size}</p>
                </div>
              </div>
              <button className="text-primary-600 hover:text-primary-700">
                <Download className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ReportsCenter

