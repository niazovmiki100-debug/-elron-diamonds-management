
import QRCode from 'qrcode'
import barcode from 'jsbarcode'

class BarcodeService {
  // יצירת QR code מבסיס 64
  async generateQRCode(serialNumber) {
    try {
      const qrCodeDataUrl = await QRCode.toDataURL(serialNumber, {
        width: 200,
        height: 200,
        margin: 1,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      })
      return qrCodeDataUrl
    } catch (error) {
      console.error('Error generating QR code:', error)
      throw new Error('Failed to generate QR code')
    }
  }

  // יצירת CODE 128 מבסיס 64
  async generateCode128(serialNumber) {
    return new Promise((resolve, reject) => {
      try {
        const canvas = document.createElement('canvas')
        barcode(canvas, serialNumber, {
          format: 'CODE128',
          width: 2,
          height: 60,
          displayValue: true,
          fontOptions: 'bold',
          font: 'Arial',
          textAlign: 'center',
          textMargin: 5,
          fontSize: 14,
          background: '#ffffff',
          lineColor: '#000000'
        })
        
        resolve(canvas.toDataURL())
      } catch (error) {
        console.error('Error generating CODE128:', error)
        reject(new Error('Failed to generate CODE128'))
      }
    })
  }

  // יצירת שני סוגי הברקודים
  async generateBarcodes(serialNumber) {
    try {
      const [qrCode, code128] = await Promise.all([
        this.generateQRCode(serialNumber),
        this.generateCode128(serialNumber)
      ])

      return {
        qrCode,
        code128,
        serialNumber
      }
    } catch (error) {
      console.error('Error generating barcodes:', error)
      throw error
    }
  }

  // יצירת HTML להדפסת מדבקות ברקוד
  generateBarcodeSticker(serialNumber, qrCode, code128, weight = null, shape = null) {
    return `
      <div style="
        width: 50mm;
        height: 30mm;
        border: 1px solid #ccc;
        padding: 2mm;
        font-family: Arial;
        text-align: center;
        direction: rtl;
      ">
        <div style="margin-bottom: 1mm;">
          <strong>יהלומי אלרון</strong><br>
          <small>${serialNumber}</small>
        </div>
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <img src="${qrCode}" style="width: 15mm; height: 15mm;" alt="QR Code">
          <img src="${code128}" style="height: 12mm;" alt="CODE128">
        </div>
        ${weight ? `<div style="margin-top: 1mm; font-size: 10px;">משקל: ${weight} CT</div>` : ''}
        ${shape ? `<div style="font-size: 10px;">צורה: ${shape}</div>` : ''}
      </div>
    `
  }
}

export default new BarcodeService()