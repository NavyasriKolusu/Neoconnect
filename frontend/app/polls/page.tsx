'use client'

import { useState, useEffect } from 'react'
import { api } from '../../services/api'

interface Poll {
  _id: string
  question: string
  options: string[]
  votes: { [key: string]: number }
}

export default function Polls() {
  const [polls, setPolls] = useState<Poll[]>([])
  const [selectedOptions, setSelectedOptions] = useState<{ [pollId: string]: string }>({})

  useEffect(() => {
    fetchPolls()
  }, [])

  const fetchPolls = async () => {
    try {
      const data = await api.getPolls()
      setPolls(data)
    } catch (error) {
      console.error('Error fetching polls:', error)
    }
  }

  const handleVote = async (pollId: string) => {
    const selectedOption = selectedOptions[pollId]
    if (!selectedOption) return

    try {
      await api.voteOnPoll(pollId, selectedOption)
      alert('Vote submitted!')
      fetchPolls() // Refresh polls
    } catch (error) {
      console.error('Error voting:', error)
      alert('Error voting')
    }
  }

  const totalVotes = (poll: Poll) => Object.values(poll.votes).reduce((sum, count) => sum + count, 0)

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Polls</h1>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="space-y-6">
            {polls.map((poll) => (
              <div key={poll._id} className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">{poll.question}</h3>
                <div className="space-y-2">
                  {poll.options.map((option) => {
                    const voteCount = poll.votes[option] || 0
                    const percentage = totalVotes(poll) > 0 ? (voteCount / totalVotes(poll)) * 100 : 0
                    return (
                      <div key={option} className="flex items-center">
                        <input
                          type="radio"
                          name={`poll-${poll._id}`}
                          value={option}
                          onChange={(e) => setSelectedOptions(prev => ({ ...prev, [poll._id]: e.target.value }))}
                          className="mr-2"
                        />
                        <label className="flex-1 text-sm text-gray-700">{option}</label>
                        <div className="flex-1 bg-gray-200 rounded-full h-2 ml-2">
                          <div
                            className="bg-indigo-600 h-2 rounded-full"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <span className="ml-2 text-sm text-gray-500">{voteCount} votes</span>
                      </div>
                    )
                  })}
                </div>
                <button
                  onClick={() => handleVote(poll._id)}
                  className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                >
                  Vote
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}