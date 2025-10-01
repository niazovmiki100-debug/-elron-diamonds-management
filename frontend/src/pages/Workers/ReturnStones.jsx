import React, { useState } from 'react'
import { Scan, CheckCircle2, AlertCircle, Weight, Clock, DollarSign } from 'lucide-react'

const ReturnStones = () => {
  const [scannedBarcode, setScannedBarcode] = useState('')
  const [stone, setStone] = useState(null)
  const [workerId, setWorkerId] = useState('')
  const [actualWeight, setActualWeight] = useState('')
  const [workDuration, setWorkDuration] = useState('')
  const [qualityNotes, setQualityNotes] = useState('')
  const [paymentAmount, setPaymentAmount] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  // Mock workers list
  const workers = [
    { id: 'worker1', name: 'אריק' },
    { id: 'worker2', name: 'ישראל' },
    { id: 'worker3', name: 'אבנר' },
    { id: 'worker4', name: 'אמיל' },
    { id: 'worker5', name: 'רמי' }
  ]

  const handleScanBarcode = async () => {
    if (!scannedBarcode || !workerId) {
      setError('נא להזין ברקוד ולבחור פועל')
      return
    }

    setError('')
    setIsProcessing(true)

    try {
      const response = await fetch('/api/stones/scan/return', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          barcode: scannedBarcode,
          workerId
        }),
      })

      const result = await response.json()

      if (response.ok) {
        setStone(result.stone)
        // Auto-fill weight
        setActualWeight(result.stone.currentWeight)
      } else {
        setError(result.error || 'לא נמצאה אבן עם ברקוד זה')
        setStone(null)
      }
    } catch (err) {
      setError('שגיאה בחיבור לשרת')
      setStone(null)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleReturnStone = async () => {
    if (!stone) {
      setError('סרוק ברקוד קודם')
      return
    }

    if (!actualWeight || parseFloat(actualWeight) <= 0) {
      setError('נא להזין משקל תקין')
      return
    }

    setIsProcessing(true)
    setError('')

    try {
      const response = await fetch(`/api/stones/${stone._id}/return-from-worker`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          workerId,
          actualWeight: parseFloat(actualWeight),
          workDuration: parseFloat(workDuration) || null,
          qualityNotes,
          paymentAmount: parseFloat(paymentAmount) || null
        }),
      })

      const result = await response.json()

      if (response.ok) {
        setSuccess(true)
        setScannedBarcode('')
        setStone(null)
        setActualWeight('')
        setWorkDuration('')
        setQualityNotes('')
        setPaymentAmount('')
        
        alert(`✅ אבן ${result.stone.serialNumber} הוחזרה בהצלחה!\n${result.workerCredited > 0 ? `זוכה: ₪${result.workerCredited}` : ''}`)
      } else {
        setError(result.error || 'שגיאה בהחזרת האבן')
      }
    } catch (err) {
      setError('שגיאה בחיבור לשרת')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">החזרת אבנים מפועל</h1>
        <p className="text-gray-600 mb-6">
          סרוק ברקוד כדי לאשר החזרת אבן מהפועל למערכת
        </p>

        {/* Worker Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            בחר פועל *
          </label>
          <select
            value={workerId}
            onChange={(e) => setWorkerId(e.target.value)}
            className="input-field"
            required
          >
            <option value="">בחר פועל</option>
            {workers.map(worker => (
              <option key={worker.id} value={worker.id}>{worker.name}</option>
            ))}
          </select>
        </div>

        {/* Barcode Scanner */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            ברקוד האבן *
          </label>
          <div className="flex space-x-3 space-x-reverse">
            <input
              type="text"
              value={scannedBarcode}
              onChange={(e) => setScannedBarcode(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleScanBarcode()}
              placeholder="סרוק או הקלד מספר סידורי"
              className="input-field flex-1"
              autoFocus
            />
            <button
              onClick={handleScanBarcode}
              disabled={!scannedBarcode || !workerId || isProcessing}
              className="btn-primary disabled:opacity-50"
            >
              <Scan className="h-4 w-4 ml-1" />
              סרוק
            </button>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start">
            <AlertCircle className="h-5 w-5 text-red-600 ml-3 flex-shrink-0 mt-0.5" />
            <div className="text-red-800">{error}</div>
          </div>
        )}

        {/* Stone Details (after scan) */}
        {stone && (
          <div className="mb-6 p-6 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-medium text-blue-900">אבן זוהתה בהצלחה</h3>
                <p className="text-sm text-blue-700">מספר סידורי: {stone.serialNumber}</p>
              </div>
              <CheckCircle2 className="h-8 w-8 text-green-500" />
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-blue-700">משקל נוכחי:</span>
                <div className="font-medium text-blue-900">{stone.currentWeight} CT</div>
              </div>
              <div>
                <span className="text-blue-700">צורה:</span>
                <div className="font-medium text-blue-900">{stone.shape}</div>
              </div>
              <div>
                <span className="text-blue-700">שלב עבודה:</span>
                <div className="font-medium text-blue-900">{stone.currentStage || 'לא הוגדר'}</div>
              </div>
              <div>
                <span className="text-blue-700">סטטוס:</span>
                <div className="font-medium text-blue-900">{stone.status}</div>
              </div>
            </div>

            {/* Return Form */}
            <div className="mt-6 pt-6 border-t border-blue-200">
              <h4 className="font-medium text-blue-900 mb-4">פרטי החזרה</h4>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-blue-700 mb-2">
                    <Weight className="h-4 w-4 inline ml-1" />
                    משקל בפועל (CT) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={actualWeight}
                    onChange={(e) => setActualWeight(e.target.value)}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-blue-700 mb-2">
                    <Clock className="h-4 w-4 inline ml-1" />
                    זמן עבודה (שעות)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={workDuration}
                    onChange={(e) => setWorkDuration(e.target.value)}
                    className="input-field"
                    placeholder="אופציונלי"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-blue-700 mb-2">
                    <DollarSign className="h-4 w-4 inline ml-1" />
                    סכום לזיכוי (₪)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    className="input-field"
                    placeholder="אופציונלי"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-blue-700 mb-2">
                    הערות איכות
                  </label>
                  <textarea
                    value={qualityNotes}
                    onChange={(e) => setQualityNotes(e.target.value)}
                    className="input-field"
                    rows="3"
                    placeholder="הערות על העבודה שבוצעה..."
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="mt-6 flex space-x-3 space-x-reverse">
                <button
                  onClick={handleReturnStone}
                  disabled={!actualWeight || isProcessing}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <CheckCircle2 className="h-4 w-4 ml-1" />
                  אשר החזרה
                </button>
                <button
                  onClick={() => {
                    setStone(null)
                    setScannedBarcode('')
                    setActualWeight('')
                    setWorkDuration('')
                    setQualityNotes('')
                    setPaymentAmount('')
                    setError('')
                  }}
                  className="btn-secondary"
                >
                  ביטול
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <h3 className="font-medium text-gray-900 mb-2">הוראות שימוש</h3>
          <ol className="list-decimal list-inside space-y-1 text-sm text-gray-700">
            <li>בחר את הפועל שמחזיר את האבן</li>
            <li>סרוק את הברקוד של האבן (או הקלד מספר סידורי)</li>
            <li>אשר את פרטי האבן שמוצגים</li>
            <li>הזן משקל בפועל לאחר העבודה</li>
            <li>הוסף הערות איכות אם נדרש</li>
            <li>לחץ "אשר החזרה" - הפועל יזוכה אוטומטית</li>
          </ol>
        </div>
      </div>
    </div>
  )
}

export default ReturnStones

