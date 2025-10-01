
import React from 'react'
import { Download, Printer, QrCode, Barcode } from 'lucide-react'

const BarcodeViewer = ({ stone, onClose }) => {
  if (!stone || !stone.barcode) return null

  const handlePrint = () => {
    const printWindow = window.open('', '_blank')
    printWindow.document.write(`
      <html>
        <head>
          <title>ברקוד - ${stone.serialNumber}</title>
          <style>
            body { font-family: Arial; text-align: center; direction: rtl; padding: 20px; }
            .barcode-container { margin: 10px; display: inline-block; }
            .info { margin: 10px 0; }
          </style>
        </head>
        <body>
          <h2>יהלומי אלרון - ברקוד אבן</h2>
          <div class="info">
            <strong>מספר סידורי:</strong> ${stone.serialNumber}<br>
            ${stone.currentWeight ? `<strong>משקל:</strong> ${stone.currentWeight} CT<br>` : ''}
            ${stone.shape ? `<strong>צורה:</strong> ${stone.shape}` : ''}
          </div>
          <div class="barcode-container">
            <h3>QR Code</h3>
            <img src="${stone.barcode.qrCode}" alt="QR Code" style="width: 150px; height: 150px;">
          </div>
          <div class="barcode-container">
            <h3>CODE 128</h3>
            <img src="${stone.barcode.code128}" alt="CODE 128" style="height: 80px;">
          </div>
        </body>
      </html>
    `)
    printWindow.document.close()
    printWindow.print()
  }

  const handleDownload = (type) => {
    const link = document.createElement('a')
    link.href = type === 'qr' ? stone.barcode.qrCode : stone.barcode.code128
    link.download = `${stone.serialNumber}-${type === 'qr' ? 'qrcode' : 'barcode'}.png`
    link.click()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">ברקודים - {stone.serialNumber}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            ✕
          </button>
        </div>

        <div className="space-y-6">
          {/* QR Code */}
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <QrCode className="h-5 w-5 text-gray-600 ml-1" />
              <span className="text-sm font-medium text-gray-700">QR Code</span>
            </div>
            <img 
              src={stone.barcode.qrCode} 
              alt="QR Code" 
              className="mx-auto border rounded-lg"
            />
            <button
              onClick={() => handleDownload('qr')}
              className="btn-secondary mt-2 text-sm"
            >
              <Download className="h-4 w-4 ml-1" />
              הורד QR
            </button>
          </div>

          {/* CODE 128 */}
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Barcode className="h-5 w-5 text-gray-600 ml-1" />
              <span className="text-sm font-medium text-gray-700">CODE 128</span>
            </div>
            <img 
              src={stone.barcode.code128} 
              alt="CODE 128" 
              className="mx-auto border rounded-lg"
            />
            <button
              onClick={() => handleDownload('barcode')}
              className="btn-secondary mt-2 text-sm"
            >
              <Download className="h-4 w-4 ml-1" />
              הורד ברקוד
            </button>
          </div>

          {/* פרטי האבן */}
          <div className="bg-gray-50 rounded-lg p-4 text-sm">
            <div className="grid grid-cols-2 gap-2">
              <div className="text-gray-600">מספר סידורי:</div>
              <div className="font-mono">{stone.serialNumber}</div>
              
              {stone.currentWeight && (
                <>
                  <div className="text-gray-600">משקל:</div>
                  <div>{stone.currentWeight} CT</div>
                </>
              )}
              
              {stone.shape && (
                <>
                  <div className="text-gray-600">צורה:</div>
                  <div>{stone.shape}</div>
                </>
              )}
            </div>
          </div>

          {/* כפתורי פעולה */}
          <div className="flex space-x-3 space-x-reverse">
            <button
              onClick={handlePrint}
              className="btn-primary flex-1"
            >
              <Printer className="h-4 w-4 ml-1" />
              הדפס ברקודים
            </button>
            <button
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              סגור
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BarcodeViewer