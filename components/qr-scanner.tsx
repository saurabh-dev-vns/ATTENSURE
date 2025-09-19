"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { QrCode, Camera, CheckCircle } from "lucide-react"

interface QRScannerProps {
  onScan: (data: string) => void
}

export function QRScanner({ onScan }: QRScannerProps) {
  const [isScanning, setIsScanning] = useState(false)
  const [scannedData, setScannedData] = useState<string | null>(null)

  const startScanning = () => {
    setIsScanning(true)
    // Simulate QR code scanning
    setTimeout(() => {
      const mockData = "STUDENT_ID_CS21001_JOHN_SMITH"
      setScannedData(mockData)
      setIsScanning(false)
      onScan(mockData)
    }, 2000)
  }

  const resetScanner = () => {
    setScannedData(null)
    setIsScanning(false)
  }

  return (
    <div className="space-y-4">
      <Card className="border-2 border-dashed border-muted-foreground/25">
        <CardContent className="flex flex-col items-center justify-center p-8">
          {!isScanning && !scannedData && (
            <>
              <QrCode className="h-16 w-16 text-muted-foreground mb-4" />
              <p className="text-sm text-muted-foreground text-center mb-4">
                Click the button below to start scanning QR codes
              </p>
              <Button onClick={startScanning}>
                <Camera className="mr-2 h-4 w-4" />
                Start Scanning
              </Button>
            </>
          )}

          {isScanning && (
            <>
              <div className="animate-pulse">
                <QrCode className="h-16 w-16 text-primary mb-4" />
              </div>
              <p className="text-sm text-muted-foreground text-center">Scanning for QR codes...</p>
              <div className="mt-4 flex space-x-1">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-primary rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-primary rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
              </div>
            </>
          )}

          {scannedData && (
            <>
              <CheckCircle className="h-16 w-16 text-green-600 mb-4" />
              <p className="text-sm font-medium text-center mb-2">QR Code Scanned Successfully!</p>
              <p className="text-xs text-muted-foreground text-center mb-4 font-mono bg-muted p-2 rounded">
                {scannedData}
              </p>
              <div className="flex gap-2">
                <Button onClick={resetScanner} variant="outline">
                  Scan Another
                </Button>
                <Button onClick={() => window.location.reload()}>Mark Attendance</Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
