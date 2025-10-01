
import React, { useState } from 'react'
import { Settings, PlayCircle, PauseCircle, Edit3, BarChart3, AlertTriangle } from 'lucide-react'

const ProcessManagement = () => {
  const [selectedProcess, setSelectedProcess] = useState(null)
  const [showProcessForm, setShowProcessForm] = useState(false)

  // Mock data - processes by stone shape
  const processes = [
    {
      id: 1,
      name: 'תהליך ליטוש עגול',
      shape: 'Round',
      stages: [
        { name: 'חיתוך פתיחה', duration: 24, order: 1 },
        { name: 'חיתוך סגירה', duration: 24, order: 2 },
        { name: 'ליטוש רונדיס', duration: 12, order: 3 },
        { name: 'ברלאנד', duration: 18, order: 4 },
        { name: 'סגירה', duration: 12, order: 5 },
        { name: 'בישול', duration: 6, order: 6 }
      ],
      isActive: true,
      performance: {
        averageCompletionTime: 96,
        successRate: 98.5,
        reworkRate: 2.1
      }
    },
    {
      id: 2,
      name: 'תהליך ליטוש אובל',
      shape: 'Oval',
      stages: [
        { name: 'ליטוש מודל', duration: 24, order: 1 },
        { name: 'פתיחה', duration: 18, order: 2 },
        { name: 'סגירה', duration: 18, order: 3 },
        { name: 'ברלאנד', duration: 12, order: 4 },
        { name: 'בישול', duration: 6, order: 5 }
      ],
      isActive: true,
      performance: {
        averageCompletionTime: 78,
        successRate: 97.2,
        reworkRate: 3.2
      }
    }
  ]

  const ProcessForm = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900">
              {selectedProcess ? 'ערוך תהליך' : 'תהליך חדש'}
            </h3>
            <button 
              onClick={() => {
                setShowProcessForm(false)
                setSelectedProcess(null)
              }}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  שם התהליך *
                </label>
                <input 
                  type="text" 
                  className="input-field" 
                  defaultValue={selectedProcess?.name}
                  required 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  צורת אבן *
                </label>
                <select className="input-field" defaultValue={selectedProcess?.shape} required>
                  <option value="">בחר צורה</option>
                  <option value="Round">Round</option>
                  <option value="Oval">Oval</option>
                  <option value="Princess">Princess</option>
                  <option value="Emerald">Emerald</option>
                  <option value="Cushion">Cushion</option>
                </select>
              </div>
            </div>

            {/* Stages Management */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-gray-900">שלבי התהליך</h4>
                <button type="button" className="btn-secondary text-sm">
                  + הוסף שלב
                </button>
              </div>

              <div className="space-y-3">
                {(selectedProcess?.stages || []).map((stage, index) => (
                  <div key={index} className="flex items-center space-x-3 space-x-reverse p-4 border rounded-lg">
                    <div className="flex-1">
                      <input 
                        type="text" 
                        className="input-field mb-2" 
                        defaultValue={stage.name}
                        placeholder="שם השלב"
                      />
                      <div className="flex items-center space-x-3 space-x-reverse">
                        <div className="flex-1">
                          <label className="block text-xs text-gray-600 mb-1">משך צפוי (שעות)</label>
                          <input 
                            type="number" 
                            className="input-field text-sm" 
                            defaultValue={stage.duration}
                          />
                        </div>
                        <div className="flex-1">
                          <label className="block text-xs text-gray-600 mb-1">סדר</label>
                          <input 
                            type="number" 
                            className="input-field text-sm" 
                            defaultValue={stage.order}
                          />
                        </div>
                      </div>
                    </div>
                    <button type="button" className="text-red-600 hover:text-red-800">
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-gray-200 flex space-x-3 space-x-reverse">
              <button type="submit" className="btn-primary flex-1">
                {selectedProcess ? 'עדכן תהליך' : 'צור תהליך'}
              </button>
              <button 
                type="button"
                onClick={() => {
                  setShowProcessForm(false)
                  setSelectedProcess(null)
                }}
                className="btn-secondary flex-1"
              >
                ביטול
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">ניהול תהליכי עבודה</h1>
            <p className="text-gray-600">ניהול ושיפור תהליכי עבודה לפי צורות אבנים</p>
          </div>
          <button 
            onClick={() => setShowProcessForm(true)}
            className="btn-primary"
          >
            <Settings className="h-4 w-4 ml-1" />
            תהליך חדש
          </button>
        </div>
      </div>

      {/* Processes Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {processes.map((process) => (
          <div key={process.id} className="card hover:shadow-lg transition-shadow duration-200">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{process.name}</h3>
                <p className="text-sm text-gray-600">צורה: {process.shape}</p>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse">
                {process.isActive ? (
                  <PlayCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <PauseCircle className="h-5 w-5 text-gray-400" />
                )}
                <span className={`text-sm ${process.isActive ? 'text-green-600' : 'text-gray-500'}`}>
                  {process.isActive ? 'פעיל' : 'לא פעיל'}
                </span>
              </div>
            </div>

            {/* Stages */}
            <div className="mb-4">
              <h4 className="font-medium text-gray-900 mb-3">שלבי התהליך</h4>
              <div className="space-y-2">
                {process.stages.map((stage, index) => (
                  <div key={index} className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div className="h-6 w-6 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center text-sm font-medium">
                        {stage.order}
                      </div>
                      <span className="font-medium">{stage.name}</span>
                    </div>
                    <span className="text-sm text-gray-600">{stage.duration} שעות</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="mb-4 p-3 bg-blue-50 rounded-lg">
              <h5 className="font-medium text-blue-900 mb-2">מדדי ביצוע</h5>
              <div className="grid grid-cols-3 gap-2 text-sm">
                <div className="text-center">
                  <div className="font-bold text-blue-900">{process.performance.averageCompletionTime}ש</div>
                  <div className="text-blue-700">זמן ממוצע</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-green-900">{process.performance.successRate}%</div>
                  <div className="text-green-700">אחוז הצלחה</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-orange-900">{process.performance.reworkRate}%</div>
                  <div className="text-orange-700">חזרה לעבודה</div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-2 space-x-reverse">
              <button 
                onClick={() => {
                  setSelectedProcess(process)
                  setShowProcessForm(true)
                }}
                className="btn-secondary flex-1 text-sm"
              >
                <Edit3 className="h-4 w-4 ml-1" />
                ערוך
              </button>
              <button className="btn-secondary text-sm px-3">
                <BarChart3 className="h-4 w-4" />
              </button>
              <button className="btn-secondary text-sm px-3">
                <AlertTriangle className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Process Analysis */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">ניתוח תהליכים</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-900 mb-1">96%</div>
            <div className="text-sm text-green-700">תהליכים פעילים</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-900 mb-1">2.4%</div>
            <div className="text-sm text-blue-700">שיפור ממוצע</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-900 mb-1">18</div>
            <div className="text-sm text-purple-700">שינויים בחודש</div>
          </div>
        </div>
      </div>

      {/* Process Form */}
      {showProcessForm && <ProcessForm />}
    </div>
  )
}

export default ProcessManagement