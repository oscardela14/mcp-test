import React, { createContext, useContext, useState, useEffect } from 'react'
import {
  loadProfile,
  saveProfile,
  loadMemories,
  saveMemories,
  addMemory as addMemoryStorage,
  deleteMemory as deleteMemoryStorage,
  updateMemory as updateMemoryStorage,
  loadPersona,
  savePersona,
} from '../utils/memoryStorage'

const MemoryContext = createContext()

export const useMemory = () => {
  const context = useContext(MemoryContext)
  if (!context) {
    throw new Error('useMemory must be used within MemoryProvider')
  }
  return context
}

export const MemoryProvider = ({ children }) => {
  const [profile, setProfile] = useState({
    name: '홍길동',
    jobTitle: '프론트엔드 개발자',
    currentGoal: 'React 마스터하기',
  })
  const [memories, setMemories] = useState([])
  const [persona, setPersona] = useState({
    toneOfVoice: 'friendly',
    answerLength: 'brief',
  })

  // 초기 데이터 로드
  useEffect(() => {
    const savedProfile = loadProfile()
    if (savedProfile) {
      setProfile(savedProfile)
    }

    const savedMemories = loadMemories()
    if (savedMemories.length > 0) {
      setMemories(savedMemories)
    }

    const savedPersona = loadPersona()
    if (savedPersona) {
      setPersona(savedPersona)
    }
  }, [])

  // 프로필 업데이트
  const updateProfile = (newProfile) => {
    const updated = { ...profile, ...newProfile }
    setProfile(updated)
    saveProfile(updated)
  }

  // 메모리 추가
  const addMemory = (memoryText) => {
    const newMemory = addMemoryStorage({ text: memoryText })
    setMemories([...memories, newMemory])
    return newMemory
  }

  // 메모리 삭제
  const deleteMemory = (id) => {
    const updated = deleteMemoryStorage(id)
    setMemories(updated)
  }

  // 메모리 업데이트
  const updateMemory = (id, updates) => {
    const updated = updateMemoryStorage(id, updates)
    if (updated) {
      setMemories(memories.map(m => m.id === id ? updated : m))
    }
  }

  // 페르소나 업데이트
  const updatePersona = (newPersona) => {
    const updated = { ...persona, ...newPersona }
    setPersona(updated)
    savePersona(updated)
  }

  // 메모리 검색
  const searchMemories = (query) => {
    if (!query) return memories
    return memories.filter(memory =>
      memory.text.toLowerCase().includes(query.toLowerCase())
    )
  }

  // 사용자 이름 가져오기
  const getUserName = () => {
    return profile.name || '사용자'
  }

  const value = {
    profile,
    memories,
    persona,
    updateProfile,
    addMemory,
    deleteMemory,
    updateMemory,
    updatePersona,
    searchMemories,
    getUserName,
  }

  return (
    <MemoryContext.Provider value={value}>
      {children}
    </MemoryContext.Provider>
  )
}
