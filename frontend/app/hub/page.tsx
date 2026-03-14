'use client'

import { useState, useEffect } from 'react'

interface ImpactItem {
  id: string
  category: string
  resolved: number
  total: number
}

export default function PublicHub() {
  const [impactData, setImpactData] = useState<ImpactItem[]>([])

  useEffect(() => {
    // Mock data for impact tracking
    setImpactData([
      { id: '1', category: 'Safety', resolved: 45, total: 50 },
      { id: '2', category: 'Facilities', resolved: 30, total: 35 },
      { id: '3', category: 'HR', resolved: 20, total: 25 },
      { id: '4', category: 'Policy', resolved: 15, total: 18 },
    ])
  }, [])

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Public Hub</h1>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white shadow rounded-lg p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Quarterly Digest</h2>
            <p className="text-gray-600">
              Welcome to the NeoConnect Public Hub. Here you can view the latest updates on complaint resolution and organizational improvements.
            </p>
          </div>

          <div className="bg-white shadow rounded-lg p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Impact Tracking</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Resolved</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progress</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {impactData.map((item) => (
                    <tr key={item.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.category}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.resolved}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.total}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                            <div
                              className="bg-green-600 h-2 rounded-full"
                              style={{ width: `${(item.resolved / item.total) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-500">{Math.round((item.resolved / item.total) * 100)}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Minutes Archive</h2>
            <p className="text-gray-600 mb-4">
              Access meeting minutes and resolution summaries.
            </p>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-indigo-600 hover:text-indigo-900">Q1 2026 Meeting Minutes (PDF)</a>
              </li>
              <li>
                <a href="#" className="text-indigo-600 hover:text-indigo-900">Resolution Summary - February 2026 (PDF)</a>
              </li>
              <li>
                <a href="#" className="text-indigo-600 hover:text-indigo-900">Policy Update Digest - January 2026 (PDF)</a>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  )
}