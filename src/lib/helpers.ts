import QRCodeStyling from 'qr-code-styling'

export function generateStudentId(): string {
  return `EST${Date.now().toString().slice(-8)}`
}

export function generateQRCode(studentId: string): string {
  return `CANTINA-${studentId}`
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-VE', {
    style: 'currency',
    currency: 'VES',
    minimumFractionDigits: 2
  }).format(amount)
}

export function formatDate(timestamp: number): string {
  return new Intl.DateTimeFormat('es-VE', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(timestamp)
}

export function formatDateShort(timestamp: number): string {
  return new Intl.DateTimeFormat('es-VE', {
    month: 'short',
    day: 'numeric'
  }).format(timestamp)
}

export function getBalanceStatus(balance: number, limit: number = 50): 'low' | 'medium' | 'good' {
  if (balance < limit) return 'low'
  if (balance < limit * 2) return 'medium'
  return 'good'
}

export function getBalanceColor(status: 'low' | 'medium' | 'good'): string {
  switch (status) {
    case 'low': return 'text-destructive'
    case 'medium': return 'text-warning'
    case 'good': return 'text-success'
  }
}

export function calculateTotal(items: Array<{ price: number; quantity: number }>): number {
  return items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
}

export async function generateQRCodeDataURL(data: string): Promise<string> {
  return new Promise((resolve) => {
    const qrCode = new QRCodeStyling({
      width: 300,
      height: 300,
      data,
      margin: 10,
      qrOptions: {
        typeNumber: 0,
        mode: 'Byte',
        errorCorrectionLevel: 'H'
      },
      imageOptions: {
        hideBackgroundDots: true,
        imageSize: 0.4,
        margin: 0
      },
      dotsOptions: {
        type: 'rounded',
        color: '#8b2fb8'
      },
      backgroundOptions: {
        color: '#ffffff'
      },
      cornersSquareOptions: {
        type: 'extra-rounded',
        color: '#d67e2a'
      },
      cornersDotOptions: {
        type: 'dot',
        color: '#63c962'
      }
    })

    qrCode.getRawData('png').then((blob) => {
      if (blob && blob instanceof Blob) {
        const reader = new FileReader()
        reader.onloadend = () => resolve(reader.result as string)
        reader.readAsDataURL(blob)
      }
    })
  })
}
