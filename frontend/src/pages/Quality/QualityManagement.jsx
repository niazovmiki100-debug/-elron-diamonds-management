
import React, { useState } from 'react'
import { AlertTriangle, CheckCircle2, Clock, Filter, Download } from 'lucide-react'

const QualityManagement = () => {
  const [selectedIssue, setSelectedIssue] = useState(null)
  const [filters, setFilters] = useState({
    status: '',
    severity: '',
    stage: ''
  })

  // Mock data
  const qualityIssues = [
    {
      id: 1,
      stone: {
        serialNumber: 'DIAM-001',
        shape: 'Round',
        currentWeight: 1.25
      },
      issueType: 'crack',
      severity: 'major',
      description: 'סדק קטן בקצה האבן',
      detectedAtStage: 'cutting_opening',
      detectedBy: 'בודק איכות',
      status: 'reported',
      createdAt: '2024-01-15T14:30:00',
      images: [],
      resolution: {
        action: 'rework',
        targetStage: 'cutting_opening',
        notes: 'לחזור לשלב חיתוך'
      }
    },
    {
      id: 2,
      stone: {
        serialNumber: 'DIAM-002',
        shape: 'Oval',
        currentWeight: 2.10
      },
      issueType: 'polishing_issue',
      severity: 'minor',
      description: 'ליטוש לא אחיד בצד אחד',
      detectedAtStage: 'roundish_polishing',
      detectedBy: 'מנהל עבודה',
      status: 'approved_for_rework',
      createdAt: '2024-01-14T11:15:00',
      images: [],
      resolution: {
        action: 'rework',
        targetStage: 'roundish_polishing',
        notes: 'לתקן ליטוש'
      }
    },
    {
      id: 3,
      stone: {
        serialNumber: 'DIAM-003',
        shape: 'Princess',
        currentWeight: 0.75
      },
      issueType: 'weight_discrepancy',
      severity: 'critical',
      description: 'משקל סופי נמוך מדי מהמתוכנן',
      detectedAtStage: 'final_check',
      detectedBy: 'גמולוג',
      status: 'under_review',
      createdAt: '2024-01-13T16:45:00',
      images: [],
      resolution: {}
    }
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'reported':
        return <AlertTriangle className="h-4 w-4 text-orange-500" />
      case 'under_review':
        return <Clock className="h-4 w-4 text-blue-500" />
      case 'approved_for_rework':
        return <CheckCircle2 className="h-4 w-4 text-yellow-500" />
      case 'reworked':
        return <CheckCircle2 className="h-4 w-4 text-green-500" />
      default:
        return <AlertTriangle className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'reported': return 'bg-orange-100 text-orange-800'
      case 'under_review': return 'bg-blue-100 text-blue-800'
      case 'approved_for_rework': return 'bg-yellow-100 text-yellow-800'
      case 'reworked': return 'bg-green-100 text-green-800'
      case 'rejected': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'minor': return 'text-green-600 bg-green-50'
      case 'major': return 'text-orange-600 bg-orange-50'
      case 'critical': return 'text-red-600 bg-red-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'reported': return 'דווח'
      case 'under_review': return 'בבדיקה'
      case 'approved_for_rework': return 'אושר לתיקון'
      case 'reworked': return 'תוקן'
      case 'rejected': return 'נדחה'
      default: return status
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">ניהול איכות ופגמים</h1>
            <p className="text-gray-600">זיהוי, תיעוד וטיפול באבנים פגומות</p>
          </div>
          <button className="btn-primary">
            <Download className="h-4 w-4 ml-1" />
            דוח איכות
          </button>
        </div>
      </div>

      {/* Quality Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card text-center">
          <div className="text-2xl font-bold text-gray-900 mb-1">{qualityIssues.length}</div>
          <div className="text-sm text-gray-600">פגמים מדווחים</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-900 mb-1">76%</div>
          <div className="text-sm text-green-600">אחוז תיקון</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-orange-900 mb-1">2.1%</div>
          <div className="text-sm text-orange-600">פגמים קריטיים</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-900 mb-1">4.3</div>
          <div className="text-sm text-blue-600">ימים לתיקון ממוצע</div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex items-center space-x-4 space-x-reverse">
          <div className="flex-1 grid grid-cols-3 gap-4">
            <select 
              value={filters.status}
              onChange={(e) => setFilters({...filters, status: e.target.value})}
              className="input-field"
            >
              <option value="">כל הסטטוסים</option>
              <option value="reported">דווח</option>
              <option value="under_review">בבדיקה</option>
              <option value="approved_for_rework">אושר לתיקון</option>
              <option value="reworked">תוקן</option>
            </select>
            <select 
              value={filters.severity}
              onChange={(e) => setFilters({...filters, severity: e.target.value})}
              className="input-field"
            >
              <option value="">כל רמות החומרה</option>
              <option value="minor">קל</option>
              <option value="major">בינוני</option>
              <option value="critical">קריטי</option>
            </select>
            <select 
              value={filters.stage}
              onChange={(e) => setFilters({...filters, stage: e.target.value})}
              className="input-field"
            >
              <option value="">כל השלבים</option>
              <option value="cutting_opening">חיתוך פתיחה</option>
              <option value="cutting_closing">חיתוך סגירה</option>
              <option value="polishing">ליטוש</option>
              <option value="final_check">בדיקה סופית</option>
            </select>
          </div>
          <button className="btn-secondary">
            <Filter className="h-4 w-4 ml-1" />
            סנן
          </button>
        </div>
      </div>

      {/* Issues List */}
      <div className="space-y-4">
        {qualityIssues.map((issue) => (
          <div 
            key={issue.id} 
            className="card hover:shadow-md transition-shadow duration-200 cursor-pointer"
            onClick={() => setSelectedIssue(issue)}
          >
            <div className="flex items-center justify-between">
              {/* Issue Info */}
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className={`p-3 rounded-lg ${getSeverityColor(issue.severity)}`}>
                  <AlertTriangle className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {issue.stone.serialNumber} - {issue.issueType}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {issue.description} • {issue.detectedAtStage} • {issue.detectedBy}
                  </p>
                </div>
              </div>

              {/* Status and Actions */}
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(issue.status)}`}>
                  {getStatusIcon(issue.status)}
                  <span className="mr-1">{getStatusText(issue.status)}</span>
                </div>

                <div className="text-right">
                  <div className="text-sm text-gray-900">{issue.stone.shape}</div>
                  <div className="text-sm text-gray-600">{issue.stone.currentWeight} CT</div>
                </div>
              </div>
            </div>

            {/* Resolution Info */}
            {issue.resolution.action && (
              <div className="mt-3 pt-3 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">החלטת טיפול:</span>
                  <span className="font-medium">
                    {issue.resolution.action === 'rework' ? 'חזרה לעבודה' : 
                     issue.resolution.action === 'adjust_weight' ? 'התאמת משקל' :
                     issue.resolution.action === 'downgrade' ? 'ירידת דרגה' : 'אחר'}
                  </span>
                  <span className="text-gray-600">לשלב:</span>
                  <span className="font-medium">{issue.resolution.targetStage}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Issue Details Modal */}
      {selectedIssue && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    פרטי פגם - {selectedIssue.stone.serialNumber}
                  </h3>
                  <p className="text-sm text-gray-600">ניהול וטיפול בפגם איכות</p>
                </div>
                <button 
                  onClick={() => setSelectedIssue(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 gap-8">
                {/* Left Column - Issue Details */}
                <div className="space-y-6">
                  {/* Stone Information */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">פרטי אבן</h4>
                    <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">מספר סידורי:</span>
                        <span className="font-medium">{selectedIssue.stone.serialNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">צורה:</span>
                        <span className="font-medium">{selectedIssue.stone.shape}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">משקל:</span>
                        <span className="font-medium">{selectedIssue.stone.currentWeight} CT</span>
                      </div>
                    </div>
                  </div>

                  {/* Issue Details */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">פרטי הפגם</h4>
                    <div className="bg-red-50 rounded-lg p-4 space-y-3">
                      <div className="flex justify-between">
                        <span className="text-red-700">סוג פגם:</span>
                        <span className="font-medium text-red-900">{selectedIssue.issueType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-red-700">חומרה:</span>
                        <span className={`font-medium px-2 py-1 rounded ${getSeverityColor(selectedIssue.severity)}`}>
                          {selectedIssue.severity}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-red-700">שלב גילוי:</span>
                        <span className="font-medium text-red-900">{selectedIssue.detectedAtStage}</span>
                      </div>
                      <div>
                        <span className="text-red-700 block mb-1">תיאור:</span>
                        <p className="text-red-900">{selectedIssue.description}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Resolution */}
                <div className="space-y-6">
                  {/* Current Status */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">סטטוס נוכחי</h4>
                    <div className={`p-4 rounded-lg ${getStatusColor(selectedIssue.status)}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          {getStatusIcon(selectedIssue.status)}
                          <span className="mr-2 font-medium">{getStatusText(selectedIssue.status)}</span>
                        </div>
                        <div className="text-sm">
                          {new Date(selectedIssue.createdAt).toLocaleDateString('he-IL')}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Resolution Actions */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">פעולות טיפול</h4>
                    <div className="space-y-3">
                      <select className="input-field w-full">
                        <option value="">בחר פעולת טיפול</option>
                        <option value="rework">חזרה לשלב עבודה</option>
                        <option value="adjust_weight">התאמת משקל</option>
                        <option value="change_shape">שינוי צורה</option>
                        <option value="downgrade">ירידת דרגה</option>
                        <option value="scrap">גרוטאות</option>
                      </select>
                      
                      <select className="input-field w-full">
                        <option value="">בחר שלב יעד</option>
                        <option value="cutting_opening">חיתוך פתיחה</option>
                        <option value="cutting_closing">חיתוך סגירה</option>
                        <option value="roundish_polishing">ליטוש רונדיס</option>
                        <option value="brilliant">ברלאנד</option>
                      </select>

                      <textarea 
                        className="input-field w-full"
                        placeholder="הערות לטיפול..."
                        rows="3"
                      />

                      <button className="btn-primary w-full">
                        אישור טיפול
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-6 border-t border-gray-200 flex space-x-3 space-x-reverse">
                <button className="btn-primary flex-1">
                  שמור שינויים
                </button>
                <button className="btn-secondary flex-1">
                  <Download className="h-4 w-4 ml-1" />
                  דוח פגם
                </button>
                <button 
                  onClick={() => setSelectedIssue(null)}
                  className="btn-secondary flex-1"
                >
                  סגור
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default QualityManagement