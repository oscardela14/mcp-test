import React from 'react'
import { Brain, Database, FileText, Menu, Bell, User, Search, Plus, Globe, Send, MessageSquare, Shield, Youtube, Mic, Calendar, Newspaper, DollarSign, CheckCircle2, Clock, PlayCircle } from 'lucide-react'

function LayoutPreview() {
  return (
    <div className="min-h-screen bg-dark-950 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8 text-center">초지능 AGI 비서 대시보드 레이아웃 프리뷰</h1>
        
        {/* 레이아웃 시뮬레이션 */}
        <div className="border-2 border-dark-700 rounded-2xl overflow-hidden bg-dark-900 shadow-2xl">
          {/* 헤더 */}
          <div className="bg-dark-800 border-b border-dark-700 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-dark-700 rounded-lg">
                <Menu className="w-5 h-5 text-gray-400" />
              </div>
              <div className="flex items-center gap-3">
                <span className="text-red-500 font-bold text-lg">2</span>
                <span className="text-white text-sm">전광훈 목사 구속영장 청구</span>
                <div className="flex items-center gap-1 text-gray-400 text-sm">
                  <span>3개</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Bell className="w-5 h-5 text-gray-400" />
              <div className="relative">
                <User className="w-5 h-5 text-gray-400" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-primary-500 rounded-full"></span>
              </div>
            </div>
          </div>

          {/* 메인 콘텐츠 영역 */}
          <div className="flex">
            {/* 사이드바 */}
            <div className="w-64 bg-dark-900 border-r border-dark-800 p-4">
              <div className="space-y-2">
                {['홈', '운세', '도구', '혜택', '저장됨'].map((item, idx) => (
                  <div
                    key={idx}
                    className={`px-4 py-3 rounded-xl ${
                      idx === 0 ? 'bg-dark-800 text-white' : 'text-gray-400 hover:bg-dark-800'
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* 중앙 콘텐츠 */}
            <div className="flex-1 p-8">
              <div className="max-w-5xl mx-auto space-y-6">
                {/* AI 상태 패널 */}
                <div className="bg-dark-800/70 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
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
                        <span className="text-white font-medium">3개</span>
                      </div>
                      <div className="h-4 w-px bg-dark-700"></div>
                      <div className="flex items-center gap-2">
                        <Database className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-400 text-sm">메모리:</span>
                        <span className="text-white font-medium">12개</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 인사말 */}
                <div className="text-center">
                  <div className="text-6xl mb-4">🐯</div>
                  <p className="text-white text-xl font-medium">
                    좋은 저녁입니다, 상필님! 오늘 할 일 3개가 있습니다.
                  </p>
                </div>

                {/* 검색창 */}
                <div className="bg-dark-800 rounded-2xl border border-dark-700 p-4">
                  <div className="flex items-center gap-3">
                    <Plus className="w-5 h-5 text-gray-400" />
                    <Globe className="w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="무엇이든 물어보세요"
                      className="flex-1 bg-transparent text-white placeholder-gray-500"
                      readOnly
                    />
                    <div className="flex items-center gap-2">
                      <div className="px-3 py-1 bg-dark-700 rounded-lg text-gray-400 text-sm">역할</div>
                      <div className="px-3 py-1 bg-dark-700 rounded-lg text-gray-400 text-sm">설정</div>
                      <div className="p-2 bg-primary-500 rounded-lg">
                        <Send className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 추천 작업 */}
                <div className="bg-dark-800/70 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                  <h3 className="text-white font-bold mb-4">💡 추천 작업</h3>
                  <div className="flex gap-3">
                    {[
                      { icon: Calendar, label: '일정 확인', emoji: '📅' },
                      { icon: Newspaper, label: '오늘의 뉴스', emoji: '📰' },
                      { icon: DollarSign, label: '지출 보고서', emoji: '💰' },
                      { icon: FileText, label: '작업 관리', emoji: '📝' },
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className="flex-1 bg-dark-700/50 rounded-xl p-4 text-center hover:bg-dark-700 transition-colors cursor-pointer"
                      >
                        <div className="text-2xl mb-2">{item.emoji}</div>
                        <div className="text-white text-sm">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 활성 작업 */}
                <div className="bg-dark-800/70 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                  <h3 className="text-white font-bold mb-4">📋 활성 작업</h3>
                  <div className="space-y-3">
                    <div className="bg-dark-700/50 rounded-xl p-4">
                      <div className="flex items-center gap-3 mb-2">
                        <PlayCircle className="w-4 h-4 text-primary-400" />
                        <span className="text-white text-sm font-medium">블로그 포스트 작성</span>
                      </div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-400">진행중</span>
                        <span className="text-xs text-gray-400">60%</span>
                      </div>
                      <div className="w-full bg-dark-600 rounded-full h-1.5">
                        <div className="bg-primary-500 h-1.5 rounded-full" style={{ width: '60%' }}></div>
                      </div>
                    </div>
                    <div className="bg-dark-700/50 rounded-xl p-4">
                      <div className="flex items-center gap-3">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-white text-sm font-medium">코드 리뷰</span>
                        <span className="text-xs text-gray-400 ml-auto">대기중</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 탭 버튼 */}
                <div className="flex gap-3 justify-center">
                  {[
                    { icon: MessageSquare, label: '채팅' },
                    { icon: Shield, label: 'AI 탐지방어', badge: 'GPT' },
                    { icon: Youtube, label: '유튜브 요약' },
                    { icon: Mic, label: '실시간 녹음' },
                  ].map((tab, idx) => (
                    <div
                      key={idx}
                      className={`px-6 py-3 rounded-xl font-medium flex items-center gap-2 ${
                        idx === 0
                          ? 'bg-white text-dark-900'
                          : 'bg-dark-800 text-gray-400'
                      }`}
                    >
                      <tab.icon className="w-5 h-5" />
                      <span>{tab.label}</span>
                      {tab.badge && (
                        <span className="text-xs bg-primary-500 text-white px-2 py-0.5 rounded-full">
                          {tab.badge}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 레이아웃 설명 */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-dark-800/50 rounded-xl p-6 border border-dark-700">
            <h3 className="text-white font-bold mb-2">🧠 AI 상태 패널</h3>
            <p className="text-gray-400 text-sm">
              실시간 AGI 상태, 컨텍스트 수, 메모리 사용량을 한눈에 확인할 수 있습니다.
            </p>
          </div>
          <div className="bg-dark-800/50 rounded-xl p-6 border border-dark-700">
            <h3 className="text-white font-bold mb-2">💡 지능형 추천</h3>
            <p className="text-gray-400 text-sm">
              AI가 분석한 사용자 패턴을 기반으로 빠른 작업 버튼을 제공합니다.
            </p>
          </div>
          <div className="bg-dark-800/50 rounded-xl p-6 border border-dark-700">
            <h3 className="text-white font-bold mb-2">📋 활성 작업</h3>
            <p className="text-gray-400 text-sm">
              진행 중인 작업과 진행률을 시각적으로 표시하여 생산성을 향상시킵니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LayoutPreview
