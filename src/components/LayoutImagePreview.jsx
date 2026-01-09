import React from 'react'

function LayoutImagePreview() {
  return (
    <div className="min-h-screen bg-dark-950 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8 text-center">
          초지능 AGI 비서 대시보드 - 레이아웃 이미지
        </h1>

        {/* 레이아웃 다이어그램 이미지 */}
        <div className="bg-dark-900 rounded-2xl p-8 border border-dark-700">
          <svg
            viewBox="0 0 1200 800"
            className="w-full h-auto"
            style={{ maxHeight: '800px' }}
          >
            {/* 배경 */}
            <rect width="1200" height="800" fill="#030712" />

            {/* 헤더 */}
            <rect x="0" y="0" width="1200" height="60" fill="#111827" stroke="#374151" strokeWidth="2" />
            <rect x="20" y="15" width="30" height="30" fill="#374151" rx="4" />
            <text x="60" y="35" fill="#ef4444" fontSize="18" fontWeight="bold">2</text>
            <text x="85" y="35" fill="#ffffff" fontSize="14">전광훈 목사 구속영장 청구</text>
            <text x="320" y="35" fill="#9ca3af" fontSize="12">3개</text>
            <circle cx="1100" cy="30" r="12" fill="#374151" />
            <circle cx="1150" cy="30" r="12" fill="#374151" />
            <circle cx="1150" cy="30" r="4" fill="#f97316" />

            {/* 사이드바 */}
            <rect x="0" y="60" width="200" height="740" fill="#111827" stroke="#374151" strokeWidth="2" />
            <rect x="20" y="80" width="160" height="40" fill="#1f2937" rx="8" />
            <text x="30" y="105" fill="#ffffff" fontSize="14">홈</text>
            <rect x="20" y="130" width="160" height="40" fill="#1f2937" rx="8" />
            <text x="30" y="155" fill="#9ca3af" fontSize="14">운세</text>
            <rect x="20" y="180" width="160" height="40" fill="#1f2937" rx="8" />
            <text x="30" y="205" fill="#9ca3af" fontSize="14">도구</text>
            <rect x="20" y="230" width="160" height="40" fill="#1f2937" rx="8" />
            <text x="30" y="255" fill="#9ca3af" fontSize="14">혜택</text>
            <rect x="20" y="280" width="160" height="40" fill="#1f2937" rx="8" />
            <text x="30" y="305" fill="#9ca3af" fontSize="14">저장됨</text>

            {/* 메인 콘텐츠 영역 */}
            <rect x="200" y="60" width="1000" height="740" fill="#030712" />

            {/* AI 상태 패널 */}
            <rect x="240" y="100" width="920" height="60" fill="#1f2937" fillOpacity="0.7" rx="12" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.1" />
            <circle cx="270" cy="130" r="8" fill="#f97316" />
            <circle cx="270" cy="130" r="3" fill="#22c55e" />
            <text x="290" y="135" fill="#ffffff" fontSize="14" fontWeight="600">AGI 상태:</text>
            <text x="380" y="135" fill="#22c55e" fontSize="14" fontWeight="600">활성</text>
            <line x1="450" y1="120" x2="450" y2="140" stroke="#374151" strokeWidth="1" />
            <text x="470" y="135" fill="#9ca3af" fontSize="12">컨텍스트:</text>
            <text x="560" y="135" fill="#ffffff" fontSize="14" fontWeight="600">3개</text>
            <line x1="610" y1="120" x2="610" y2="140" stroke="#374151" strokeWidth="1" />
            <text x="630" y="135" fill="#9ca3af" fontSize="12">메모리:</text>
            <text x="700" y="135" fill="#ffffff" fontSize="14" fontWeight="600">12개</text>

            {/* 인사말 */}
            <text x="700" y="220" fill="#ffffff" fontSize="24" fontWeight="600" textAnchor="middle">🐯</text>
            <text x="700" y="250" fill="#ffffff" fontSize="18" fontWeight="500" textAnchor="middle">
              좋은 저녁입니다, 상필님!
            </text>
            <text x="700" y="275" fill="#ffffff" fontSize="16" textAnchor="middle">
              오늘 할 일 3개가 있습니다.
            </text>

            {/* 검색창 */}
            <rect x="240" y="320" width="920" height="70" fill="#1f2937" rx="12" stroke="#374151" strokeWidth="1" />
            <rect x="260" y="340" width="30" height="30" fill="#374151" rx="6" />
            <rect x="300" y="340" width="30" height="30" fill="#374151" rx="6" />
            <rect x="350" y="350" width="500" height="20" fill="transparent" stroke="#4b5563" strokeWidth="1" strokeDasharray="4,4" />
            <text x="360" y="365" fill="#6b7280" fontSize="14">무엇이든 물어보세요</text>
            <rect x="870" y="345" width="60" height="25" fill="#374151" rx="6" />
            <text x="900" y="362" fill="#9ca3af" fontSize="12" textAnchor="middle">역할</text>
            <rect x="940" y="345" width="60" height="25" fill="#374151" rx="6" />
            <text x="970" y="362" fill="#9ca3af" fontSize="12" textAnchor="middle">설정</text>
            <rect x="1010" y="340" width="30" height="30" fill="#f97316" rx="6" />

            {/* 추천 작업 */}
            <rect x="240" y="420" width="920" height="120" fill="#1f2937" fillOpacity="0.7" rx="12" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.1" />
            <text x="270" y="445" fill="#ffffff" fontSize="16" fontWeight="600">💡 추천 작업</text>
            <rect x="270" y="460" width="200" height="60" fill="#374151" fillOpacity="0.5" rx="8" />
            <text x="370" y="485" fill="#ffffff" fontSize="20" textAnchor="middle">📅</text>
            <text x="370" y="510" fill="#ffffff" fontSize="12" textAnchor="middle">일정 확인</text>
            <rect x="490" y="460" width="200" height="60" fill="#374151" fillOpacity="0.5" rx="8" />
            <text x="590" y="485" fill="#ffffff" fontSize="20" textAnchor="middle">📰</text>
            <text x="590" y="510" fill="#ffffff" fontSize="12" textAnchor="middle">오늘의 뉴스</text>
            <rect x="710" y="460" width="200" height="60" fill="#374151" fillOpacity="0.5" rx="8" />
            <text x="810" y="485" fill="#ffffff" fontSize="20" textAnchor="middle">💰</text>
            <text x="810" y="510" fill="#ffffff" fontSize="12" textAnchor="middle">지출 보고서</text>
            <rect x="930" y="460" width="200" height="60" fill="#374151" fillOpacity="0.5" rx="8" />
            <text x="1030" y="485" fill="#ffffff" fontSize="20" textAnchor="middle">📝</text>
            <text x="1030" y="510" fill="#ffffff" fontSize="12" textAnchor="middle">작업 관리</text>

            {/* 활성 작업 */}
            <rect x="240" y="570" width="920" height="150" fill="#1f2937" fillOpacity="0.7" rx="12" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.1" />
            <text x="270" y="595" fill="#ffffff" fontSize="16" fontWeight="600">📋 활성 작업</text>
            <rect x="270" y="610" width="880" height="45" fill="#374151" fillOpacity="0.5" rx="8" />
            <circle cx="290" cy="632" r="6" fill="#f97316" />
            <text x="310" y="638" fill="#ffffff" fontSize="13" fontWeight="500">블로그 포스트 작성</text>
            <text x="850" y="625" fill="#9ca3af" fontSize="11">진행중</text>
            <text x="1050" y="625" fill="#9ca3af" fontSize="11">60%</text>
            <rect x="310" y="640" width="700" height="6" fill="#1f2937" rx="3" />
            <rect x="310" y="640" width="420" height="6" fill="#f97316" rx="3" />
            <rect x="270" y="665" width="880" height="40" fill="#374151" fillOpacity="0.5" rx="8" />
            <circle cx="290" cy="685" r="6" fill="#6b7280" />
            <text x="310" y="691" fill="#ffffff" fontSize="13" fontWeight="500">코드 리뷰</text>
            <text x="1050" y="691" fill="#9ca3af" fontSize="11">대기중</text>

            {/* 탭 버튼 */}
            <rect x="400" y="750" width="120" height="35" fill="#ffffff" rx="8" />
            <text x="460" y="772" fill="#111827" fontSize="13" fontWeight="600" textAnchor="middle">채팅</text>
            <rect x="540" y="750" width="150" height="35" fill="#1f2937" rx="8" />
            <text x="615" y="772" fill="#9ca3af" fontSize="13" textAnchor="middle">AI 탐지방어</text>
            <rect x="700" y="750" width="130" height="35" fill="#1f2937" rx="8" />
            <text x="765" y="772" fill="#9ca3af" fontSize="13" textAnchor="middle">유튜브 요약</text>
            <rect x="850" y="750" width="130" height="35" fill="#1f2937" rx="8" />
            <text x="915" y="772" fill="#9ca3af" fontSize="13" textAnchor="middle">실시간 녹음</text>
          </svg>
        </div>

        {/* 레이아웃 설명 */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-dark-800/50 rounded-xl p-6 border border-dark-700">
            <h3 className="text-white font-bold mb-3 text-lg">🎯 레이아웃 구조</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>• 상단 헤더: 네비게이션 및 알림</li>
              <li>• 왼쪽 사이드바: 메뉴 네비게이션</li>
              <li>• AI 상태 패널: 실시간 상태 표시</li>
              <li>• 인사말: 개인화된 메시지</li>
              <li>• 검색창: 통합 입력 인터페이스</li>
              <li>• 추천 작업: 지능형 빠른 작업</li>
              <li>• 활성 작업: 진행 중인 작업 관리</li>
            </ul>
          </div>
          <div className="bg-dark-800/50 rounded-xl p-6 border border-dark-700">
            <h3 className="text-white font-bold mb-3 text-lg">✨ 주요 기능</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>• 컨텍스트 인식: 사용자 패턴 학습</li>
              <li>• 장기기억: 메모리 시스템 통합</li>
              <li>• 실시간 상태: AGI 활성 상태 표시</li>
              <li>• 작업 추적: 진행률 시각화</li>
              <li>• 지능형 추천: AI 기반 제안</li>
              <li>• 멀티모달: 다양한 입력 방식 지원</li>
            </ul>
          </div>
        </div>

        {/* 다운로드 버튼 */}
        <div className="mt-8 text-center">
          <button
            onClick={() => {
              const svg = document.querySelector('svg')
              if (svg) {
                const svgData = new XMLSerializer().serializeToString(svg)
                const canvas = document.createElement('canvas')
                const ctx = canvas.getContext('2d')
                const img = new Image()
                img.onload = () => {
                  canvas.width = img.width
                  canvas.height = img.height
                  ctx.drawImage(img, 0, 0)
                  const pngFile = canvas.toDataURL('image/png')
                  const downloadLink = document.createElement('a')
                  downloadLink.download = 'agi-dashboard-layout.png'
                  downloadLink.href = pngFile
                  downloadLink.click()
                }
                img.src = 'data:image/svg+xml;base64,' + btoa(svgData)
              }
            }}
            className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-xl font-medium transition-colors"
          >
            📥 이미지로 다운로드
          </button>
        </div>
      </div>
    </div>
  )
}

export default LayoutImagePreview
