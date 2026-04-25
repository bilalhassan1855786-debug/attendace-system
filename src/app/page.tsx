import Link from 'next/link'

export default function Home() {
  return (
    <main className="p-16 text-center">
      <h1 className="text-5xl font-bold mb-6">
        Face Recognition Attendance System
      </h1>
      <p className="mb-10 text-lg text-gray-600">
        Mark attendance instantly using AI face recognition.
      </p>

      <Link
        href="/scan"
        className="bg-black text-white px-8 py-4 rounded-xl text-lg"
      >
        Start Scanning
      </Link>
    </main>
  )
}