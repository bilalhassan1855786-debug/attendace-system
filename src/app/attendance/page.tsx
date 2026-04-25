'use client'

import { useEffect, useState } from 'react'

export default function AttendancePage() {
  const [data, setData] = useState<any>(null)

  useEffect(() => {
    const record = localStorage.getItem('attendance')
    if (record) setData(JSON.parse(record))
  }, [])

  if (!data) return <p className="p-10">No attendance found</p>

  return (
    <main className="p-10 text-center">
      <h1 className="text-3xl font-bold mb-6 text-green-600">
        Attendance Marked
      </h1>

      <div className="border p-6 rounded inline-block">
        <p><b>Name:</b> {data.name}</p>
        <p><b>Roll:</b> {data.roll}</p>
        <p><b>Time:</b> {data.time}</p>
      </div>
    </main>
  )
}