'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Dashboard() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token')
    if (token) {
      // Decode token to get user info
      // For now, assume user is logged in
      setUser({ role: 'staff' })
    }
  }, [])

  if (!user) {
    return <div>Please log in</div>
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">NeoConnect Dashboard</h1>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link href="/submit" className="bg-white overflow-hidden shadow rounded-lg p-6">
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-900">Submit Complaint</h3>
                <p className="mt-2 text-sm text-gray-500">Report an issue</p>
              </div>
            </Link>
            <Link href="/cases" className="bg-white overflow-hidden shadow rounded-lg p-6">
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-900">My Cases</h3>
                <p className="mt-2 text-sm text-gray-500">Track your complaints</p>
              </div>
            </Link>
            <Link href="/polls" className="bg-white overflow-hidden shadow rounded-lg p-6">
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-900">Polls</h3>
                <p className="mt-2 text-sm text-gray-500">Vote on surveys</p>
              </div>
            </Link>
            <Link href="/hub" className="bg-white overflow-hidden shadow rounded-lg p-6">
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-900">Public Hub</h3>
                <p className="mt-2 text-sm text-gray-500">View updates</p>
              </div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}