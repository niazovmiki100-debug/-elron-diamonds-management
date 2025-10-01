
import React, { useState } from 'react'
import { Upload, FileText, CheckCircle2, AlertCircle } from 'lucide-react'

const GIAUpload = () => {
  const [uploading, setUploading] = useState(false)
  const [processedData, setProcessedData] = useState(null)
  const [errors, setErrors] = useState([])

  const handleFileUpload = async (event) => {
    const file = event.target.files[0]
    if (!file) return

    setUploading(true)
    setErrors([])
    setProcessedData(null)

    try {
      // Simulate GIA data extraction and processing
      const extractedData = await simulateGIAProcessing(file)
      
      setProcessedData(extractedData)
      
      // Auto-map to stone if serial number matches
      if (extractedData.serialNumber) {
        await autoMapToStone(extractedData)
      }
    } catch (error) {
      setErrors(['שגיאה בעיבוד הקובץ. אנא בדוק את הפורמט ונסה שוב.'])
    } finally {
      setUploading(false)
    }
  }

  const simulateGIAProcessing = (file) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Mock extracted data - in real app this would come from OCR/parsing
        resolve({
          serialNumber: 'DIAM-001',
          carat: 1.24,
          color: 'F',
          clarity: 'VVS2',
          polish: 'EX',
          symmetry: 'EX',
          fluorescence: 'None',
          giaCertificateNumber: '1234567890',
          reportDate: '2024-01-15',
          confidence: 0.95
        })
      }, 2000)
    })
  }

  const autoMapToStone = async (giaData) => {
    try {
      // API call to find stone by serial number and update GIA data
      const response = await fetch(`/api/stones/serial/${giaData.serialNumber}/gia`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(giaData),
      })

      if (response.ok) {
        setProcessedData(prev => ({ ...prev, mapped: true }))
      } else {
        setErrors(['לא נמצאה אבן עם מספר סידורי תואם. אנא בדוק את המספר הסידורי.'])
      }
    } catch (error) {
      setErrors(['שגיאה במיפוי האבן. אנא נסה שוב.'])
    }
  }

  const handleManualMapping = async (stoneId) => {
    try {
      const response = await fetch(`/api/stones/${stoneId}/gia`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(processedData),
      })

      if (response.ok) {
        setProcessedData(prev => ({ ...prev, mapped: true }))
      } else {
        setErrors(['שגיאה במיפוי האבן. אנא נסה שוב.'])
      }
    } catch (error) {
      setErrors(['שגיאה במיפוי האבן. אנא נסה שוב.'])
    }
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">ייבוא תעודות GIA</h1>
        <p className="text-gray-600">
          העלה תעודת GIA לסריקה אוטומטית ומיפוי לאבנים במערכת
        </p>
      </div>

      {/* Upload Area */}
      <div className="card">
        <div className="text-center">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 hover:border-primary-300 transition-colors duration-200">
            <input
              type="file"
              id="gia-upload"
              className="hidden"
              accept=".pdf,.jpg,.jpeg,.png,.tiff"
              onChange={handleFileUpload}
              disabled={uploading}
            />
            <label htmlFor="gia-upload" className="cursor-pointer">
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-lg font-medium text-gray-900 mb-2">
                {uploading ? 'מעבד תעודה...' : 'העלה תעודת GIA'}
              </p>
              <p className="text-sm text-gray-500">
                גרור קובץ או לחץ לבחירה (PDF, JPG, PNG, TIFF)
              </p>
            </label>
          </div>
        </div>
      </div>

      {/* Processing Results */}
      {uploading && (
        <div className="card">
          <div className="flex items-center justify-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            <span className="mr-3">מעבד תעודת GIA...</span>
          </div>
        </div>
      )}

      {processedData && !processedData.mapped && (
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">נתונים שזוהו</h3>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
            <div className="flex items-center">
              <CheckCircle2 className="h-5 w-5 text-green-600 ml-2" />
              <span className="text-green-800 font-medium">תעודת GIA עובדה בהצלחה!</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                מספר סידורי
              </label>
              <div className="font-mono bg-gray-50 p-2 rounded">{processedData.serialNumber}</div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                משקל (קראט)
              </label>
              <div className="bg-gray-50 p-2 rounded">{processedData.carat}</div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                צבע
              </label>
              <div className="bg-gray-50 p-2 rounded">{processedData.color}</div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ניקיון
              </label>
              <div className="bg-gray-50 p-2 rounded">{processedData.clarity}</div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ליטוש
              </label>
              <div className="bg-gray-50 p-2 rounded">{processedData.polish}</div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                סימטריה
              </label>
              <div className="bg-gray-50 p-2 rounded">{processedData.symmetry}</div>
            </div>
          </div>

          <div className="flex space-x-3 space-x-reverse">
            <button
              onClick={() => handleManualMapping('stone-id')}
              className="btn-primary flex-1"
            >
              אמת וחסם לאבן
            </button>
            <button
              onClick={() => setProcessedData(null)}
              className="btn-secondary flex-1"
            >
              בטל
            </button>
          </div>
        </div>
      )}

      {processedData && processedData.mapped && (
        <div className="card">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <CheckCircle2 className="h-5 w-5 text-green-600 ml-2" />
              <div>
                <span className="text-green-800 font-medium">תעודת GIA מופתה בהצלחה!</span>
                <p className="text-green-700 text-sm">
                  הנתונים נשמרו והושוואה אוטומטית מתבצעת כעת.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Errors */}
      {errors.length > 0 && (
        <div className="card">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <AlertCircle className="h-5 w-5 text-red-600 ml-2" />
              <span className="text-red-800 font-medium">שגיאות בעיבוד:</span>
            </div>
            <ul className="list-disc list-inside text-red-700 space-y-1">
              {errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="card bg-blue-50 border-blue-200">
        <h3 className="text-lg font-medium text-blue-900 mb-3">הוראות ייבוא</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
          <div>
            <h4 className="font-medium mb-2">פורמטים נתמכים:</h4>
            <ul className="list-disc list-inside space-y-1">
              <li>PDF - תעודות GIA סרוקות</li>
              <li>JPG/PNG - תמונות תעודה</li>
              <li>TIFF - סריקות באיכות גבוהה</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">נתונים שנקלטים אוטומטית:</h4>
            <ul className="list-disc list-inside space-y-1">
              <li>מספר סידורי</li>
              <li>משקל, צבע, ניקיון</li>
              <li>ליטוש, סימטריה, פלואורסצנציה</li>
              <li>מספר תעודה GIA</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GIAUpload