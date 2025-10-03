
import React, { useState, useEffect } from 'react'
import { Upload, Copy, CheckCircle2, AlertCircle, FolderPlus } from 'lucide-react'
import { Link } from 'react-router-dom'

const StoneImport = () => {
  const [pastedData, setPastedData] = useState('')
  const [importedStones, setImportedStones] = useState([])
  const [errors, setErrors] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [activeProductionFile, setActiveProductionFile] = useState(null)
  const [availableFiles, setAvailableFiles] = useState([])

  useEffect(() => {
    fetchActiveFile()
    fetchAllFiles()
  }, [])

  const fetchActiveFile = async () => {
    try {
      const response = await fetch('/api/production-files/active/current')
      const data = await response.json()
      if (response.ok) {
        setActiveProductionFile(data.file)
      }
    } catch (error) {
      console.error('No active file found')
      // Demo mode - use localStorage or create mock
      const savedFile = localStorage.getItem('demoActiveFile')
      if (savedFile) {
        setActiveProductionFile(JSON.parse(savedFile))
      }
    }
  }

  const fetchAllFiles = async () => {
    try {
      const response = await fetch('/api/production-files?status=active')
      const data = await response.json()
      if (response.ok) {
        setAvailableFiles(data.files || [])
      }
    } catch (error) {
      console.error('Failed to fetch files')
      // Demo mode
      const savedFile = localStorage.getItem('demoActiveFile')
      if (savedFile) {
        setAvailableFiles([JSON.parse(savedFile)])
      }
    }
  }

  const handlePaste = (e) => {
    const pasteData = e.clipboardData.getData('text')
    setPastedData(pasteData)
    parsePastedData(pasteData)
  }

  const parsePastedData = (data) => {
    const lines = data.split('\n').filter(line => line.trim())
    const stones = []
    const newErrors = []

    lines.forEach((line, index) => {
      const columns = line.split('\t').map(col => col.trim())
      
      if (columns.length < 2) {
        newErrors.push(`שורה ${index + 1}: חסרות עמודות - נדרשות מספר סידורי ומשקל`)
        return
      }

      const serialNumber = columns[0]
      const weight = parseFloat(columns[1])

      if (!serialNumber) {
        newErrors.push(`שורה ${index + 1}: מספר סידורי חסר`)
        return
      }

      if (isNaN(weight) || weight <= 0) {
        newErrors.push(`שורה ${index + 1}: משקל לא תקין`)
        return
      }

      // בדיקה אם מספר סידורי כבר קיים
      if (stones.find(stone => stone.serialNumber === serialNumber)) {
        newErrors.push(`שורה ${index + 1}: מספר סידורי כפול - ${serialNumber}`)
        return
      }

      stones.push({
        serialNumber,
        originalWeight: weight,
        currentWeight: weight,
        status: 'new'
      })
    })

    setImportedStones(stones)
    setErrors(newErrors)
  }

  const handleImport = async () => {
    if (!activeProductionFile) {
      setErrors(['⚠️ חובה לפתוח תיק ייצור פעיל לפני ייבוא אבנים!'])
      return
    }

    if (importedStones.length === 0) {
      setErrors(['לא נמצאו אבנים תקינות לייבוא'])
      return
    }

    setIsLoading(true)
    setErrors([])
    
    try {
      const requestData = {
        productionFileId: activeProductionFile._id,
        stones: importedStones.map(stone => ({
          ...stone,
          shape: stone.shape || 'Round' // Default shape
        }))
      }
      
      console.log('Sending import request:', requestData)
      
      const response = await fetch('/api/stones/import', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      })

      const result = await response.json()
      console.log('Import response:', result)

      if (response.ok) {
        setImportedStones([])
        setPastedData('')
        setErrors([])
        alert(`✅ יובאו בהצלחה ${result.importedCount} אבנים לתיק ${activeProductionFile.fileNumber}!`)
      } else {
        setErrors([result.error || 'שגיאה בייבוא האבנים'])
      }
    } catch (error) {
      console.error('Import error:', error)
      setErrors(['שגיאה בחיבור לשרת: ' + error.message])
    } finally {
      setIsLoading(false)
    }
  }

  const clearData = () => {
    setPastedData('')
    setImportedStones([])
    setErrors([])
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">ייבוא אבנים מאקסל</h1>
        <p className="text-gray-600 mb-6">
          הדבק נתונים מטבלת אקסל המכילה מספר סידורי ומשקל בלבד
        </p>

        {/* בחירת תיק ייצור */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            תיק ייצור פעיל *
          </label>
          {activeProductionFile ? (
            <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                    <span className="font-semibold text-green-900">
                      {activeProductionFile.fileNumber}
                    </span>
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                      פעיל
                    </span>
                  </div>
                  {activeProductionFile.description && (
                    <p className="text-sm text-green-700 mt-1">{activeProductionFile.description}</p>
                  )}
                  <p className="text-xs text-green-600 mt-1">
                    {activeProductionFile.stoneCount || 0} אבנים בתיק
                  </p>
                </div>
                <Link to="/production-files" className="text-sm text-green-700 hover:text-green-800">
                  החלף תיק
                </Link>
              </div>
            </div>
          ) : (
            <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <AlertCircle className="h-5 w-5 text-red-600" />
                  <span className="font-semibold text-red-900">
                    אין תיק ייצור פעיל
                  </span>
                </div>
                <Link
                  to="/production-files"
                  className="btn-primary text-sm"
                >
                  <FolderPlus className="h-4 w-4 ml-1" />
                  צור תיק חדש
                </Link>
              </div>
              <p className="text-sm text-red-700 mt-2">
                לא ניתן לייבא אבנים ללא תיק ייצור פעיל. יש ליצור תיק חדש או להפעיל תיק קיים.
              </p>
            </div>
          )}
        </div>

        {/* אזור הדבקה */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            הדבק נתונים מאקסל (2 עמודות: מספר סידורי | משקל)
          </label>
          <div
            className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-300 transition-colors duration-200 cursor-pointer"
            onPaste={handlePaste}
            tabIndex="0"
          >
            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-lg font-medium text-gray-900 mb-2">
              לחץ כאן והדבק נתונים מאקסל
            </p>
            <p className="text-sm text-gray-500">
              העתק את שתי העמודות (מספר סידורי ומשקל) מהקובץ Excel והדבק כאן
            </p>
          </div>
        </div>

        {/* תצוגה מקדימה של הנתונים */}
        {importedStones.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              תצוגה מקדימה - {importedStones.length} אבנים זוהו
            </h3>
            <div className="bg-gray-50 rounded-lg p-4 max-h-64 overflow-y-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="table-header">מספר סידורי</th>
                    <th className="table-header">משקל לפני ניסור</th>
                    <th className="table-header">סטטוס</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {importedStones.map((stone, index) => (
                    <tr key={index}>
                      <td className="table-cell font-mono">{stone.serialNumber}</td>
                      <td className="table-cell">{stone.originalWeight} CT</td>
                      <td className="table-cell">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          מוכן לייבוא
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* הודעות שגיאה */}
        {errors.length > 0 && (
          <div className="mb-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <AlertCircle className="h-5 w-5 text-red-400 ml-2" />
                <h4 className="text-red-800 font-medium">שגיאות בייבוא:</h4>
              </div>
              <ul className="list-disc list-inside text-red-700 text-sm space-y-1">
                {errors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* כפתורי פעולה */}
        <div className="flex items-center justify-between pt-6 border-t border-gray-200">
          <div className="flex space-x-3 space-x-reverse">
            <button
              onClick={handleImport}
              disabled={!activeProductionFile || importedStones.length === 0 || isLoading || errors.length > 0}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              title={!activeProductionFile ? 'חובה לפתוח תיק ייצור לפני ייבוא' : ''}
            >
              {isLoading ? 'מייבא...' : `ייבא ${importedStones.length} אבנים לתיק ${activeProductionFile?.fileNumber || ''}`}
            </button>
            <button
              onClick={clearData}
              className="btn-secondary"
            >
              נקה
            </button>
          </div>

          <div className="text-sm text-gray-500">
            {importedStones.length > 0 && (
              <div className="flex items-center">
                <CheckCircle2 className="h-4 w-4 text-green-500 ml-1" />
                {importedStones.length} אבנים מוכנים לייבוא
              </div>
            )}
          </div>
        </div>
      </div>

      {/* הוראות */}
      <div className="card bg-blue-50 border-blue-200">
        <h3 className="text-lg font-medium text-blue-900 mb-3">הוראות ייבוא</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
          <div>
            <h4 className="font-medium mb-2">פורמט נתונים נדרש:</h4>
            <ul className="list-disc list-inside space-y-1">
              <li>2 עמודות בלבד: מספר סידורי ומשקל</li>
              <li>העתקה ישירות מ-Excel (Ctrl+C)</li>
              <li>מספר סידורי - טקסט חופשי</li>
              <li>משקל - מספר עשרוני</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">דוגמה לנתונים תקינים:</h4>
            <div className="bg-white rounded p-3 font-mono text-sm">
              DIAM-001	1.25<br/>
              DIAM-002	2.50<br/>
              DIAM-003	0.75
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StoneImport