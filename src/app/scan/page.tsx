'use client'

import { useRef } from 'react'
import { useRouter } from 'next/navigation'

export default function ScanPage() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const router = useRouter()

  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true })
    if (videoRef.current) videoRef.current.srcObject = stream
  }

  const capture = () => {
    const canvas = canvasRef.current
    const video = videoRef.current
    if (!canvas || !video) return

    const ctx = canvas.getContext('2d')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    ctx?.drawImage(video, 0, 0)

    const image = canvas.toDataURL('image/png')
    localStorage.setItem('scannedFace', image)
    router.push('/match')
  }

  return (
    <main className="p-10 text-center">
      <h1 className="text-3xl font-bold mb-6">Scan Face</h1>

      <video ref={videoRef} autoPlay className="mx-auto w-[500px] rounded" />
      <canvas ref={canvasRef} className="hidden" />

      <div className="mt-6 space-x-4">
        <button onClick={startCamera} className="bg-black text-white px-6 py-3 rounded">
          Start Camera
        </button>
        <button onClick={capture} className="bg-green-600 text-white px-6 py-3 rounded">
          Capture
        </button>
      </div>
    </main>
  )
}