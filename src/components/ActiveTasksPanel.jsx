import React from 'react'
import { CheckCircle2, Clock, PlayCircle } from 'lucide-react'

function ActiveTasksPanel() {
  const tasks = [
    { id: 1, title: '블로그 포스트 작성', status: 'in-progress', progress: 60 },
    { id: 2, title: '코드 리뷰', status: 'pending' },
    { id: 3, title: '프로젝트 문서화', status: 'pending' },
  ]

  const getStatusIcon = (status) => {
    if (status === 'in-progress') {
      return <PlayCircle className="w-4 h-4 text-primary-400" />
    }
    return <Clock className="w-4 h-4 text-gray-400" />
  }

  const getStatusText = (status) => {
    if (status === 'in-progress') return '진행중'
    return '대기중'
  }

  return (
    <div className="glass-card mt-6">
      <div className="flex items-center mb-4">
        <h3 className="text-lg font-bold text-white">📋 활성 작업</h3>
      </div>
      
      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center justify-between p-3 bg-dark-800/50 rounded-xl hover:bg-dark-800 transition-colors"
          >
            <div className="flex items-center gap-3 flex-1">
              {getStatusIcon(task.status)}
              <div className="flex-1">
                <p className="text-white text-sm font-medium">{task.title}</p>
                {task.progress && (
                  <div className="mt-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-400">{getStatusText(task.status)}</span>
                      <span className="text-xs text-gray-400">{task.progress}%</span>
                    </div>
                    <div className="w-full bg-dark-700 rounded-full h-1.5">
                      <div
                        className="bg-primary-500 h-1.5 rounded-full transition-all duration-300"
                        style={{ width: `${task.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
                {!task.progress && (
                  <p className="text-xs text-gray-400 mt-1">{getStatusText(task.status)}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ActiveTasksPanel
