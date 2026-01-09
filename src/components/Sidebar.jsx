import React from 'react'
import { Home, Star, PenTool, Gift, Bookmark, Menu, X, Eye, Brain, Activity, Figma } from 'lucide-react'

function Sidebar({ currentPage, setCurrentPage, isOpen, toggleSidebar }) {
  const menuItems = [
    { id: 'home', icon: Home, label: '홈' },
    { id: 'figma', icon: Figma, label: '피그마 연결' },
    { id: 'capabilities', icon: Brain, label: 'AI 능력' },
    { id: 'abilities', icon: Activity, label: '지능/청각/발음' },
    { id: 'preview', icon: Eye, label: '레이아웃 프리뷰' },
    { id: 'image-preview', icon: Eye, label: '이미지 레이아웃' },
    { id: 'fortune', icon: Star, label: '운세' },
    { id: 'tools', icon: PenTool, label: '도구' },
    { id: 'benefits', icon: Gift, label: '혜택' },
    { id: 'saved', icon: Bookmark, label: '저장됨' },
  ]

  return (
    <>
      {/* 오버레이 (사이드바가 열렸을 때 배경) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={toggleSidebar}
        />
      )}

      {/* 사이드바 */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-dark-900 border-r border-dark-800 flex flex-col z-50 transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* 상단 햄버거 메뉴 영역 */}
        <div className="p-6 border-b border-dark-800 flex items-center justify-between">
          <div className="relative">
            <button
              onClick={toggleSidebar}
              className="p-2 text-gray-400 hover:text-white hover:bg-dark-800 rounded-lg transition-colors"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            {/* 알림 배지 */}
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
              1
            </span>
          </div>
        </div>
        
        {/* 네비게이션 메뉴 */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = currentPage === item.id
              return (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      setCurrentPage(item.id)
                      // 메뉴 클릭 시 사이드바 닫기
                      toggleSidebar()
                    }}
                    className={`w-full flex items-center px-4 py-3 rounded-xl transition-all duration-200 ${
                      isActive
                        ? 'bg-dark-800 text-white font-medium shadow-lg'
                        : 'text-gray-400 hover:bg-dark-800 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    <span>{item.label}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
