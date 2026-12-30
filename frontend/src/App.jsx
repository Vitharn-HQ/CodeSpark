import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Code, Play, BookOpen, Trophy, Target, Zap, CheckCircle, AlertCircle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts'
import axios from 'axios'

const API_URL = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8016').replace(/\/$/, '')

function App() {
  const [apiError, setApiError] = useState(false)
  const [lessons, setLessons] = useState([])
  const [progress, setProgress] = useState(null)
  const [running, setRunning] = useState(false)
  const [sampleRun, setSampleRun] = useState(null)

  useEffect(() => {
    fetchLessons()
    fetchProgress()
  }, [])

  const fetchLessons = async () => {
    try {
      const response = await axios.get(`${API_URL}/lessons`)
      setLessons(response.data)
    } catch (error) {
      setApiError(true)
      console.error('Failed to fetch lessons:', error)
    }
  }

  const fetchProgress = async () => {
    try {
      const response = await axios.get(`${API_URL}/progress`)
      setProgress(response.data)
    } catch (error) {
      setApiError(true)
      console.error('Failed to fetch progress:', error)
    }
  }

  const runCode = async () => {
    setRunning(true)
    try {
      const response = await axios.post(`${API_URL}/run`, { code: 'console.log("Hello World")' }); setSampleRun(response.data.output || 'Sample result unavailable.')
    } catch (error) {
      setApiError(true)
      console.error('Run failed:', error)
    } finally {
      setRunning(false)
    }
  }

  const progressData = [
    { week: 'W1', xp: 120, completed: 8 },
    { week: 'W2', xp: 180, completed: 12 },
    { week: 'W3', xp: 240, completed: 16 },
    { week: 'W4', xp: 310, completed: 20 },
    { week: 'W5', xp: 390, completed: 26 },
    { week: 'W6', xp: 480, completed: 32 }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0d1117] to-[#0a0a0f]">
      <div className="demo-notice" role="status" aria-live="polite"><strong>Local demo · synthetic data.</strong> Sample lessons and simulated code results. No arbitrary code execution or real AI tutor.</div>
      {apiError && <div className="demo-notice" role="alert">Local API unavailable or request failed. Start the documented backend and retry. <button type="button" onClick={() => window.location.reload()}>Retry</button></div>}
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b border-orange-500/20 bg-[#0a0a0f]/80 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Code className="w-8 h-8 text-orange-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
              CodeSpark
            </h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Zap className="w-4 h-4 text-orange-400" />
            <span>Interactive Learning</span>
          </div>
        </div>
      </motion.header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="bg-gradient-to-br from-orange-500/10 to-orange-500/5 border border-orange-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Trophy className="w-5 h-5 text-orange-400" />
              <span className="text-gray-400 text-sm">Total XP</span>
            </div>
            <p className="text-3xl font-bold text-orange-400">{progress?.total_xp || 0}</p>
          </div>
          <div className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 border border-amber-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle className="w-5 h-5 text-amber-400" />
              <span className="text-gray-400 text-sm">Completed</span>
            </div>
            <p className="text-3xl font-bold text-amber-400">{progress?.completed || 0}</p>
          </div>
          <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border border-yellow-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Target className="w-5 h-5 text-yellow-400" />
              <span className="text-gray-400 text-sm">Streak</span>
            </div>
            <p className="text-3xl font-bold text-yellow-400">{progress?.streak || 0} days</p>
          </div>
          <div className="bg-gradient-to-br from-red-500/10 to-red-500/5 border border-red-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <BookOpen className="w-5 h-5 text-red-400" />
              <span className="text-gray-400 text-sm">Level</span>
            </div>
            <p className="text-3xl font-bold text-red-400">{progress?.level || 0}</p>
          </div>
        </motion.div>

        {/* Code Editor */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-orange-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-orange-400">Code Playground</h2>
          <div className="bg-[#0a0a0f] rounded-lg p-4 mb-4 font-mono text-sm">
            <p className="text-gray-400">// Write your code here</p>
            <p className="text-green-400">function helloWorld() {'{'}</p>
            <p className="text-white ml-4">console.log("Hello, CodeSpark!");</p>
            <p className="text-green-400">{'}'}</p>
          </div>
          <button
            onClick={runCode}
            disabled={running}
            className="px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 rounded-lg font-semibold text-white hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2"
          >
            {running ? (
              <>
                <Zap className="w-5 h-5 animate-spin" />
                Running...
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                Run Sample
              </>
            )}
          </button>
          {sampleRun && <p role="status" className="mt-4 rounded-lg p-3 bg-white/5 break-words">Simulated output: {String(sampleRun)}</p>}
        </motion.div>

        {/* Lessons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-orange-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-orange-400">Learning Path</h2>
          <div className="space-y-4">
            {lessons.map((lesson) => (
              <motion.div
                key={lesson.id}
                whileHover={{ scale: 1.01 }}
                className="bg-[#0a0a0f]/50 border border-orange-500/20 rounded-xl p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen className="w-5 h-5 text-orange-400" />
                      <span className="font-semibold">{lesson.title}</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${lesson.completed ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                        {lesson.completed ? 'Completed' : 'In Progress'}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm">{lesson.description}</p>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-sm text-gray-400">XP Reward</p>
                    <p className="text-2xl font-bold text-orange-400">{lesson.xp}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Progress Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-orange-500/20 rounded-2xl p-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-orange-400">Learning Progress</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
              <XAxis dataKey="week" stroke="#4a5568" />
              <YAxis stroke="#4a5568" />
              <Tooltip contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid #f97316' }} />
              <Area type="monotone" dataKey="xp" stroke="#f97316" fill="#f97316" fillOpacity={0.3} name="XP Earned" />
              <Area type="monotone" dataKey="completed" stroke="#fbbf24" fill="#fbbf24" fillOpacity={0.3} name="Lessons Completed" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </main>
    </div>
  )
}

export default App
