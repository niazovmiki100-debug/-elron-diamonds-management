
import React, { useState } from 'react'
import { FileText, Send, CheckCircle2, Clock, XCircle } from 'lucide-react'

const DeliveryCertificates = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null)

  // Mock data
  const certificates = [
    {
      id: 1,
      certificateNumber: 'DC-000001',
      worker: {
        name: 'אריק כהן',
        phone: '050-1234567'
      },
      stones: [
        { serialNumber: 'DIAM-001', weight: 1.25, stage: 'cutting_opening' },
        { serialNumber: 'DIAM-002', weight: 2.10, stage: 'cutting_opening' }
      ],
      workStage: 'cutting_opening',
      status: 'sent',
      preparedAt: '2024-01-15T10:30:00',
      sentAt: '2024-01-15T11:00:00',
      signatures: {
        preparedBy: {
          name: 'מנהל מערכת',
          signedAt: '2024-01-15T10:30:00'
        }
      }
    },
    {
      id: 2,
      certificateNumber: 'DC-000002',
      worker: {
        name: 'ישראל לוי',
        phone: '050-7654321'
      },
      stones: [
        { serialNumber: 'DIAM-003', weight: 0.75, stage: 'polishing' }
      ],
      workStage: 'roundish_polishing',
      status: 'received',
      preparedAt: '2024-01-14T09:15:00',
      sentAt: '2024-01-14T09:30:00',
      receivedAt: '2024-01-14T16:45:00',
      signatures: {
        preparedBy: {
          name: 'מנהל מערכת',
          signedAt: '2024-01-14T09:15:00'
        },
        receivedBy: {
          name: 'ישראל לוי',
          signedAt: '2024-01-14T16:45:00'
        }
      }
    }
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'sent':
        return <Send className="h-4 w-4 text-blue-500" />
      case 'received':
        return <CheckCircle2 className="h-4 w-4 text-green-500" />
      case 'completed':
        return <CheckCircle2 className="h-4 w-4 text-emerald-500" />
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'draft': return 'טיוטה'
      case 'sent': return 'נשלח'
      case 'received': return 'התקבל'
      case 'completed': return 'הושלם'
      case 'cancelled': return 'בוטל'
      default: return status
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'sent': return 'bg-blue-100 text-blue-800'
      case 'received': return 'bg-green-100 text-green-800'
      case 'completed': return 'bg-emerald-100 text-emerald-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">תעודות משלוח</h1>
            <p className="text-gray-600">ניהול ומעקב אחר תעודות משלוח לפועלים</p>
          </div>
          <button className="btn-primary">
            <FileText className="h-4 w-4 ml-1" />
            צור תעודה חדשה
          </button>
        </div>
      </div>

      {/* Certificates List */}
      <div className="space-y-4">
        {certificates.map((certificate) => (
          <div key={certificate.id} className="card hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center justify-between">
              {/* Basic Info */}
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <FileText className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {certificate.certificateNumber}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {certificate.worker.name} • {certificate.stones.length} אבנים
                  </p>
                </div>
              </div>

              {/* Status */}
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(certificate.status)}`}>
                  {getStatusIcon(certificate.status)}
                  <span className="mr-1">{getStatusText(certificate.status)}</span>
                </div>

                {/* Actions */}
                <div className="flex space-x-2 space-x-reverse">
                  <button 
                    onClick={() => setSelectedCertificate(certificate)}
                    className="btn-secondary text-sm"
                  >
                    צפה בפרטים
                  </button>
                  {certificate.status === 'sent' && (
                    <button className="btn-primary text-sm">
                      <Send className="h-4 w-4 ml-1" />
                      שלח שוב
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Additional Details */}
            <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-gray-600">שלב עבודה:</span>
                <div className="font-medium">{certificate.workStage}</div>
              </div>
              <div>
                <span className="text-gray-600">סה"כ משקל:</span>
                <div className="font-medium">
                  {certificate.stones.reduce((sum, stone) => sum + stone.weight, 0).toFixed(2)} CT
                </div>
              </div>
              <div>
                <span className="text-gray-600">נוצר ב:</span>
                <div className="font-medium">
                  {new Date(certificate.preparedAt).toLocaleDateString('he-IL')}
                </div>
              </div>
              <div>
                <span className="text-gray-600">חתימות:</span>
                <div className="font-medium">
                  {Object.keys(certificate.signatures).length}/2
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Certificate Details Modal */}
      {selectedCertificate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    {selectedCertificate.certificateNumber}
                  </h3>
                  <p className="text-sm text-gray-600">פרטי תעודת משלוח</p>
                </div>
                <button 
                  onClick={() => setSelectedCertificate(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 gap-8">
                {/* Left Column - Certificate Details */}
                <div className="space-y-6">
                  {/* Worker Information */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">פרטי פועל</h4>
                    <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">שם:</span>
                        <span className="font-medium">{selectedCertificate.worker.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">טלפון:</span>
                        <span className="font-medium">{selectedCertificate.worker.phone}</span>
                      </div>
                    </div>
                  </div>

                  {/* Work Stage */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">שלב עבודה</h4>
                    <div className="bg-blue-50 rounded-lg p-4">
                      <div className="font-medium text-blue-900">{selectedCertificate.workStage}</div>
                    </div>
                  </div>

                  {/* Signatures */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">חתימות</h4>
                    <div className="space-y-3">
                      {Object.entries(selectedCertificate.signatures).map(([type, data]) => (
                        <div key={type} className="bg-green-50 rounded-lg p-3">
                          <div className="flex justify-between items-center">
                            <div>
                              <div className="font-medium text-green-900 capitalize">
                                {type === 'preparedBy' ? 'נוצר ע"י' : 
                                 type === 'receivedBy' ? 'התקבל ע"י' : type}
                              </div>
                              <div className="text-sm text-green-700">{data.name}</div>
                            </div>
                            <div className="text-sm text-green-600">
                              {new Date(data.signedAt).toLocaleString('he-IL')}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column - Stones List */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">אבנים בתעודה</h4>
                  <div className="bg-gray-50 rounded-lg p-4 max-h-96 overflow-y-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead>
                        <tr>
                          <th className="table-header">מספר סידורי</th>
                          <th className="table-header">משקל</th>
                          <th className="table-header">שלב</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {selectedCertificate.stones.map((stone, index) => (
                          <tr key={index}>
                            <td className="table-cell font-mono">{stone.serialNumber}</td>
                            <td className="table-cell">{stone.weight} CT</td>
                            <td className="table-cell">{stone.stage}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Summary */}
                  <div className="mt-4 bg-yellow-50 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-yellow-900">סה"כ משקל:</span>
                      <span className="font-bold text-yellow-900">
                        {selectedCertificate.stones.reduce((sum, stone) => sum + stone.weight, 0).toFixed(2)} CT
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-6 border-t border-gray-200 flex space-x-3 space-x-reverse">
                <button className="btn-primary flex-1">
                  <Send className="h-4 w-4 ml-1" />
                  שלח לוואטסאפ
                </button>
                <button className="btn-secondary flex-1">
                  <FileText className="h-4 w-4 ml-1" />
                  הורד PDF
                </button>
                <button className="btn-secondary flex-1">
                  הדפס
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DeliveryCertificates