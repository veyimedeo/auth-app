import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { authAPI } from '../services/api'

const Dashboard = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [userData, setUserData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }

    const fetchUserData = async () => {
      try {
        const response = await authAPI.getMe()
        if (response.data.success) {
          setUserData(response.data.user)
        }
      } catch (error) {
        console.error('Failed to fetch user data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchUserData()
  }, [user, navigate])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold text-white">Dashboard</h1>
            <p className="text-gray-200">Welcome to your secure area</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Logout
          </button>
        </div>

        {/* User Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20 mb-8">
          <div className="flex items-center space-x-6">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              {userData?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{userData?.name}</h2>
              <p className="text-gray-200">{userData?.email}</p>
              <p className="text-purple-300 mt-2">Member since {new Date(userData?.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-2">Account Status</h3>
            <p className="text-green-400 text-2xl font-bold">Active</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-2">Security Level</h3>
            <p className="text-yellow-400 text-2xl font-bold">High</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-2">Last Login</h3>
            <p className="text-blue-400 text-2xl font-bold">Now</p>
          </div>
        </div>

        {/* Features */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
          <h3 className="text-2xl font-bold text-white mb-6">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white/5 p-6 rounded-xl hover:bg-white/10 transition-colors cursor-pointer">
              <div className="text-purple-400 text-2xl mb-4">🔐</div>
              <h4 className="text-white font-semibold mb-2">Change Password</h4>
              <p className="text-gray-300 text-sm">Update your account password</p>
            </div>
            <div className="bg-white/5 p-6 rounded-xl hover:bg-white/10 transition-colors cursor-pointer">
              <div className="text-blue-400 text-2xl mb-4">👤</div>
              <h4 className="text-white font-semibold mb-2">Edit Profile</h4>
              <p className="text-gray-300 text-sm">Update your personal information</p>
            </div>
            <div className="bg-white/5 p-6 rounded-xl hover:bg-white/10 transition-colors cursor-pointer">
              <div className="text-green-400 text-2xl mb-4">📧</div>
              <h4 className="text-white font-semibold mb-2">Email Settings</h4>
              <p className="text-gray-300 text-sm">Manage notification preferences</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard