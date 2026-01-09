import React, { useState, useEffect } from 'react'
import { User, Trash2, Sparkles, Plus } from 'lucide-react'
import { useMemory } from '../contexts/MemoryContext'

function ProfileSettings() {
  const {
    profile,
    memories,
    persona,
    updateProfile,
    addMemory,
    deleteMemory,
    updatePersona,
  } = useMemory()

  const [newMemoryText, setNewMemoryText] = useState('')
  const [name, setName] = useState(profile.name || '')
  const [jobTitle, setJobTitle] = useState(profile.jobTitle || '')
  const [currentGoal, setCurrentGoal] = useState(profile.currentGoal || '')

  // 프로필 값 동기화
  useEffect(() => {
    setName(profile.name || '')
    setJobTitle(profile.jobTitle || '')
    setCurrentGoal(profile.currentGoal || '')
  }, [profile])

  // 프로필 변경 시 저장
  const handleProfileChange = (field, value) => {
    if (field === 'name') setName(value)
    if (field === 'jobTitle') setJobTitle(value)
    if (field === 'currentGoal') setCurrentGoal(value)
    
    updateProfile({ [field]: value })
  }

  // 메모리 추가
  const handleAddMemory = () => {
    if (newMemoryText.trim()) {
      addMemory(newMemoryText.trim())
      setNewMemoryText('')
    }
  }

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-dark-950">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">사용자 프로필 및 AI 메모리 설정</h1>
          <p className="text-gray-400">프로필 및 AI 메모리 설정을 관리하세요</p>
        </div>

        {/* 3-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 1: Profile */}
          <div className="glass-card">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mr-4">
                <User className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">프로필</h2>
            </div>

            {/* Avatar */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-24 h-24 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center border-4 border-dark-800 shadow-lg">
                  <span className="text-4xl">👤</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center border-4 border-dark-900 cursor-pointer hover:bg-primary-600 transition-colors">
                  <span className="text-sm">✏️</span>
                </div>
              </div>
            </div>

            {/* Name */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-400 mb-2">이름</label>
              <input
                type="text"
                value={name}
                onChange={(e) => handleProfileChange('name', e.target.value)}
                className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                placeholder="이름을 입력하세요"
              />
            </div>

            {/* Job Title */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-400 mb-2">직업</label>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => handleProfileChange('jobTitle', e.target.value)}
                className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                placeholder="직업을 입력하세요"
              />
            </div>

            {/* Current Goal */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">현재 목표</label>
              <input
                type="text"
                value={currentGoal}
                onChange={(e) => handleProfileChange('currentGoal', e.target.value)}
                className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                placeholder="현재 작업 중인 목표를 입력하세요"
              />
            </div>
          </div>

          {/* Card 2: Persona Settings */}
          <div className="glass-card">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-4">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">페르소나 설정</h2>
            </div>

            {/* Tone of Voice */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-400 mb-3">말투</label>
              <div className="flex gap-3">
                <button
                  onClick={() => updatePersona({ toneOfVoice: 'friendly' })}
                  className={`flex-1 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                    persona.toneOfVoice === 'friendly'
                      ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/50'
                      : 'bg-dark-800/50 text-gray-400 border border-dark-700 hover:border-primary-500/50'
                  }`}
                >
                  친근함
                </button>
                <button
                  onClick={() => updatePersona({ toneOfVoice: 'professional' })}
                  className={`flex-1 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                    persona.toneOfVoice === 'professional'
                      ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/50'
                      : 'bg-dark-800/50 text-gray-400 border border-dark-700 hover:border-primary-500/50'
                  }`}
                >
                  전문적
                </button>
              </div>
            </div>

            {/* Answer Length */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-3">답변 길이</label>
              <div className="flex gap-3">
                <button
                  onClick={() => updatePersona({ answerLength: 'brief' })}
                  className={`flex-1 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                    persona.answerLength === 'brief'
                      ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/50'
                      : 'bg-dark-800/50 text-gray-400 border border-dark-700 hover:border-primary-500/50'
                  }`}
                >
                  간결함
                </button>
                <button
                  onClick={() => updatePersona({ answerLength: 'detailed' })}
                  className={`flex-1 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                    persona.answerLength === 'detailed'
                      ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/50'
                      : 'bg-dark-800/50 text-gray-400 border border-dark-700 hover:border-primary-500/50'
                  }`}
                >
                  상세함
                </button>
              </div>
            </div>
          </div>

          {/* Card 3: Memory Board */}
          <div className="glass-card">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mr-4">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">메모리 보드</h2>
              </div>
            </div>

            {/* 메모리 추가 입력 */}
            <div className="mb-4 flex gap-2">
              <input
                type="text"
                value={newMemoryText}
                onChange={(e) => setNewMemoryText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddMemory()}
                placeholder="새 메모리 추가..."
                className="flex-1 px-4 py-2 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all text-sm"
              />
              <button
                onClick={handleAddMemory}
                className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-xl transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                추가
              </button>
            </div>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
              {memories.map((memory) => (
                <div
                  key={memory.id}
                  className={`relative bg-gradient-to-br ${memory.color} backdrop-blur-sm border border-white/20 rounded-xl p-4 shadow-lg hover:shadow-2xl transition-all duration-200 group hover:scale-[1.02]`}
                  style={{
                    boxShadow: '0 4px 20px rgba(249, 115, 22, 0.15), 0 0 40px rgba(249, 115, 22, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                  }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 pr-8">
                      <p className="text-white font-medium leading-relaxed">{memory.text}</p>
                      {memory.createdAt && (
                        <p className="text-gray-500 text-xs mt-1">
                          {new Date(memory.createdAt).toLocaleDateString('ko-KR')}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => deleteMemory(memory.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 hover:bg-red-500/30 rounded-lg text-gray-400 hover:text-red-400 hover:scale-110"
                      title="삭제"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {memories.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">메모리가 없습니다</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileSettings
