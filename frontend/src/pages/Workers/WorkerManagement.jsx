
import React, { useState } from 'react'
import { Users, Plus, Search, Filter, Download, Mail, Phone } from 'lucide-react'

const WorkerManagement = () => {
  const [selectedWorker, setSelectedWorker] = useState(null)
  const [showNewWorkerForm, setShowNewWorkerForm] = useState(false)

  // Mock data - in real app would come from API
  const workers = [
    {
      id: 1,
      personalInfo: {
        firstName: 'אריק',
        lastName: 'כהן',
        phone: '050-1234567',
        email: 'erik@elrondiamonds.com',
        role: 'cutter'
      },
      workAgreement: {
        paymentType: 'per_carat',
        baseRate: 15,
        isActive: true
      },
      performance: {
        totalStonesProcessed: 245,
        totalCaratsProcessed: 189.5,
        qualityRating: 4.8
      }
    },
    {
      id: 2,
      personalInfo: {
        firstName: 'ישראל',
        lastName: 'לוי',
        phone: '050-7654321',
        email: 'israel@elrondiamonds.com',
        role: 'polisher'
      },
      workAgreement: {
        paymentType: 'per_carat',
        baseRate: 12,
        isActive: true
      },
      performance: {
        totalStonesProcessed: 189,
        totalCaratsProcessed: 156.2,
        qualityRating: 4.6
      }
    }
  ]

  const NewWorkerForm = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900">הוספת פועל חדש</h3>
            <button 
              onClick={() => setShowNewWorkerForm(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  שם פרטי *
                </label>
                <input type="text" className="input-field" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  שם משפחה *
                </label>
                <input type="text" className="input-field" required />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  טלפון *
                </label>
                <input type="tel" className="input-field" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  אימייל
                </label>
                <input type="email" className="input-field" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                תפקיד *
              </label>
              <select className="input-field" required>
                <option value="">בחר תפקיד</option>
                <option value="cutter">חותך</option>
                <option value="polisher">מלוטש</option>
                <option value="locksmith">מסגר</option>
                <option value="quality_checker">בודק איכות</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  סוג תשלום *
                </label>
                <select className="input-field" required>
                  <option value="">בחר סוג תשלום</option>
                  <option value="per_carat">לפי קראט</option>
                  <option value="per_stone">לפי אבן</option>
                  <option value="hourly">לפי שעה</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  תעריף בסיס *
                </label>
                <input type="number" className="input-field" required />
              </div>
            </div>

            <div className="pt-6 border-t border-gray-200 flex space-x-3 space-x-reverse">
              <button type="submit" className="btn-primary flex-1">
                <Plus className="h-4 w-4 ml-1" />
                הוסף פועל
              </button>
              <button 
                type="button"
                onClick={() => setShowNewWorkerForm(false)}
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
            <h1 className="text-2xl font-bold text-gray-900 mb-2">ניהול פועלים</h1>
            <p className="text-gray-600">ניהול ושיוך פועלים למערכת</p>
          </div>
          <button 
            onClick={() => setShowNewWorkerForm(true)}
            className="btn-primary"
          >
            <Plus className="h-4 w-4 ml-1" />
            הוסף פועל
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="flex items-center space-x-4 space-x-reverse">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="חיפוש פועלים..."
                className="input-field pr-10"
              />
            </div>
          </div>
          <select className="input-field w-48">
            <option value="">כל התפקידים</option>
            <option value="cutter">חותך</option>
            <option value="polisher">מלוטש</option>
            <option value="locksmith">מסגר</option>
          </select>
          <button className="btn-secondary">
            <Filter className="h-4 w-4 ml-1" />
            סינון
          </button>
        </div>
      </div>

      {/* Workers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workers.map((worker) => (
          <div key={worker.id} className="card hover:shadow-lg transition-shadow duration-200">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {worker.personalInfo.firstName} {worker.personalInfo.lastName}
                </h3>
                <p className="text-sm text-gray-500 capitalize">{worker.personalInfo.role}</p>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">
                  {worker.personalInfo.firstName[0]}
                </span>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <Phone className="h-4 w-4 ml-2" />
                {worker.personalInfo.phone}
              </div>
              {worker.personalInfo.email && (
                <div className="flex items-center text-sm text-gray-600">
                  <Mail className="h-4 w-4 ml-2" />
                  {worker.personalInfo.email}
                </div>
              )}
            </div>

            {/* Performance Stats */}
            <div className="grid grid-cols-3 gap-4 text-center mb-4">
              <div>
                <div className="text-lg font-bold text-gray-900">
                  {worker.performance.totalStonesProcessed}
                </div>
                <div className="text-xs text-gray-500">אבנים</div>
              </div>
              <div>
                <div className="text-lg font-bold text-gray-900">
                  {worker.performance.totalCaratsProcessed}
                </div>
                <div className="text-xs text-gray-500">קראט</div>
              </div>
              <div>
                <div className="text-lg font-bold text-gray-900">
                  {worker.performance.qualityRating}
                </div>
                <div className="text-xs text-gray-500">דירוג</div>
              </div>
            </div>

            {/* Work Agreement */}
            <div className="bg-gray-50 rounded-lg p-3 mb-4">
              <div className="text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">תעריף:</span>
                  <span className="font-medium">{worker.workAgreement.baseRate} ש"ח</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">סוג:</span>
                  <span className="font-medium capitalize">
                    {worker.workAgreement.paymentType.replace('_', ' ')}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-2 space-x-reverse">
              <button 
                onClick={() => setSelectedWorker(worker)}
                className="btn-primary flex-1 text-sm"
              >
                צפה בפרטים
              </button>
              <button className="btn-secondary text-sm px-3">
                <Download className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {workers.length === 0 && (
        <div className="card text-center py-12">
          <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">אין פועלים במערכת</h3>
          <p className="text-gray-500 mb-4">הוסף פועל ראשון כדי להתחיל</p>
          <button 
            onClick={() => setShowNewWorkerForm(true)}
            className="btn-primary"
          >
            <Plus className="h-4 w-4 ml-1" />
            הוסף פועל ראשון
          </button>
        </div>
      )}

      {/* New Worker Form */}
      {showNewWorkerForm && <NewWorkerForm />}
    </div>
  )
}

export default WorkerManagement