import React from 'react'
import { 
  Brain, Database, User, MessageSquare, Search, FileText, 
  Settings, Sparkles, Clock, CheckCircle2, Zap, Globe,
  Image, Bot, PenTool, Shield, Youtube, Mic, Calendar,
  Newspaper, DollarSign, TrendingUp, Bell, Star, Gift, Bookmark
} from 'lucide-react'

function AICapabilities() {
  const capabilities = [
    {
      category: '🧠 지능형 메모리 시스템',
      icon: Brain,
      features: [
        { name: '장기기억 저장', description: '로컬 스토리지 기반 영구 메모리 저장', status: '완료' },
        { name: '컨텍스트 인식', description: '사용자 패턴 학습 및 컨텍스트 추적', status: '완료' },
        { name: '메모리 검색', description: '키워드 기반 메모리 검색 기능', status: '완료' },
        { name: '자동 저장', description: '프로필, 메모리, 설정 자동 저장', status: '완료' },
      ],
      color: 'from-purple-500/20 to-pink-500/20'
    },
    {
      category: '👤 개인화 시스템',
      icon: User,
      features: [
        { name: '프로필 관리', description: '이름, 직업, 현재 목표 관리', status: '완료' },
        { name: '페르소나 설정', description: '말투(친근함/전문적), 답변 길이 설정', status: '완료' },
        { name: '개인화된 인사말', description: '시간대별 + 컨텍스트 기반 인사말', status: '완료' },
        { name: '사용자 이름 동적 표시', description: '저장된 이름으로 개인화', status: '완료' },
      ],
      color: 'from-blue-500/20 to-cyan-500/20'
    },
    {
      category: '💬 대화 및 검색',
      icon: MessageSquare,
      features: [
        { name: '통합 검색창', description: '모든 기능을 하나의 검색창으로 통합', status: '완료' },
        { name: '역할 선택', description: '개발자/디자이너/작가 역할 모드', status: '완료' },
        { name: '파일 첨부', description: '파일 업로드 및 첨부 기능', status: 'UI 완료' },
        { name: '웹 검색 모드', description: '웹 검색 활성화 토글', status: 'UI 완료' },
        { name: '채팅 모드', description: '대화형 인터페이스', status: 'UI 완료' },
      ],
      color: 'from-green-500/20 to-emerald-500/20'
    },
    {
      category: '📋 작업 관리',
      icon: FileText,
      features: [
        { name: '활성 작업 표시', description: '진행 중인 작업 목록 표시', status: '완료' },
        { name: '진행률 시각화', description: '작업 진행률 바 표시', status: '완료' },
        { name: '작업 상태 관리', description: '진행중/대기중 상태 표시', status: '완료' },
        { name: '작업 추적', description: '작업 히스토리 관리', status: 'UI 완료' },
      ],
      color: 'from-orange-500/20 to-red-500/20'
    },
    {
      category: '🎯 지능형 추천',
      icon: Sparkles,
      features: [
        { name: '빠른 작업 추천', description: '일정 확인, 뉴스, 지출 보고서 등', status: 'UI 완료' },
        { name: '컨텍스트 기반 제안', description: '사용자 패턴 기반 추천', status: '부분 완료' },
        { name: '스마트 제안 칩', description: '클릭 가능한 추천 버튼', status: '완료' },
      ],
      color: 'from-yellow-500/20 to-orange-500/20'
    },
    {
      category: '🛠️ 전문 도구',
      icon: Zap,
      features: [
        { name: 'AI 탐지방어', description: 'GPT 기반 탐지 방어 기능', status: 'UI 완료' },
        { name: '유튜브 요약', description: '유튜브 영상 요약 기능', status: 'UI 완료' },
        { name: '실시간 녹음', description: '음성 입력 및 실시간 처리', status: 'UI 완료' },
        { name: '이미지 제작', description: 'AI 이미지 생성 기능', status: 'UI 완료' },
        { name: '블로그 작성', description: '블로그 포스트 생성 도구', status: 'UI 완료' },
        { name: '자기소개서', description: '자소서 작성 도우미', status: 'UI 완료' },
        { name: '사주 운세', description: '사주 및 운세 분석', status: 'UI 완료' },
      ],
      color: 'from-indigo-500/20 to-purple-500/20'
    },
    {
      category: '📊 상태 모니터링',
      icon: TrendingUp,
      features: [
        { name: 'AI 상태 표시', description: '실시간 AGI 활성 상태 표시', status: '완료' },
        { name: '컨텍스트 카운터', description: '활성 컨텍스트 수 표시', status: '완료' },
        { name: '메모리 사용량', description: '저장된 메모리 개수 표시', status: '완료' },
        { name: '시각적 피드백', description: '애니메이션 및 상태 표시', status: '완료' },
      ],
      color: 'from-cyan-500/20 to-blue-500/20'
    },
    {
      category: '🎨 UI/UX 기능',
      icon: Settings,
      features: [
        { name: '다크 모드', description: '전문적이고 편안한 다크 테마', status: '완료' },
        { name: 'Glassmorphism', description: '반투명 유리 효과 디자인', status: '완료' },
        { name: '반응형 디자인', description: '모바일/데스크톱 대응', status: '완료' },
        { name: '부드러운 애니메이션', description: '호버 효과 및 전환 애니메이션', status: '완료' },
        { name: '사이드바 토글', description: '햄버거 메뉴로 사이드바 제어', status: '완료' },
      ],
      color: 'from-pink-500/20 to-rose-500/20'
    },
  ]

  const getStatusBadge = (status) => {
    if (status === '완료') {
      return (
        <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs font-medium rounded-full border border-green-500/30">
          ✓ 완료
        </span>
      )
    } else if (status === 'UI 완료') {
      return (
        <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs font-medium rounded-full border border-blue-500/30">
          🎨 UI 완료
        </span>
      )
    } else {
      return (
        <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs font-medium rounded-full border border-yellow-500/30">
          🔄 부분 완료
        </span>
      )
    }
  }

  const completedCount = capabilities.reduce((acc, cat) => 
    acc + cat.features.filter(f => f.status === '완료').length, 0
  )
  const totalCount = capabilities.reduce((acc, cat) => acc + cat.features.length, 0)

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-dark-950">
      <div className="max-w-7xl mx-auto">
        {/* 헤더 */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">AI 비서 능력 현황</h1>
          <p className="text-gray-400 text-lg">현재 구현된 모든 기능과 능력을 확인하세요</p>
          
          {/* 통계 */}
          <div className="mt-6 flex gap-6">
            <div className="glass-card px-6 py-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-8 h-8 text-green-400" />
                <div>
                  <p className="text-2xl font-bold text-white">{completedCount}</p>
                  <p className="text-sm text-gray-400">완료된 기능</p>
                </div>
              </div>
            </div>
            <div className="glass-card px-6 py-4">
              <div className="flex items-center gap-3">
                <Sparkles className="w-8 h-8 text-primary-400" />
                <div>
                  <p className="text-2xl font-bold text-white">{totalCount}</p>
                  <p className="text-sm text-gray-400">전체 기능</p>
                </div>
              </div>
            </div>
            <div className="glass-card px-6 py-4">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-8 h-8 text-blue-400" />
                <div>
                  <p className="text-2xl font-bold text-white">
                    {Math.round((completedCount / totalCount) * 100)}%
                  </p>
                  <p className="text-sm text-gray-400">완성도</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 능력 카테고리 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon
            return (
              <div
                key={index}
                className={`glass-card bg-gradient-to-br ${capability.color} border border-white/10`}
              >
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mr-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-white">{capability.category}</h2>
                </div>

                <div className="space-y-4">
                  {capability.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="bg-dark-800/50 rounded-xl p-4 border border-dark-700/50 hover:border-primary-500/30 transition-all"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className="text-white font-medium mb-1">{feature.name}</h3>
                          <p className="text-gray-400 text-sm">{feature.description}</p>
                        </div>
                        <div className="ml-4">
                          {getStatusBadge(feature.status)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* 요약 */}
        <div className="mt-8 glass-card">
          <h2 className="text-2xl font-bold text-white mb-4">📝 요약</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-dark-800/50 rounded-xl p-4">
              <h3 className="text-white font-semibold mb-2">✅ 완전 구현</h3>
              <p className="text-gray-400 text-sm">
                메모리 시스템, 개인화, 작업 관리, 상태 모니터링 등 핵심 기능이 완전히 구현되었습니다.
              </p>
            </div>
            <div className="bg-dark-800/50 rounded-xl p-4">
              <h3 className="text-white font-semibold mb-2">🎨 UI 완료</h3>
              <p className="text-gray-400 text-sm">
                검색, 파일 첨부, 전문 도구 등 UI는 완료되었으며, 백엔드 연동이 필요한 상태입니다.
              </p>
            </div>
            <div className="bg-dark-800/50 rounded-xl p-4">
              <h3 className="text-white font-semibold mb-2">🚀 확장 가능</h3>
              <p className="text-gray-400 text-sm">
                모듈화된 구조로 새로운 기능 추가와 확장이 용이합니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AICapabilities
