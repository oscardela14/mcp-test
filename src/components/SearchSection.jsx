import React, { useState, useRef, useEffect } from 'react'
import { Plus, Globe, Send, ChevronDown, User } from 'lucide-react'

function SearchSection() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showRoleDropdown, setShowRoleDropdown] = useState(false)
  const [showSettingsDropdown, setShowSettingsDropdown] = useState(false)
  const [selectedRole, setSelectedRole] = useState('역할')
  const roleDropdownRef = useRef(null)
  const settingsDropdownRef = useRef(null)

  // 외부 클릭 감지
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (roleDropdownRef.current && !roleDropdownRef.current.contains(event.target)) {
        setShowRoleDropdown(false)
      }
      if (settingsDropdownRef.current && !settingsDropdownRef.current.contains(event.target)) {
        setShowSettingsDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <div className="w-full">
      {/* 입력 필드 */}
      <div className="relative">
        <div className="bg-dark-800 rounded-2xl border border-dark-700 hover:border-dark-600 transition-all duration-200">
          <div className="flex items-center px-4 py-4">
            {/* 왼쪽 아이콘들 */}
            <div className="flex items-center gap-3 mr-4">
              <button className="p-2 text-gray-400 hover:text-white hover:bg-dark-700 rounded-lg transition-colors">
                <Plus className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-white hover:bg-dark-700 rounded-lg transition-colors">
                <Globe className="w-5 h-5" />
              </button>
            </div>

            {/* 입력창 */}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="무엇이든 물어보세요"
              className="flex-1 bg-transparent text-white text-base placeholder-gray-500 focus:outline-none"
            />

            {/* 오른쪽 컨트롤들 */}
            <div className="flex items-center gap-3 ml-4">
              {/* 역할 드롭다운 */}
              <div className="relative" ref={roleDropdownRef}>
                <button
                  onClick={() => setShowRoleDropdown(!showRoleDropdown)}
                  className="flex items-center gap-1 px-3 py-2 text-gray-400 hover:text-white hover:bg-dark-700 rounded-lg transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span className="text-sm">{selectedRole}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {showRoleDropdown && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-dark-800 border border-dark-700 rounded-lg shadow-xl z-10">
                    <button
                      onClick={() => {
                        setSelectedRole('개발자')
                        setShowRoleDropdown(false)
                      }}
                      className="w-full text-left px-4 py-2 text-white hover:bg-dark-700 rounded-t-lg"
                    >
                      개발자
                    </button>
                    <button
                      onClick={() => {
                        setSelectedRole('디자이너')
                        setShowRoleDropdown(false)
                      }}
                      className="w-full text-left px-4 py-2 text-white hover:bg-dark-700"
                    >
                      디자이너
                    </button>
                    <button
                      onClick={() => {
                        setSelectedRole('작가')
                        setShowRoleDropdown(false)
                      }}
                      className="w-full text-left px-4 py-2 text-white hover:bg-dark-700 rounded-b-lg"
                    >
                      작가
                    </button>
                  </div>
                )}
              </div>

              {/* 설정 드롭다운 */}
              <div className="relative" ref={settingsDropdownRef}>
                <button
                  onClick={() => setShowSettingsDropdown(!showSettingsDropdown)}
                  className="flex items-center gap-1 px-3 py-2 text-gray-400 hover:text-white hover:bg-dark-700 rounded-lg transition-colors"
                >
                  <span className="text-sm">설정</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {showSettingsDropdown && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-dark-800 border border-dark-700 rounded-lg shadow-xl z-10">
                    <button
                      onClick={() => setShowSettingsDropdown(false)}
                      className="w-full text-left px-4 py-2 text-white hover:bg-dark-700 rounded-t-lg"
                    >
                      일반 설정
                    </button>
                    <button
                      onClick={() => setShowSettingsDropdown(false)}
                      className="w-full text-left px-4 py-2 text-white hover:bg-dark-700"
                    >
                      고급 설정
                    </button>
                    <button
                      onClick={() => setShowSettingsDropdown(false)}
                      className="w-full text-left px-4 py-2 text-white hover:bg-dark-700 rounded-b-lg"
                    >
                      환경 설정
                    </button>
                  </div>
                )}
              </div>

              {/* 전송 버튼 */}
              <button
                disabled={!searchQuery.trim()}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  searchQuery.trim()
                    ? 'bg-primary-500 text-white hover:bg-primary-600'
                    : 'bg-dark-700 text-gray-600 cursor-not-allowed'
                }`}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchSection
