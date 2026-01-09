import React from 'react'
import { Brain, Database, FileText } from 'lucide-react'
import { useMemory } from '../contexts/MemoryContext'

function AIStatusPanel() {
  const { memories } = useMemory()
  const contextCount = 3 // 실제로는 활성 컨텍스트 수를 계산
  const memoryCount = memories.length

  return (
    <div className="glass-card mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Brain className="w-5 h-5 text-primary-400" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            </div>
            <span className="text-white font-medium">AGI 상태:</span>
            <span className="text-green-400 font-semibold">활성</span>
          </div>
          
          <div className="h-4 w-px bg-dark-700"></div>
          
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-gray-400" />
            <span className="text-gray-400 text-sm">컨텍스트:</span>
            <span className="text-white font-medium">{contextCount}개</span>
          </div>
          
          <div className="h-4 w-px bg-dark-700"></div>
          
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-gray-400" />
            <span className="text-gray-400 text-sm">메모리:</span>
            <span className="text-white font-medium">{memoryCount}개</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIStatusPanel
