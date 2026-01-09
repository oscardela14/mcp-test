import React from 'react'
import { Brain, Ear, Volume2, CheckCircle2, XCircle, AlertCircle, Zap, TrendingUp } from 'lucide-react'

function AIAbilities() {
  const abilities = [
    {
      category: '🧠 지능 능력',
      icon: Brain,
      color: 'from-purple-500/20 to-pink-500/20',
      status: '우수',
      score: 85,
      features: [
        {
          name: '장기기억 시스템',
          description: '로컬 스토리지 기반 영구 메모리 저장 및 관리',
          status: '완료',
          level: '높음'
        },
        {
          name: '컨텍스트 인식',
          description: '사용자 패턴 학습 및 대화 컨텍스트 추적',
          status: '완료',
          level: '높음'
        },
        {
          name: '메모리 검색',
          description: '키워드 기반 메모리 검색 및 필터링',
          status: '완료',
          level: '높음'
        },
        {
          name: '개인화 시스템',
          description: '프로필 기반 개인화된 응답 생성',
          status: '완료',
          level: '높음'
        },
        {
          name: '작업 관리',
          description: '활성 작업 추적 및 진행률 관리',
          status: '완료',
          level: '중간'
        },
        {
          name: '지능형 추천',
          description: '컨텍스트 기반 작업 추천',
          status: '부분 완료',
          level: '중간'
        },
        {
          name: '자연어 처리',
          description: '텍스트 입력 이해 및 처리',
          status: 'UI 완료',
          level: '낮음'
        },
        {
          name: 'AI 추론',
          description: '복잡한 질문에 대한 논리적 추론',
          status: '미구현',
          level: '낮음'
        },
      ]
    },
    {
      category: '👂 청각 능력',
      icon: Ear,
      color: 'from-blue-500/20 to-cyan-500/20',
      status: '기본',
      score: 25,
      features: [
        {
          name: '음성 인식 UI',
          description: '실시간 녹음 버튼 및 인터페이스',
          status: 'UI 완료',
          level: '낮음'
        },
        {
          name: '마이크 접근',
          description: '브라우저 마이크 권한 요청',
          status: '미구현',
          level: '낮음'
        },
        {
          name: '음성-텍스트 변환',
          description: 'STT (Speech-to-Text) 기능',
          status: '미구현',
          level: '낮음'
        },
        {
          name: '실시간 전사',
          description: '음성을 실시간으로 텍스트로 변환',
          status: '미구현',
          level: '낮음'
        },
        {
          name: '다국어 음성 인식',
          description: '한국어, 영어 등 다국어 지원',
          status: '미구현',
          level: '낮음'
        },
        {
          name: '잡음 제거',
          description: '배경 소음 필터링',
          status: '미구현',
          level: '낮음'
        },
      ]
    },
    {
      category: '🗣️ 발음 능력',
      icon: Volume2,
      color: 'from-green-500/20 to-emerald-500/20',
      status: '미구현',
      score: 0,
      features: [
        {
          name: '텍스트-음성 변환',
          description: 'TTS (Text-to-Speech) 기능',
          status: '미구현',
          level: '낮음'
        },
        {
          name: '음성 출력',
          description: 'AI 응답을 음성으로 읽어주기',
          status: '미구현',
          level: '낮음'
        },
        {
          name: '목소리 선택',
          description: '다양한 음성 옵션 제공',
          status: '미구현',
          level: '낮음'
        },
        {
          name: '감정 표현',
          description: '감정이 담긴 자연스러운 발음',
          status: '미구현',
          level: '낮음'
        },
        {
          name: '속도 조절',
          description: '음성 재생 속도 조절',
          status: '미구현',
          level: '낮음'
        },
        {
          name: '다국어 발음',
          description: '한국어, 영어 등 다국어 TTS',
          status: '미구현',
          level: '낮음'
        },
      ]
    },
  ]

  const getStatusBadge = (status) => {
    if (status === '완료') {
      return <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs font-medium rounded-full border border-green-500/30">✓ 완료</span>
    } else if (status === 'UI 완료') {
      return <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs font-medium rounded-full border border-blue-500/30">🎨 UI 완료</span>
    } else if (status === '부분 완료') {
      return <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs font-medium rounded-full border border-yellow-500/30">🔄 부분 완료</span>
    } else {
      return <span className="px-2 py-1 bg-gray-500/20 text-gray-400 text-xs font-medium rounded-full border border-gray-500/30">❌ 미구현</span>
    }
  }

  const getLevelBadge = (level) => {
    if (level === '높음') {
      return <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">높음</span>
    } else if (level === '중간') {
      return <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-400 text-xs rounded-full">중간</span>
    } else {
      return <span className="px-2 py-0.5 bg-gray-500/20 text-gray-400 text-xs rounded-full">낮음</span>
    }
  }

  const getStatusIcon = (status) => {
    if (status === '우수') {
      return <CheckCircle2 className="w-6 h-6 text-green-400" />
    } else if (status === '기본') {
      return <AlertCircle className="w-6 h-6 text-yellow-400" />
    } else {
      return <XCircle className="w-6 h-6 text-gray-400" />
    }
  }

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-dark-950">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">AI 비서 능력 분석</h1>
          <p className="text-gray-400 text-lg">지능, 청각, 발음 능력의 현재 상태를 확인하세요</p>
        </div>

        {/* 전체 능력 요약 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {abilities.map((ability, index) => {
            const Icon = ability.icon
            return (
              <div key={index} className={`glass-card bg-gradient-to-br ${ability.color} border border-white/10`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-white">{ability.category}</h2>
                      <p className="text-sm text-gray-400">능력 수준</p>
                    </div>
                  </div>
                  {getStatusIcon(ability.status)}
                </div>
                
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">능력 점수</span>
                    <span className="text-2xl font-bold text-white">{ability.score}%</span>
                  </div>
                  <div className="w-full bg-dark-800 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full transition-all duration-500 ${
                        ability.score >= 70 ? 'bg-green-500' :
                        ability.score >= 30 ? 'bg-yellow-500' : 'bg-gray-500'
                      }`}
                      style={{ width: `${ability.score}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-400">상태:</span>
                  <span className={`text-sm font-medium ${
                    ability.status === '우수' ? 'text-green-400' :
                    ability.status === '기본' ? 'text-yellow-400' : 'text-gray-400'
                  }`}>
                    {ability.status}
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        {/* 상세 능력 목록 */}
        <div className="space-y-6">
          {abilities.map((ability, index) => {
            const Icon = ability.icon
            return (
              <div key={index} className={`glass-card bg-gradient-to-br ${ability.color} border border-white/10`}>
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mr-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{ability.category}</h2>
                    <p className="text-gray-400">현재 능력 점수: <span className="text-white font-semibold">{ability.score}%</span></p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ability.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="bg-dark-800/50 rounded-xl p-4 border border-dark-700/50 hover:border-primary-500/30 transition-all"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-white font-medium">{feature.name}</h3>
                            {getLevelBadge(feature.level)}
                          </div>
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

        {/* 개선 제안 */}
        <div className="mt-8 glass-card">
          <h2 className="text-2xl font-bold text-white mb-4">💡 개선 제안</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-dark-800/50 rounded-xl p-4">
              <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary-400" />
                지능 능력 강화
              </h3>
              <p className="text-gray-400 text-sm mb-2">
                현재 85%로 우수한 수준이지만, 다음 기능 추가로 더욱 향상 가능:
              </p>
              <ul className="text-gray-400 text-sm space-y-1">
                <li>• AI API 연동 (OpenAI, Claude 등)</li>
                <li>• 자연어 처리 엔진 통합</li>
                <li>• 고급 추론 기능</li>
              </ul>
            </div>
            <div className="bg-dark-800/50 rounded-xl p-4">
              <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                <Ear className="w-5 h-5 text-blue-400" />
                청각 능력 개발
              </h3>
              <p className="text-gray-400 text-sm mb-2">
                현재 25%로 기본 수준. 다음 기능 구현 필요:
              </p>
              <ul className="text-gray-400 text-sm space-y-1">
                <li>• Web Speech API 통합</li>
                <li>• 실시간 음성 인식</li>
                <li>• 다국어 STT 지원</li>
              </ul>
            </div>
            <div className="bg-dark-800/50 rounded-xl p-4">
              <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                <Volume2 className="w-5 h-5 text-green-400" />
                발음 능력 개발
              </h3>
              <p className="text-gray-400 text-sm mb-2">
                현재 0%로 미구현 상태. 다음 기능 구현 필요:
              </p>
              <ul className="text-gray-400 text-sm space-y-1">
                <li>• Web Speech API TTS</li>
                <li>• 음성 합성 엔진 통합</li>
                <li>• 자연스러운 발음 구현</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIAbilities
