
import React, { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, Minus, AlertTriangle, CheckCircle2, Download, Upload } from 'lucide-react'

const GemologyComparison = () => {
  const [selectedStone, setSelectedStone] = useState(null)
  const [stones, setStones] = useState([])
  const [filters, setFilters] = useState({
    status: '',
    assessment: '',
    productionFile: ''
  })

  // Mock data - in real app would come from API
  const mockStones = [
    {
      id: 1,
      serialNumber: 'DIAM-001',
      shape: 'Round',
      status: 'comparison_completed',
      gemologyData: {
        preWork: {
          carat: 1.25,
          color: 'G',
          clarity: 'VS1',
          priceEstimation: 8500,
          recordedAt: '2024-01-10T08:00:00',
          recordedBy: { name: 'מנהל מערכת' }
        },
        postWork: {
          carat: 1.23,
          color: 'G',
          clarity: 'VS1',
          priceEstimation: 8400,
          recordedAt: '2024-01-12T14:30:00',
          recordedBy: { name: 'גמולוג פנימי' }
        },
        gia: {
          carat: 1.24,
          color: 'F',
          clarity: 'VVS2',
          priceEstimation: 9200,
          polish: 'EX',
          symmetry: 'EX',
          fluorescence: 'None',
          giaCertificateNumber: '1234567890',
          recordedAt: '2024-01-15T10:00:00',
          recordedBy: { name: 'GIA Import' }
        }
      },
      comparison: {
        status: 'completed',
        overallAssessment: 'exceeds_expectations',
        results: {
          carat: { preVsGia: 'better', postVsGia: 'better', deviation: 0.01 },
          color: { preVsGia: 'better', postVsGia: 'better' },
          clarity: { preVsGia: 'better', postVsGia: 'better' },
          price: { preVsGia: 'better', deviation: 8.24 }
        },
        alerts: [
          { field: 'color', message: 'נא לאשר את הממצאים - GIA color better than forecast', severity: 'success' },
          { field: 'clarity', message: 'נא לאשר את הממצאים - GIA clarity better than forecast', severity: 'success' }
        ]
      }
    },
    {
      id: 2,
      serialNumber: 'DIAM-002',
      shape: 'Oval',
      status: 'requires_approval',
      gemologyData: {
        preWork: {
          carat: 2.10,
          color: 'H',
          clarity: 'VS2',
          priceEstimation: 12000,
          recordedAt: '2024-01-09T09:00:00',
          recordedBy: { name: 'מנהל מערכת' }
        },
        postWork: {
          carat: 2.05,
          color: 'H',
          clarity: 'VS2',
          priceEstimation: 11800,
          recordedAt: '2024-01-13T11:00:00',
          recordedBy: { name: 'גמולוג פנימי' }
        },
        gia: {
          carat: 1.95,
          color: 'I',
          clarity: 'SI1',
          priceEstimation: 9500,
          polish: 'VG',
          symmetry: 'G',
          fluorescence: 'Faint',
          giaCertificateNumber: '1234567891',
          recordedAt: '2024-01-16T15:00:00',
          recordedBy: { name: 'GIA Import' }
        }
      },
      comparison: {
        status: 'completed',
        overallAssessment: 'below_expectations',
        results: {
          carat: { preVsGia: 'worse', postVsGia: 'worse', deviation: 0.15 },
          color: { preVsGia: 'worse', postVsGia: 'worse' },
          clarity: { preVsGia: 'worse', postVsGia: 'worse' },
          price: { preVsGia: 'worse', deviation: -20.83 }
        },
        alerts: [
          { field: 'carat', message: 'יש לערער על הנתון משקל - GIA נמוך מהצפי', severity: 'error' },
          { field: 'color', message: 'יש לערער על הנתון צבע - GIA נמוך מהצפי', severity: 'error' },
          { field: 'clarity', message: 'יש לערער על הנתון ניקיון - GIA נמוך מהצפי', severity: 'error' }
        ]
      }
    }
  ]

  useEffect(() => {
    setStones(mockStones)
  }, [])

  const getComparisonIcon = (result) => {
    switch (result) {
      case 'better':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'worse':
        return <TrendingDown className="h-4 w-4 text-red-500" />
      default:
        return <Minus className="h-4 w-4 text-gray-500" />
    }
  }

  const getComparisonColor = (result) => {
    switch (result) {
      case 'better':
        return 'text-green-600 bg-green-50 border-green-200'
      case 'worse':
        return 'text-red-600 bg-red-50 border-red-200'
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  const getAssessmentColor = (assessment) => {
    switch (assessment) {
      case 'exceeds_expectations':
        return 'bg-green-100 text-green-800'
      case 'meets_expectations':
        return 'bg-blue-100 text-blue-800'
      case 'below_expectations':
        return 'bg-red-100 text-red-800'
      case 'needs_investigation':
        return 'bg-orange-100 text-orange-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getAssessmentText = (assessment) => {
    switch (assessment) {
      case 'exceeds_expectations':
        return 'עולה על הצפי'
      case 'meets_expectations':
        return 'תואם צפי'
      case 'below_expectations':
        return 'נמוך מהצפי'
      case 'needs_investigation':
        return 'דרושה בדיקה'
      default:
        return assessment
    }
  }

  const handleApprove = async (stoneId) => {
    // API call to approve stone
    alert(`אבן ${stoneId} אושרה`)
  }

  const handleAppeal = async (stoneId) => {
    // API call to appeal stone
    alert(`הוגש ערעור על אבן ${stoneId}`)
  }

  const handleGIAUpload = async (stoneId, file) => {
    // API call to upload and process GIA certificate
    alert(`תעודת GIA הועלתה עבור אבן ${stoneId}`)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">השוואת צפי, גמולוגיה פנימית ו-GIA</h1>
            <p className="text-gray-600">השוואת נתונים בין תחזית, מדידה פנימית ותעודת GIA סופית</p>
          </div>
          <button className="btn-primary">
            <Download className="h-4 w-4 ml-1" />
            דוח חריגות
          </button>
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
              <option value="comparison_completed">השוואה הושלמה</option>
              <option value="requires_approval">דרוש אישור</option>
              <option value="appealed">הוגש ערעור</option>
            </select>
            <select 
              value={filters.assessment}
              onChange={(e) => setFilters({...filters, assessment: e.target.value})}
              className="input-field"
            >
              <option value="">כל ההערכות</option>
              <option value="exceeds_expectations">עולה על הצפי</option>
              <option value="meets_expectations">תואם צפי</option>
              <option value="below_expectations">נמוך מהצפי</option>
            </select>
            <select 
              value={filters.productionFile}
              onChange={(e) => setFilters({...filters, productionFile: e.target.value})}
              className="input-field"
            >
              <option value="">כל תיקי הייצור</option>
              <option value="prod-001">תיק ייצור #001</option>
              <option value="prod-002">תיק ייצור #002</option>
            </select>
          </div>
        </div>
      </div>

      {/* Stones List */}
      <div className="space-y-4">
        {stones.map((stone) => (
          <div 
            key={stone.id} 
            className="card hover:shadow-md transition-shadow duration-200 cursor-pointer"
            onClick={() => setSelectedStone(stone)}
          >
            <div className="flex items-center justify-between">
              {/* Stone Info */}
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {stone.serialNumber} - {stone.shape}
                  </h3>
                  <p className="text-sm text-gray-600">
                    השוואה בין תחזית, מדידה פנימית ו-GIA
                  </p>
                </div>
              </div>

              {/* Status and Assessment */}
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getAssessmentColor(stone.comparison.overallAssessment)}`}>
                  {stone.comparison.overallAssessment === 'below_expectations' ? (
                    <AlertTriangle className="h-4 w-4 ml-1" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 ml-1" />
                  )}
                  <span>{getAssessmentText(stone.comparison.overallAssessment)}</span>
                </div>

                {/* Quick Comparison */}
                <div className="flex space-x-2 space-x-reverse">
                  <div className={`px-2 py-1 rounded text-xs border ${getComparisonColor(stone.comparison.results.carat.preVsGia)}`}>
                    משקל {stone.comparison.results.carat.preVsGia === 'better' ? '↑' : 
                           stone.comparison.results.carat.preVsGia === 'worse' ? '↓' : '='}
                  </div>
                  <div className={`px-2 py-1 rounded text-xs border ${getComparisonColor(stone.comparison.results.color.preVsGia)}`}>
                    צבע {stone.comparison.results.color.preVsGia === 'better' ? '↑' : 
                           stone.comparison.results.color.preVsGia === 'worse' ? '↓' : '='}
                  </div>
                  <div className={`px-2 py-1 rounded text-xs border ${getComparisonColor(stone.comparison.results.clarity.preVsGia)}`}>
                    ניקיון {stone.comparison.results.clarity.preVsGia === 'better' ? '↑' : 
                             stone.comparison.results.clarity.preVsGia === 'worse' ? '↓' : '='}
                  </div>
                </div>
              </div>
            </div>

            {/* Alerts */}
            {stone.comparison.alerts.length > 0 && (
              <div className="mt-3 pt-3 border-t border-gray-200">
                <div className="space-y-2">
                  {stone.comparison.alerts.map((alert, index) => (
                    <div 
                      key={index}
                      className={`flex items-center p-2 rounded text-sm ${
                        alert.severity === 'error' ? 'bg-red-50 text-red-700' :
                        alert.severity === 'success' ? 'bg-green-50 text-green-700' :
                        'bg-blue-50 text-blue-700'
                      }`}
                    >
                      {alert.severity === 'error' ? (
                        <AlertTriangle className="h-4 w-4 ml-2 flex-shrink-0" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 ml-2 flex-shrink-0" />
                      )}
                      {alert.message}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Comparison Details Modal */}
      {selectedStone && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    השוואת נתונים - {selectedStone.serialNumber}
                  </h3>
                  <p className="text-sm text-gray-600">צורה: {selectedStone.shape}</p>
                </div>
                <button 
                  onClick={() => setSelectedStone(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              {/* Comparison Table */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-4">טבלת השוואה</h4>
                <div className="bg-gray-50 rounded-lg overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                      <tr>
                        <th className="bg-gray-100 px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          פרמטר
                        </th>
                        <th className="bg-gray-100 px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          צפי לפני ייצור
                        </th>
                        <th className="bg-gray-100 px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          גמולוגיה פנימית
                        </th>
                        <th className="bg-gray-100 px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          תעודת GIA
                        </th>
                        <th className="bg-gray-100 px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          השוואה
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {/* Carat Row */}
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          משקל (קראט)
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {selectedStone.gemologyData.preWork.carat}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {selectedStone.gemologyData.postWork.carat}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {selectedStone.gemologyData.gia.carat}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`inline-flex items-center px-2 py-1 rounded text-xs ${getComparisonColor(selectedStone.comparison.results.carat.preVsGia)}`}>
                            {getComparisonIcon(selectedStone.comparison.results.carat.preVsGia)}
                            <span className="mr-1">
                              {selectedStone.comparison.results.carat.preVsGia === 'better' ? 'טוב יותר' :
                               selectedStone.comparison.results.carat.preVsGia === 'worse' ? 'נמוך יותר' : 'תואם'}
                            </span>
                          </div>
                        </td>
                      </tr>

                      {/* Color Row */}
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          צבע
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {selectedStone.gemologyData.preWork.color}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {selectedStone.gemologyData.postWork.color}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {selectedStone.gemologyData.gia.color}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`inline-flex items-center px-2 py-1 rounded text-xs ${getComparisonColor(selectedStone.comparison.results.color.preVsGia)}`}>
                            {getComparisonIcon(selectedStone.comparison.results.color.preVsGia)}
                            <span className="mr-1">
                              {selectedStone.comparison.results.color.preVsGia === 'better' ? 'טוב יותר' :
                               selectedStone.comparison.results.color.preVsGia === 'worse' ? 'נמוך יותר' : 'תואם'}
                            </span>
                          </div>
                        </td>
                      </tr>

                      {/* Clarity Row */}
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          ניקיון
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {selectedStone.gemologyData.preWork.clarity}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {selectedStone.gemologyData.postWork.clarity}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {selectedStone.gemologyData.gia.clarity}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`inline-flex items-center px-2 py-1 rounded text-xs ${getComparisonColor(selectedStone.comparison.results.clarity.preVsGia)}`}>
                            {getComparisonIcon(selectedStone.comparison.results.clarity.preVsGia)}
                            <span className="mr-1">
                              {selectedStone.comparison.results.clarity.preVsGia === 'better' ? 'טוב יותר' :
                               selectedStone.comparison.results.clarity.preVsGia === 'worse' ? 'נמוך יותר' : 'תואם'}
                            </span>
                          </div>
                        </td>
                      </tr>

                      {/* Price Row */}
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          ערכת מחיר ($)
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {selectedStone.gemologyData.preWork.priceEstimation.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {selectedStone.gemologyData.postWork.priceEstimation.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {selectedStone.gemologyData.gia.priceEstimation.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`inline-flex items-center px-2 py-1 rounded text-xs ${getComparisonColor(selectedStone.comparison.results.price.preVsGia)}`}>
                            {getComparisonIcon(selectedStone.comparison.results.price.preVsGia)}
                            <span className="mr-1">
                              {selectedStone.comparison.results.price.preVsGia === 'better' ? `+${selectedStone.comparison.results.price.deviation.toFixed(2)}%` :
                               selectedStone.comparison.results.price.preVsGia === 'worse' ? `${selectedStone.comparison.results.price.deviation.toFixed(2)}%` : 'תואם'}
                            </span>
                          </div>
                        </td>
                      </tr>

                      {/* GIA Additional Data */}
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          ליטוש (GIA)
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900" colSpan="2">
                          -
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {selectedStone.gemologyData.gia.polish}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          -
                        </td>
                      </tr>

                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          סימטריה (GIA)
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900" colSpan="2">
                          -
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {selectedStone.gemologyData.gia.symmetry}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          -
                        </td>
                      </tr>

                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          פלואורסצנציה (GIA)
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900" colSpan="2">
                          -
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {selectedStone.gemologyData.gia.fluorescence}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          -
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 space-x-reverse">
                {selectedStone.comparison.overallAssessment === 'below_expectations' && (
                  <>
                    <button 
                      onClick={() => handleAppeal(selectedStone.id)}
                      className="btn-secondary bg-red-600 hover:bg-red-700 text-white flex-1"
                    >
                      הגש ערעור
                    </button>
                    <button 
                      onClick={() => handleApprove(selectedStone.id)}
                      className="btn-primary flex-1"
                    >
                      אישור תוצאה
                    </button>
                  </>
                )}
                {selectedStone.comparison.overallAssessment === 'exceeds_expectations' && (
                  <button 
                    onClick={() => handleApprove(selectedStone.id)}
                    className="btn-primary flex-1"
                  >
                    אישור ממצאים
                  </button>
                )}
                <button className="btn-secondary flex-1">
                  <Upload className="h-4 w-4 ml-1" />
                  עדכן GIA
                </button>
                <button 
                  onClick={() => setSelectedStone(null)}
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

export default GemologyComparison