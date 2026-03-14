'use client'

import { useState, useEffect } from 'react'
import { api } from '../../services/api'

interface Case {
  _id: string
  trackingId: string
  category: string
  department: string
  location: string
  severity: string
  description: string
  status: string
  createdAt: string
}

export default function Cases() {
  const [cases, setCases] = useState<Case[]>([])

  useEffect(() => {
    fetchCases()
  }, [])

  const fetchCases = async () => {
    try {
      const data = await api.getCases()
      setCases(data)
    } catch (error) {
      console.error('Error fetching cases:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">My Cases</h1>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <ul className="divide-y divide-gray-200">
              {cases.map((caseItem) => (
                <li key={caseItem._id}>
                  <div className="px-4 py-4 sm:px-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <p className="text-sm font-medium text-indigo-600 truncate">{caseItem.trackingId}</p>
                        <p className="ml-2 flex-shrink-0 flex">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            caseItem.status === 'Resolved' ? 'bg-green-100 text-green-800' :
                            caseItem.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {caseItem.status}
                          </span>
                        </p>
                      </div>
                      <div className="ml-2 flex-shrink-0 flex">
                        <p className="text-sm text-gray-500">{new Date(caseItem.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="mt-2 sm:flex sm:justify-between">
                      <div className="sm:flex">
                        <p className="flex items-center text-sm text-gray-500">
                          {caseItem.category} - {caseItem.department}
                        </p>
                      </div>
                    </div>
                    <div className="mt-2">
                      <p className="text-sm text-gray-500">{caseItem.description}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  )
}