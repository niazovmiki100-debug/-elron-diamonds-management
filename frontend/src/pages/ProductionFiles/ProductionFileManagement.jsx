import React, { useState, useEffect } from 'react'
import { FolderPlus, Folder, CheckCircle2, Clock, Archive, Play, Pause, X } from 'lucide-react'

const ProductionFileManagement = () => {
  const [files, setFiles] = useState([])
  const [activeFile, setActiveFile] = useState(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newFile, setNewFile] = useState({
    fileNumber: '',
    description: '',
    customerName: '',
    expectedStones: ''
  })

  useEffect(() => {
    fetchFiles()
    fetchActiveFile()
  }, [])

  const fetchFiles = async () => {
    try {
      const response = await fetch('/api/production-files')
      const data = await response.json()
      if (response.ok) {
        setFiles(data.files)
      }
    } catch (error) {
      console.error('Failed to fetch files:', error)
      // Demo mode - mock data
      setFiles([
        {
          _id: 'demo-1',
          fileNumber: 'PROD-2025-001',
          description: 'תיק ייצור ראשון - Demo',
          customerName: 'לקוח לדוגמה',
          status: 'active',
          stoneCount: 0,
          createdAt: new Date().toISOString()
        }
      ])
    }
  }

  const fetchActiveFile = async () => {
    try {
      const response = await fetch('/api/production-files/active/current')
      const data = await response.json()
      if (response.ok) {
        setActiveFile(data.file)
      }
    } catch (error) {
      console.error('No active file found')
      // Demo mode - create mock active file
      const mockFile = {
        _id: 'demo-active',
        fileNumber: 'PROD-2025-001',
        description: 'תיק ייצור פעיל - Demo Mode',
        status: 'active',
        stoneCount: 0,
        createdAt: new Date().toISOString()
      }
      setActiveFile(mockFile)
      setFiles([mockFile])
    }
  }

  const handleCreateFile = async () => {
    if (!newFile.fileNumber) {
      alert('נא להזין מספר תיק')
      return
    }

    try {
      const response = await fetch('/api/production-files', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newFile)
      })

      const data = await response.json()

      if (response.ok) {
        alert(`✅ תיק ייצור ${data.file.fileNumber} נוצר בהצלחה!`)
        setShowCreateModal(false)
        setNewFile({ fileNumber: '', description: '', customerName: '', expectedStones: '' })
        fetchFiles()
        fetchActiveFile()
      } else {
        alert(`❌ ${data.error}`)
      }
    } catch (error) {
      // Demo mode - create locally
      const mockNewFile = {
        _id: `demo-${Date.now()}`,
        ...newFile,
        status: 'active',
        stoneCount: 0,
        createdAt: new Date().toISOString()
      }
      
      // Save to localStorage for demo mode
      localStorage.setItem('demoActiveFile', JSON.stringify(mockNewFile))
      
      setActiveFile(mockNewFile)
      setFiles([mockNewFile, ...files.filter(f => f._id !== 'demo-active')])
      setShowCreateModal(false)
      setNewFile({ fileNumber: '', description: '', customerName: '', expectedStones: '' })
      alert(`✅ תיק ייצור ${mockNewFile.fileNumber} נוצר בהצלחה!\n\n⚠️ Demo Mode - התקן MongoDB לשמירה קבועה`)
    }
  }

  const handleActivateFile = async (fileId) => {
    if (!confirm('האם להפוך תיק זה לפעיל? תיקים אחרים יועברו להשהיה.')) {
      return
    }

    try {
      const response = await fetch(`/api/production-files/${fileId}/activate`, {
        method: 'POST'
      })

      if (response.ok) {
        alert('✅ התיק הופעל בהצלחה')
        fetchFiles()
        fetchActiveFile()
      }
    } catch (error) {
      alert('❌ שגיאה בהפעלת תיק')
    }
  }

  const getStatusBadge = (status) => {
    const styles = {
      active: 'bg-green-100 text-green-800',
      paused: 'bg-yellow-100 text-yellow-800',
      completed: 'bg-blue-100 text-blue-800',
      archived: 'bg-gray-100 text-gray-800'
    }
    const labels = {
      active: 'פעיל',
      paused: 'מושהה',
      completed: 'הושלם',
      archived: 'בארכיב'
    }
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
        {labels[status]}
      </span>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">ניהול תיקי ייצור</h1>
            <p className="text-gray-600">
              {activeFile ? (
                <span className="text-green-600 font-medium">
                  ✅ תיק פעיל: {activeFile.fileNumber}
                </span>
              ) : (
                <span className="text-red-600 font-medium">
                  ⚠️ אין תיק פעיל - יש ליצור תיק חדש
                </span>
              )}
            </p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-primary"
          >
            <FolderPlus className="h-4 w-4 ml-1" />
            תיק חדש
          </button>
        </div>
      </div>

      {/* Active File Card */}
      {activeFile && (
        <div className="card bg-green-50 border-2 border-green-300">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-4 space-x-reverse">
              <div className="p-3 bg-green-500 rounded-lg">
                <Folder className="h-8 w-8 text-white" />
              </div>
              <div>
                <div className="flex items-center space-x-2 space-x-reverse mb-2">
                  <h2 className="text-xl font-bold text-gray-900">{activeFile.fileNumber}</h2>
                  {getStatusBadge(activeFile.status)}
                </div>
                <p className="text-gray-700 mb-2">{activeFile.description || 'אין תיאור'}</p>
                {activeFile.customerName && (
                  <p className="text-sm text-gray-600">לקוח: {activeFile.customerName}</p>
                )}
                <p className="text-sm text-gray-500 mt-2">
                  נוצר: {new Date(activeFile.createdAt).toLocaleDateString('he-IL')}
                </p>
              </div>
            </div>
            <div className="text-left">
              <div className="text-3xl font-bold text-green-600">
                {activeFile.stoneCount || 0}
              </div>
              <div className="text-sm text-gray-600">אבנים בתיק</div>
            </div>
          </div>
        </div>
      )}

      {/* All Files */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">כל תיקי הייצור</h2>
        <div className="space-y-3">
          {files.map((file) => (
            <div
              key={file._id}
              className={`p-4 rounded-lg border-2 transition-all ${
                file.status === 'active'
                  ? 'border-green-300 bg-green-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 space-x-reverse mb-2">
                    <h3 className="font-semibold text-gray-900">{file.fileNumber}</h3>
                    {getStatusBadge(file.status)}
                    {file.status === 'active' && (
                      <span className="text-xs text-green-600 font-medium">● תיק נוכחי</span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{file.description}</p>
                  <div className="flex items-center space-x-4 space-x-reverse text-xs text-gray-500">
                    <span>{file.stoneCount || 0} אבנים</span>
                    <span>{new Date(file.createdAt).toLocaleDateString('he-IL')}</span>
                    {file.customerName && <span>לקוח: {file.customerName}</span>}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2 space-x-reverse">
                  {file.status !== 'active' && file.status !== 'archived' && (
                    <button
                      onClick={() => handleActivateFile(file._id)}
                      className="p-2 text-green-600 hover:bg-green-100 rounded"
                      title="הפעל תיק"
                    >
                      <Play className="h-5 w-5" />
                    </button>
                  )}
                  {file.status === 'active' && (
                    <span className="text-green-600 font-medium text-sm">פעיל כעת</span>
                  )}
                </div>
              </div>
            </div>
          ))}

          {files.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <Folder className="h-16 w-16 mx-auto mb-3 opacity-30" />
              <p>אין תיקי ייצור במערכת</p>
              <p className="text-sm mt-1">לחץ על "תיק חדש" כדי להתחיל</p>
            </div>
          )}
        </div>
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">יצירת תיק ייצור חדש</h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  מספר תיק *
                </label>
                <input
                  type="text"
                  value={newFile.fileNumber}
                  onChange={(e) => setNewFile({ ...newFile, fileNumber: e.target.value })}
                  className="input-field"
                  placeholder="לדוגמה: PROD-2025-001"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  תיאור
                </label>
                <input
                  type="text"
                  value={newFile.description}
                  onChange={(e) => setNewFile({ ...newFile, description: e.target.value })}
                  className="input-field"
                  placeholder="תיאור התיק"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  שם לקוח
                </label>
                <input
                  type="text"
                  value={newFile.customerName}
                  onChange={(e) => setNewFile({ ...newFile, customerName: e.target.value })}
                  className="input-field"
                  placeholder="שם הלקוח (אופציונלי)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  כמות אבנים משוערת
                </label>
                <input
                  type="number"
                  value={newFile.expectedStones}
                  onChange={(e) => setNewFile({ ...newFile, expectedStones: e.target.value })}
                  className="input-field"
                  placeholder="0"
                />
              </div>

              <div className="flex space-x-3 space-x-reverse pt-4">
                <button
                  onClick={handleCreateFile}
                  className="btn-primary flex-1"
                >
                  <CheckCircle2 className="h-4 w-4 ml-1" />
                  צור תיק
                </button>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="btn-secondary flex-1"
                >
                  ביטול
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Important Notice */}
      <div className="card bg-blue-50 border-2 border-blue-200">
        <div className="flex items-start space-x-3 space-x-reverse">
          <div className="p-2 bg-blue-500 rounded-lg">
            <Clock className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-blue-900 mb-2">חשוב לדעת:</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• <strong>חובה</strong> לפתוח תיק ייצור פעיל לפני ייבוא אבנים</li>
              <li>• רק תיק אחד יכול להיות פעיל בכל זמן נתון</li>
              <li>• כל ייבוא אבנים ישמר אוטומטית בתיק הפעיל</li>
              <li>• לא ניתן לסגור תיק כל עוד יש בו אבנים פתוחות</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductionFileManagement

