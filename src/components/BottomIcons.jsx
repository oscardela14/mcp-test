import React from 'react'
import { Sparkles, Image, Bot, FileText, PenTool } from 'lucide-react'

function BottomIcons() {
  const bottomIcons = [
    { emoji: '🔮', label: '사주 운세', icon: Sparkles, badge: 'N' },
    { emoji: '🎨', label: '이미지 제작', icon: Image },
    { emoji: '🤖', label: 'GPT-5', icon: Bot },
    { emoji: '📝', label: '블로그', icon: FileText },
    { emoji: '📄', label: '자기소개서', icon: PenTool },
  ]

  return (
    <div className="px-8 py-6 bg-dark-950">
      <div className="max-w-5xl mx-auto">
        {/* 기능 아이콘들 */}
        <div className="flex justify-center items-center gap-6">
          {bottomIcons.map((item, index) => {
            const Icon = item.icon
            return (
              <button
                key={index}
                className="relative flex flex-col items-center p-4 rounded-xl transition-all duration-200 hover:bg-dark-800/50 group"
              >
                {/* N 배지 */}
                {item.badge && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
                
                {/* 아이콘 */}
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-200">
                  {item.emoji}
                </div>
                
                {/* 라벨 */}
                <span className="text-xs text-gray-400 group-hover:text-white transition-colors font-medium text-center">
                  {item.label}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default BottomIcons
