import React from 'react'
import { Bell, User, ChevronDown, Menu } from 'lucide-react'

function Header({ toggleSidebar }) {
  return (
    <header className="px-8 py-4 bg-dark-900 border-b border-dark-800 flex items-center justify-between">
      {/* 왼쪽: 햄버거 메뉴 및 뉴스 알림 */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-2 text-gray-400 hover:text-white hover:bg-dark-800 rounded-lg transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-3">
          <span className="text-red-500 font-bold text-lg">2</span>
          <span className="text-white text-sm">전광훈 목사 구속영장 청구</span>
          <div className="flex items-center gap-1 text-gray-400 text-sm cursor-pointer hover:text-white transition-colors">
            <span>3개</span>
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* 오른쪽: 알림 및 프로필 */}
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-gray-400 hover:text-white hover:bg-dark-800 rounded-lg transition-colors">
          <Bell className="w-5 h-5" />
        </button>
        <button className="relative p-2 text-gray-400 hover:text-white hover:bg-dark-800 rounded-lg transition-colors">
          <User className="w-5 h-5" />
          {/* 활성 표시 점 */}
          <span className="absolute top-1 right-1 w-2 h-2 bg-primary-500 rounded-full"></span>
        </button>
      </div>
    </header>
  )
}

export default Header
