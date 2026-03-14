const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api'

export const api = {
  async request(endpoint: string, options: RequestInit = {}) {
    const token = localStorage.getItem('token')
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config)
    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`)
    }
    return response.json()
  },

  // Auth
  async login(email: string, password: string) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  },

  async register(userData: any) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    })
  },

  // Cases
  async createCase(caseData: any) {
    return this.request('/cases/create', {
      method: 'POST',
      body: JSON.stringify(caseData),
    })
  },

  async getCases() {
    return this.request('/cases')
  },

  async updateCase(id: string, updateData: any) {
    return this.request(`/cases/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updateData),
    })
  },

  // Polls
  async getPolls() {
    return this.request('/polls')
  },

  async voteOnPoll(pollId: string, option: string) {
    return this.request('/polls/vote', {
      method: 'POST',
      body: JSON.stringify({ pollId, option }),
    })
  },
}