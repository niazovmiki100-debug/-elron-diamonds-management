
import React, { useState } from 'react'
import { Scissors, QrCode, Scale, Search } from 'lucide-react'

const StoneManagement = () => {
  const [selectedStone, setSelectedStone] = useState(null)
  const [splitMode, setSplitMode] = useState(false)
  const [newStones, setNewStones] = useState([{ serialNumber: '', originalWeight: '', shape: '' }])
  const [parentNewWeight, setParentNewWeight] = useState('')

  // Mock data - in real app this would come from API
  const stones = [
    { id: 1, serialNumber: 'DIAM-001', originalWeight: 2.5, currentWeight: 2.5, shape: 'Round', status: 'new' },
    { id: 2, serialNumber: 'DIAM-002', originalWeight: 1.8, currentWeight: 1.8, shape: 'Oval', status: 'new' },
    { id: 3, serialNumber: 'DIAM-003', originalWeight: 3.2, currentWeight: 3.2, shape: 'Princess', status: 'new' }
  ]

  const handleSplitStone = async () => {
    if (!selectedStone) return

    const totalNewWeight = newStones.reduce((sum, stone) => sum + parseFloat(stone.originalWeight || 0), 0)
    const parentWeight = parseFloat(parentNewWeight || 0)
    const totalAfterSplit = totalNewWeight + parentWeight


    try {
      const response = await fetch(`/api/stones/${selectedStone.id}/split`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          newStones: newStones.map(stone => ({
            originalWeight: parseFloat(stone.originalWeight),
            shape: stone.shape || selectedStone.shape,
            notes: `נוצר מפיצול אבן ${selectedStone.serialNumber}`
          })),
          parentNewWeight: parentWeight,
          notes: `פוצלה אבן ${selectedStone.serialNumber} - משקל מקורי: ${selectedStone.originalWeight} CT, משקל אחרי פיצול: ${totalAfterSplit} CT`
        }),
      })

      const result = await response.json()

      if (response.ok) {
        alert('אבן פוצלה בהצלחה!')
        setSplitMode(false)
        setSelectedStone(null)
        setNewStones([{ serialNumber: '', originalWeight: '', shape: '' }])
        setParentNewWeight('')
      } else {
        alert(`שגיאה בפיצול: ${result.error}`)
      }
    } catch (error) {
      alert('שגיאה בחיבור לשרת')
    }
  }

  const addNewStone = () => {
    setNewStones([...newStones, { serialNumber: '', originalWeight: '', shape: '' }])
  }

  const removeNewStone = (index) => {
    setNewStones(newStones.filter((_, i) => i !== index))
  }

  const updateNewStone = (index, field, value) => {
    const updated = [...newStones]
    updated[index][field] = value
    setNewStones(updated)
  }

  const totalNewWeight = newStones.reduce((sum, stone) => sum + parseFloat(stone.originalWeight || 0), 0)
  const totalAfterSplit = totalNewWeight + parseFloat(parentNewWeight || 0)

  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">ניהול אבנים</h1>
        <p className="text-gray-600 mb-6">
          צפייה, עדכון ופיצול אבנים במערכת
        </p>

        {/* חיפוש ובחירת אבן */}
        <div className="mb-6">
          <div className="flex items-center space-x-4 space-x-reverse">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="חיפוש לפי מספר סידורי..."
                  className="input-field pr-10"
                />
              </div>
            </div>
            <button className="btn-secondary">
              חפש
            </button>
          </div>
        </div>

        {/* רשימת אבנים */}
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">אבנים פעילות</h3>
          <div className="bg-gray-50 rounded-lg p-4 max-h-96 overflow-y-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="table-header">מספר סידורי</th>
                  <th className="table-header">משקל מקורי</th>
                  <th className="table-header">משקל נוכחי</th>
                  <th className="table-header">צורה</th>
                  <th className="table-header">סטטוס</th>
                  <th className="table-header">פעולות</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {stones.map((stone) => (
                  <tr 
                    key={stone.id}
                    className={selectedStone?.id === stone.id ? 'bg-blue-50' : 'hover:bg-gray-50'}
                  >
                    <td className="table-cell font-mono">{stone.serialNumber}</td>
                    <td className="table-cell">{stone.originalWeight} CT</td>
                    <td className="table-cell">{stone.currentWeight} CT</td>
                    <td className="table-cell">{stone.shape}</td>
                    <td className="table-cell">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {stone.status}
                      </span>
                    </td>
                    <td className="table-cell">
                      <div className="flex space-x-2 space-x-reverse">
                        <button
                          onClick={() => {
                            setSelectedStone(stone)
                            setSplitMode(true)
                          }}
                          className="inline-flex items-center px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                          <Scissors className="h-4 w-4 ml-1" />
                          פיצול
                        </button>
                        <button
                          onClick={() => setSelectedStone(stone)}
                          className="inline-flex items-center px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                          <QrCode className="h-4 w-4 ml-1" />
                          ברקוד
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* פיצול אבן */}
        {splitMode && selectedStone && (
          <div className="card border-2 border-blue-200 bg-blue-50">
            <h3 className="text-lg font-medium text-blue-900 mb-4">
              פיצול אבן: {selectedStone.serialNumber}
            </h3>

            {/* אבן מקורית */}
            <div className="mb-6 p-4 bg-white rounded-lg border">
              <h4 className="font-medium text-gray-900 mb-2">אבן מקורית</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">מספר סידורי:</span>
                  <div className="font-mono">{selectedStone.serialNumber}</div>
                </div>
                <div>
                  <span className="text-gray-600">משקל מקורי:</span>
                  <div>{selectedStone.originalWeight} CT</div>
                </div>
                <div>
                  <span className="text-gray-600">צורה:</span>
                  <div>{selectedStone.shape}</div>
                </div>
              </div>
            </div>

            {/* משקל אבן האם אחרי פיצול */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                משקל אבן האם אחרי פיצול (אופציונלי - ניתן להשאיר 0)
              </label>
              <input
                type="number"
                step="0.01"
                value={parentNewWeight}
                onChange={(e) => setParentNewWeight(e.target.value)}
                className="input-field"
                placeholder="0.00"
              />
            </div>

            {/* אבנים חדשות */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-gray-900">אבנים חדשות שיווצרו</h4>
                <button
                  onClick={addNewStone}
                  className="btn-secondary text-sm"
                >
                  + הוסף אבן
                </button>
              </div>

              {newStones.map((stone, index) => (
                <div key={index} className="flex items-end space-x-4 space-x-reverse mb-4 p-4 bg-white rounded-lg border">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      משקל אבן {index + 1} (CT)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={stone.originalWeight}
                      onChange={(e) => updateNewStone(index, 'originalWeight', e.target.value)}
                      className="input-field"
                      placeholder="0.00"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      צורה
                    </label>
                    <select
                      value={stone.shape}
                      onChange={(e) => updateNewStone(index, 'shape', e.target.value)}
                      className="input-field"
                    >
                      <option value="">בחר צורה</option>
                      <option value="Round">Round</option>
                      <option value="Princess">Princess</option>
                      <option value="Emerald">Emerald</option>
                      <option value="Oval">Oval</option>
                      <option value="Cushion">Cushion</option>
                      <option value="Radiant">Radiant</option>
                    </select>
                  </div>
                  {newStones.length > 1 && (
                    <button
                      onClick={() => removeNewStone(index)}
                      className="btn-secondary text-sm bg-red-50 border-red-200 text-red-700 hover:bg-red-100"
                    >
                      מחק
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* סיכום פיצול */}
            <div className="mb-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <h4 className="font-medium text-yellow-900 mb-2">סיכום פיצול</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-yellow-700">משקל מקורי:</span>
                  <div className="font-medium">{selectedStone.originalWeight} CT</div>
                </div>
                <div>
                  <span className="text-yellow-700">משקל אחרי פיצול:</span>
                  <div className="font-medium">{totalAfterSplit.toFixed(2)} CT</div>
                </div>
                <div>
                  <span className="text-yellow-700">פחת/יתרה:</span>
                  <div className={`font-medium ${
                    totalAfterSplit < selectedStone.originalWeight ? 'text-red-600' : 
                    totalAfterSplit > selectedStone.originalWeight ? 'text-green-600' : 'text-yellow-600'
                  }`}>
                    {(totalAfterSplit - selectedStone.originalWeight).toFixed(2)} CT
                    {totalAfterSplit < selectedStone.originalWeight && ' (פחת)'}
                    {totalAfterSplit > selectedStone.originalWeight && ' (יתרה)'}
                  </div>
                </div>
              </div>
            </div>

            {/* כפתורי פעולה */}
            <div className="flex space-x-3 space-x-reverse">
              <button
                onClick={handleSplitStone}
                disabled={newStones.length === 0 || newStones.some(s => !s.originalWeight)}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Scissors className="h-4 w-4 ml-1" />
                בצע פיצול
              </button>
              <button
                onClick={() => {
                  setSplitMode(false)
                  setSelectedStone(null)
                  setNewStones([{ serialNumber: '', originalWeight: '', shape: '' }])
                  setParentNewWeight('')
                }}
                className="btn-secondary"
              >
                ביטול
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default StoneManagement