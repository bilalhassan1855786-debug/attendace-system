'use client'
import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-black text-white px-8 py-4 flex justify-between">
      <h1 className="font-bold text-xl">FaceAttend</h1>
      <div className="flex gap-6">
        <Link href="/">Home</Link>
        <Link href="/scan">Scan Face</Link>
        <Link href="/attendance">Attendance</Link>
      </div>
    </nav>
  )
}