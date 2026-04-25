'use client'

import { useEffect, useState } from 'react'
import { students } from '@/app/data/students'
import { useRouter } from 'next/navigation'

export default function MatchPage() {
  const [photo, setPhoto] = useState<string | null>(null)
  const [selected, setSelected] = useState('')
  const [studentImage, setStudentImage] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const img = localStorage.getItem('scannedFace')
    if (img) setPhoto(img)
  }, [])

  const handleSelect = (id: string) => {
    setSelected(id)
    const student = students.find((s) => s.id.toString() === id)
    if (student) setStudentImage(student.image)
  }

  const handleMatch = () => {
    const student = students.find((s) => s.id.toString() === selected)
    if (!student) return alert('Select student')

    localStorage.setItem(
      'attendance',
      JSON.stringify({
        ...student,
        time: new Date().toLocaleTimeString(),
      })
    )

    router.push('/attendance')
  }

  return (
    <main className="p-10 text-center">
      <h1 className="text-3xl font-bold mb-6">Match Student</h1>

      {photo && <img src={photo} alt="Scanned student face" className="mx-auto w-60 rounded mb-6" />}

      <label htmlFor="student-select" className="block mb-2">Select Student</label>

      <select
        id="student-select"
        value={selected}
        onChange={(e) => handleSelect(e.target.value)}
        className="border p-3 rounded"
      >
        <option value="">Select Student</option>
        {students.map((s) => (
          <option key={s.roll} value={s.id}>
            {s.name} ({s.roll})
          </option>
        ))}
      </select>

      {studentImage && (
        <img
          src={studentImage}
          alt="Selected student profile"
          className="mx-auto w-40 rounded mt-4 border"
        />
      )}

      <div>
        <button
          onClick={handleMatch}
          className="mt-6 bg-black text-white px-8 py-3 rounded"
        >
          Confirm Match
        </button>
      </div>
    </main>
  )
}