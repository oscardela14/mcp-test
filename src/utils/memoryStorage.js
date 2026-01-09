// 장기기억 메모리 저장소 관리 유틸리티

const STORAGE_KEYS = {
  PROFILE: 'ai_assistant_profile',
  MEMORIES: 'ai_assistant_memories',
  PERSONA: 'ai_assistant_persona',
}

// 프로필 정보 저장
export const saveProfile = (profile) => {
  try {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile))
    return true
  } catch (error) {
    console.error('프로필 저장 실패:', error)
    return false
  }
}

// 프로필 정보 불러오기
export const loadProfile = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.PROFILE)
    if (saved) {
      return JSON.parse(saved)
    }
    return null
  } catch (error) {
    console.error('프로필 불러오기 실패:', error)
    return null
  }
}

// 메모리 저장
export const saveMemories = (memories) => {
  try {
    localStorage.setItem(STORAGE_KEYS.MEMORIES, JSON.stringify(memories))
    return true
  } catch (error) {
    console.error('메모리 저장 실패:', error)
    return false
  }
}

// 메모리 불러오기
export const loadMemories = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.MEMORIES)
    if (saved) {
      return JSON.parse(saved)
    }
    return []
  } catch (error) {
    console.error('메모리 불러오기 실패:', error)
    return []
  }
}

// 메모리 추가
export const addMemory = (memory) => {
  const memories = loadMemories()
  const newMemory = {
    id: Date.now(),
    text: memory.text,
    color: memory.color || getRandomColor(),
    createdAt: new Date().toISOString(),
  }
  memories.push(newMemory)
  saveMemories(memories)
  return newMemory
}

// 메모리 삭제
export const deleteMemory = (id) => {
  const memories = loadMemories()
  const filtered = memories.filter(m => m.id !== id)
  saveMemories(filtered)
  return filtered
}

// 메모리 업데이트
export const updateMemory = (id, updates) => {
  const memories = loadMemories()
  const index = memories.findIndex(m => m.id === id)
  if (index !== -1) {
    memories[index] = { ...memories[index], ...updates }
    saveMemories(memories)
    return memories[index]
  }
  return null
}

// 페르소나 설정 저장
export const savePersona = (persona) => {
  try {
    localStorage.setItem(STORAGE_KEYS.PERSONA, JSON.stringify(persona))
    return true
  } catch (error) {
    console.error('페르소나 저장 실패:', error)
    return false
  }
}

// 페르소나 설정 불러오기
export const loadPersona = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.PERSONA)
    if (saved) {
      return JSON.parse(saved)
    }
    return null
  } catch (error) {
    console.error('페르소나 불러오기 실패:', error)
    return null
  }
}

// 랜덤 색상 생성
const getRandomColor = () => {
  const colors = [
    'from-pink-500/20 to-purple-500/20',
    'from-blue-500/20 to-cyan-500/20',
    'from-green-500/20 to-emerald-500/20',
    'from-orange-500/20 to-red-500/20',
    'from-purple-500/20 to-pink-500/20',
    'from-yellow-500/20 to-orange-500/20',
    'from-indigo-500/20 to-purple-500/20',
  ]
  return colors[Math.floor(Math.random() * colors.length)]
}

// 모든 데이터 초기화
export const clearAllData = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.PROFILE)
    localStorage.removeItem(STORAGE_KEYS.MEMORIES)
    localStorage.removeItem(STORAGE_KEYS.PERSONA)
    return true
  } catch (error) {
    console.error('데이터 초기화 실패:', error)
    return false
  }
}
