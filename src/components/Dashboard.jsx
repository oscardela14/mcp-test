import React, { useState } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import AIStatusPanel from './AIStatusPanel'
import GreetingSection from './GreetingSection'
import SearchSection from './SearchSection'
import TabButtons from './TabButtons'
import ActiveTasksPanel from './ActiveTasksPanel'
import BottomIcons from './BottomIcons'
import ProfileSettings from './ProfileSettings'
import LayoutPreview from './LayoutPreview'
import LayoutImagePreview from './LayoutImagePreview'
import AICapabilities from './AICapabilities'
import AIAbilities from './AIAbilities'
import FigmaConnection from './FigmaConnection'

function Dashboard() {
  const [currentPage, setCurrentPage] = useState('home')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  return (
    <div className="flex h-screen overflow-hidden bg-dark-950">
      {/* A. 왼쪽 사이드바 */}
      <Sidebar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage}
        isOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
      />
      
      {/* 중앙 영역 */}
      {currentPage === 'preview' ? (
        <LayoutPreview />
      ) : currentPage === 'image-preview' ? (
        <LayoutImagePreview />
      ) : currentPage === 'capabilities' ? (
        <AICapabilities />
      ) : currentPage === 'abilities' ? (
        <AIAbilities />
      ) : currentPage === 'figma' ? (
        <FigmaConnection />
      ) : currentPage === 'profile' ? (
        <ProfileSettings />
      ) : (
        <div className="flex-1 flex flex-col overflow-hidden bg-dark-950">
          {/* 상단 헤더 */}
          <Header toggleSidebar={toggleSidebar} />
          
          {/* 메인 콘텐츠 */}
          <div className="flex-1 flex flex-col overflow-y-auto">
            <div className="flex-1 flex flex-col items-center px-8 py-8">
              <div className="w-full max-w-5xl">
                {/* AI 상태 패널 */}
                <AIStatusPanel />
                
                {/* 인사말 (검색창 상단) */}
                <GreetingSection />
                
                {/* 검색창 (중앙) */}
                <SearchSection />
                
                {/* 탭 버튼들 (검색창 하단) */}
                <TabButtons />
                
                {/* 활성 작업 패널 */}
                <ActiveTasksPanel />
              </div>
            </div>
            
            {/* 하단 아이콘 */}
            <BottomIcons />
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard

