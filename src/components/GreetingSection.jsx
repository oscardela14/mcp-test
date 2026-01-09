import React from 'react'
import { useMemory } from '../contexts/MemoryContext'

function GreetingSection() {
  const { getUserName, memories } = useMemory()
  const userName = getUserName()
  const activeTasksCount = 3 // 실제로는 활성 작업 수를 계산

  const getGreetingMessage = () => {
    const hour = new Date().getHours()
    let timeGreeting = ''
    
    if (hour < 12) {
      timeGreeting = '좋은 아침입니다'
    } else if (hour < 18) {
      timeGreeting = '좋은 오후입니다'
    } else {
      timeGreeting = '좋은 저녁입니다'
    }

    if (activeTasksCount > 0) {
      return `${timeGreeting}, ${userName}님! 오늘 할 일 ${activeTasksCount}개가 있습니다.`
    }
    
    if (memories.length > 0) {
      return `${timeGreeting}, ${userName}님! 어제 작업하던 블로그 포스트를 계속할까요?`
    }
    
    return `${timeGreeting}, ${userName}님! 무엇을 도와드릴까요?`
  }

  return (
    <div className="text-center mb-8">
      <div className="text-6xl mb-4">🐯</div>
      <p className="text-white text-xl font-medium leading-relaxed">
        {getGreetingMessage()}
      </p>
    </div>
  )
}

export default GreetingSection
