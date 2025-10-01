import React, { useState } from 'react'
import { AlertTriangle, ArrowLeft, CheckCircle2, Clock, FileText, User } from 'lucide-react'

const ReworkManagement = () => {
  const [selectedStone, setSelectedStone] = useState(null)
  const [reworkReason, setReworkReason] = useState('')
  const [returnToStage, setReturnToStage] = useState('')
  const [notes, setNotes] = useState('')

  // Mock data
  const stonesNeedingRework = [
    {
      id: 1,
      serialNumber: 'DIAM-1234',
      currentStage: 'brilliant',
      issue: 'חיתוך לא מדויק',
      detectedBy: 'אריק',
      detectedAt: '2025-01-15',
      weight: 1.25
    },
    {
      id: 2,
      serialNumber: 'DIAM-5678',
      currentStage: 'closing',
      issue: 'סימטריה לא תקינה',
      detectedBy: 'ישראל',
      detectedAt: '2025-01-14',
      weight: 0.98
    }
  ]

  const stages = [
    { value: 'cutting_opening', label: 'חיתוך פתיחה' },
    { value: 'cutting_closing', label: 'חיתוך סגירה' },
    { value: 'roundish_polishing', label: 'ליטוש רונדיס' },
    { value: 'brilliant', label: 'ברליאנט' },
    { value: 'closing', label: 'סגירה' },
    { value: 'cooking', label: 'בישול' }
  ]

  const reworkReasons = [
    'חיתוך לא מדויק',
    'סימטריה לא תקינה',
    'פגם בליטוש',
    'משקל לא עומד ביעד',
    'בעיית איכות כללית',
    'דרישת לקוח',
    'אחר'
  ]

  const handleSubmitRework = async () => {
    if (!selectedStone || !returnToStage || !reworkReason) {
      alert('נא למלא את כל השדות הנדרשים')
      return
    }

    // API call here
    alert(`✅ האבן ${selectedStone.serialNumber} הוחזרה לתיקון בשלב ${returnToStage}`)
    setSelectedStone(null)
    setReworkReason('')
    setReturnToStage('')
    setNotes('')
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">ניהול חזרה על עבודה ותיקונים</h1>
        <p className="text-gray-600">אבנים הדורשות תיקון או חזרה לשלב קודם</p>
      </div>

      {/* Stones Needing Rework */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <AlertTriangle className="h-5 w-5 text-orange-500 ml-2" />
          אבנים הממתינות לטיפול
        </h2>

        <div className="space-y-3">
          {stonesNeedingRework.map((stone) => (
            <div
              key={stone.id}
              onClick={() => setSelectedStone(stone)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                selectedStone?.id === stone.id
                  ? 'border-orange-500 bg-orange-50'
                  : 'border-gray-200 hover:border-orange-300'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 space-x-reverse mb-2">
                    <h3 className="font-semibold text-gray-900">{stone.serialNumber}</h3>
                    <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded">
                      {stone.currentStage}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    <strong>בעיה:</strong> {stone.issue}
                  </p>
                  <div className="flex items-center space-x-4 space-x-reverse text-xs text-gray-500">
                    <span className="flex items-center">
                      <User className="h-3 w-3 ml-1" />
                      זוהה ע"י: {stone.detectedBy}
                    </span>
                    <span className="flex items-center">
                      <Clock className="h-3 w-3 ml-1" />
                      {stone.detectedAt}
                    </span>
                    <span>משקל: {stone.weight} CT</span>
                  </div>
                </div>
                {selectedStone?.id === stone.id && (
                  <CheckCircle2 className="h-6 w-6 text-orange-500" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Rework Form */}
      {selectedStone && (
        <div className="card bg-orange-50 border-2 border-orange-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <ArrowLeft className="h-5 w-5 text-orange-600 ml-2" />
            החזרה לתיקון - {selectedStone.serialNumber}
          </h2>

          <div className="space-y-4">
            {/* Return to Stage */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                החזר לשלב *
              </label>
              <select
                value={returnToStage}
                onChange={(e) => setReturnToStage(e.target.value)}
                className="input-field"
                required
              >
                <option value="">בחר שלב</option>
                {stages.map((stage) => (
                  <option key={stage.value} value={stage.value}>
                    {stage.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Reason */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                סיבת החזרה *
              </label>
              <select
                value={reworkReason}
                onChange={(e) => setReworkReason(e.target.value)}
                className="input-field"
                required
              >
                <option value="">בחר סיבה</option>
                {reworkReasons.map((reason) => (
                  <option key={reason} value={reason}>
                    {reason}
                  </option>
                ))}
              </select>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FileText className="h-4 w-4 inline ml-1" />
                הערות נוספות
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="input-field"
                rows="4"
                placeholder="פרט את הבעיה והטיפול הנדרש..."
              />
            </div>

            {/* Actions */}
            <div className="flex space-x-3 space-x-reverse pt-4">
              <button
                onClick={handleSubmitRework}
                className="btn-primary"
              >
                <CheckCircle2 className="h-4 w-4 ml-1" />
                אשר החזרה לתיקון
              </button>
              <button
                onClick={() => {
                  setSelectedStone(null)
                  setReworkReason('')
                  setReturnToStage('')
                  setNotes('')
                }}
                className="btn-secondary"
              >
                ביטול
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Statistics */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card bg-orange-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">אבנים בתיקון</p>
              <p className="text-2xl font-bold text-orange-600">{stonesNeedingRework.length}</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-orange-500" />
          </div>
        </div>

        <div className="card bg-blue-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">תיקונים החודש</p>
              <p className="text-2xl font-bold text-blue-600">24</p>
            </div>
            <Clock className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="card bg-green-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">הושלמו בהצלחה</p>
              <p className="text-2xl font-bold text-green-600">89%</p>
            </div>
            <CheckCircle2 className="h-8 w-8 text-green-500" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReworkManagement

