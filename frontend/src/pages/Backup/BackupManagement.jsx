
import React, { useState } from 'react'
import { Download, Upload, Clock, CheckCircle2, AlertCircle, Settings } from 'lucide-react'

const BackupManagement = () => {
  const [selectedBackup, setSelectedBackup] = useState(null)
  const [showSettings, setShowSettings] = useState(false)

  // Mock data
  const backups = [
    {
      id: 1,
      backupId: 'backup-2024-01-15T08-30-00Z',
      backupType: 'scheduled',
      data: {
        stones: { count: 1248, size: '45.2 MB' },
        workers: { count: 24, size: '1.8 MB' },
        certificates: { count: 89, size: '12.7 MB' },
        totalSize: '59.7 MB'
      },
      storage: {
        location: 'cloud_google',
        path: '/backups/daily/2024-01-15'
      },
      status: 'completed',
      result: {
        startedAt: '2024-01-15T08:30:00',
        completedAt: '2024-01-15T08:35:23',
        duration: 323,
        verification: {
          verified: true,
          verifiedAt: '2024-01-15T08:36:00'
        }
      },
      metadata: {
        description: 'גיבוי יומי אוטומטי',
        tags: ['daily', 'auto']
      }
    },
    {
      id: 2,
      backupId: 'backup-2024-01-14T20-15-00Z',
      backupType: 'manual',
      data: {
        stones: { count: 1201, size: '43.8 MB' },
        workers: { count: 24, size: '1.8 MB' },
        certificates: { count: 85, size: '12.1 MB' },
        totalSize: '57.7 MB'
      },
      storage: {
        location: 'local',
        path: '/backups/manual/2024-01-14'
      },
      status: 'completed',
      result: {
        startedAt: '2024-01-14T20:15:00',
        completedAt: '2024-01-14T20:18:45',
        duration: 225,
        verification: {
          verified: true,
          verifiedAt: '2024-01-14T20:19:00'
        }
      },
      metadata: {
        description: 'גיבוי לפני עדכון מערכת',
        tags: ['manual', 'pre-update']
      }
    }
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="h-4 w-4 text-green-500" />
      case 'in_progress':
        return <Clock className="h-4 w-4 text-blue-500" />
      case 'failed':
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800'
      case 'in_progress': return 'bg-blue-100 text-blue-800'
      case 'failed': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getLocationIcon = (location) => {
    switch (location) {
      case 'cloud_google': return '☁️'
      case 'local': return '💾'
      case 'cloud_aws': return '☁️'
      default: return '📁'
    }
  }

  const handleCreateBackup = async () => {
    // Logic to create backup
    alert('גיבוי חדש נוצר בהצלחה!')
  }

  const handleRestoreBackup = async (backupId) => {
    if (window.confirm('האם אתה בטוח שברצונך לשחזר מגיבוי זה? פעולה זו עלולה להחליף נתונים קיימים.')) {
      // Logic to restore backup
      alert('שחזור החל...')
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">ניהול גיבויים</h1>
            <p className="text-gray-600">גיבוי אוטומטי ויכולת שחזור למערכת</p>
          </div>
          <div className="flex space-x-3 space-x-reverse">
            <button 
              onClick={() => setShowSettings(true)}
              className="btn-secondary"
            >
              <Settings className="h-4 w-4 ml-1" />
              הגדרות
            </button>
            <button 
              onClick={handleCreateBackup}
              className="btn-primary"
            >
              <Download className="h-4 w-4 ml-1" />
              צור גיבוי עכשיו
            </button>
          </div>
        </div>
      </div>

      {/* Backup Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card text-center">
          <div className="text-2xl font-bold text-gray-900 mb-1">{backups.length}</div>
          <div className="text-sm text-gray-600">גיבויים זמינים</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-gray-900 mb-1">59.7 MB</div>
          <div className="text-sm text-gray-600">גודל גיבוי אחרון</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-gray-900 mb-1">24</div>
          <div className="text-sm text-gray-600">פועלים מגובים</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-gray-900 mb-1">1,248</div>
          <div className="text-sm text-gray-600">אבנים מגובות</div>
        </div>
      </div>

      {/* Backups List */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">גיבויים אחרונים</h3>
        <div className="space-y-4">
          {backups.map((backup) => (
            <div key={backup.id} className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors duration-200">
              <div className="flex items-center justify-between">
                {/* Backup Info */}
                <div className="flex items-center space-x-4 space-x-reverse">
                  <div className="text-2xl">
                    {getLocationIcon(backup.storage.location)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{backup.backupId}</h4>
                    <p className="text-sm text-gray-600">
                      {backup.metadata.description} • {backup.data.totalSize}
                    </p>
                  </div>
                </div>

                {/* Status and Actions */}
                <div className="flex items-center space-x-4 space-x-reverse">
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(backup.status)}`}>
                    {getStatusIcon(backup.status)}
                    <span className="mr-1">
                      {backup.status === 'completed' ? 'הושלם' : 
                       backup.status === 'in_progress' ? 'בתהליך' : 'נכשל'}
                    </span>
                  </div>

                  <div className="flex space-x-2 space-x-reverse">
                    <button 
                      onClick={() => setSelectedBackup(backup)}
                      className="btn-secondary text-sm"
                    >
                      פרטים
                    </button>
                    <button 
                      onClick={() => handleRestoreBackup(backup.backupId)}
                      className="btn-primary text-sm"
                    >
                      <Upload className="h-4 w-4 ml-1" />
                      שחזר
                    </button>
                  </div>
                </div>
              </div>

              {/* Additional Details */}
              <div className="mt-3 pt-3 border-t border-gray-200 grid grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">סוג:</span>
                  <div className="font-medium capitalize">
                    {backup.backupType === 'scheduled' ? 'אוטומטי' : 'ידני'}
                  </div>
                </div>
                <div>
                  <span className="text-gray-600">תאריך:</span>
                  <div className="font-medium">
                    {new Date(backup.result.startedAt).toLocaleDateString('he-IL')}
                  </div>
                </div>
                <div>
                  <span className="text-gray-600">משך:</span>
                  <div className="font-medium">
                    {Math.round(backup.result.duration / 60)} דקות
                  </div>
                </div>
                <div>
                  <span className="text-gray-600">מיקום:</span>
                  <div className="font-medium">
                    {backup.storage.location === 'cloud_google' ? 'Google Cloud' :
                     backup.storage.location === 'local' ? 'מקומי' : 'AWS'}
                  </div>
                </div>
              </div>

              {/* Data Summary */}
              <div className="mt-3 grid grid-cols-4 gap-2 text-xs">
                <div className="text-center p-2 bg-blue-50 rounded">
                  <div className="font-semibold text-blue-900">{backup.data.stones.count}</div>
                  <div className="text-blue-700">אבנים</div>
                </div>
                <div className="text-center p-2 bg-green-50 rounded">
                  <div className="font-semibold text-green-900">{backup.data.workers.count}</div>
                  <div className="text-green-700">פועלים</div>
                </div>
                <div className="text-center p-2 bg-purple-50 rounded">
                  <div className="font-semibold text-purple-900">{backup.data.certificates.count}</div>
                  <div className="text-purple-700">תעודות</div>
                </div>
                <div className="text-center p-2 bg-yellow-50 rounded">
                  <div className="font-semibold text-yellow-900">{backup.data.totalSize}</div>
                  <div className="text-yellow-700">סה"כ</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Backup Details Modal */}
      {selectedBackup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-medium text-gray-900">פרטי גיבוי</h3>
                <button 
                  onClick={() => setSelectedBackup(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      מזהה גיבוי
                    </label>
                    <div className="font-mono text-sm bg-gray-50 p-2 rounded">
                      {selectedBackup.backupId}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      סוג גיבוי
                    </label>
                    <div className="capitalize">{selectedBackup.backupType}</div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    תיאור
                  </label>
                  <div>{selectedBackup.metadata.description}</div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    מיקום אחסון
                  </label>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <span className="text-xl">{getLocationIcon(selectedBackup.storage.location)}</span>
                    <span>
                      {selectedBackup.storage.location === 'cloud_google' ? 'Google Cloud' :
                       selectedBackup.storage.location === 'local' ? 'אחסון מקומי' : 'AWS'}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      התחיל ב
                    </label>
                    <div>{new Date(selectedBackup.result.startedAt).toLocaleString('he-IL')}</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      הסתיים ב
                    </label>
                    <div>{new Date(selectedBackup.result.completedAt).toLocaleString('he-IL')}</div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200 flex space-x-3 space-x-reverse">
                  <button 
                    onClick={() => handleRestoreBackup(selectedBackup.backupId)}
                    className="btn-primary flex-1"
                  >
                    <Upload className="h-4 w-4 ml-1" />
                    שחזר מגיבוי זה
                  </button>
                  <button 
                    onClick={() => setSelectedBackup(null)}
                    className="btn-secondary flex-1"
                  >
                    סגור
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BackupManagement