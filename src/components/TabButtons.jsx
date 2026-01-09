import React, { useState } from 'react'
import { MessageSquare, Shield, Youtube, Mic } from 'lucide-react'

function TabButtons() {
  const [activeTab, setActiveTab] = useState('chat')

  const tabs = [
    { id: 'chat', icon: MessageSquare, label: '채팅' },
    { id: 'defense', icon: Shield, label: 'AI 탐지방어', badge: 'GPT' },
    { id: 'youtube', icon: Youtube, label: '유튜브 요약' },
    { id: 'recording', icon: Mic, label: '실시간 녹음' },
  ]

  return (
    <div className="flex gap-3 justify-center mt-12">
      {tabs.map((tab) => {
        const Icon = tab.icon
        const isActive = activeTab === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 ${
              isActive
                ? 'bg-white text-dark-900 shadow-lg'
                : 'bg-dark-800 text-gray-400 hover:bg-dark-700 hover:text-white'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span>{tab.label}</span>
            {tab.badge && (
              <span className="text-xs bg-primary-500 text-white px-2 py-0.5 rounded-full">
                {tab.badge}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

export default TabButtons
