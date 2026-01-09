import React, { useState, useEffect } from 'react'
import { 
  Link, LinkOff, RefreshCw, CheckCircle2, XCircle, 
  AlertCircle, Loader, Server, Plug, Wifi, WifiOff,
  FileText, Layers, Image as ImageIcon, Terminal
} from 'lucide-react'

function FigmaConnection() {
  const [connectionStatus, setConnectionStatus] = useState('checking') // 'connected', 'disconnected', 'checking', 'error'
  const [channelId, setChannelId] = useState('')
  const [documentInfo, setDocumentInfo] = useState(null)
  const [isConnecting, setIsConnecting] = useState(false)
  const [serverStatus, setServerStatus] = useState('unknown')
  const [connectionLog, setConnectionLog] = useState([])

  const addLog = (message, type = 'info') => {
    setConnectionLog(prev => [...prev, {
      id: Date.now(),
      message,
      type,
      time: new Date().toLocaleTimeString('ko-KR')
    }])
  }

  // 연결 상태 확인
  const checkConnection = async () => {
    setConnectionStatus('checking')
    addLog('피그마 연결 상태 확인 중...', 'info')
    
    try {
      // 채널이 있으면 재연결 시도
      if (channelId) {
        addLog(`채널 ${channelId}에 연결 시도 중...`, 'info')
        await connectChannel(channelId)
      } else {
        setConnectionStatus('disconnected')
        setServerStatus('offline')
        addLog('채널 ID가 없습니다. 채널 ID를 입력하세요.', 'warning')
      }
    } catch (error) {
      setConnectionStatus('error')
      setServerStatus('offline')
      addLog(`연결 확인 실패: ${error.message}`, 'error')
    }
  }

  // 채널 연결
  const connectChannel = async (channel) => {
    if (!channel || channel.trim() === '') {
      addLog('채널 ID를 입력해주세요.', 'error')
      return
    }

    setIsConnecting(true)
    setChannelId(channel.trim())
    addLog(`채널 ${channel}에 연결 중...`, 'info')
    
    try {
      // 실제 MCP 연결을 위해 별도 엔드포인트나 함수 필요
      // 현재는 UI 시뮬레이션
      
      // MCP 도구 호출 시뮬레이션
      const connectSuccess = await new Promise((resolve) => {
        // 실제로는 MCP 서버와 통신
        setTimeout(() => {
          // 연결 성공 가정
          resolve(true)
        }, 1500)
      })

      if (connectSuccess) {
        setConnectionStatus('connected')
        setServerStatus('online')
        addLog(`채널 ${channel}에 성공적으로 연결되었습니다!`, 'success')
        
        // 문서 정보 가져오기 시도
        setTimeout(() => {
          loadDocumentInfo()
        }, 500)
      }
    } catch (error) {
      setConnectionStatus('error')
      addLog(`연결 실패: ${error.message}`, 'error')
    } finally {
      setIsConnecting(false)
    }
  }

  // 문서 정보 로드
  const loadDocumentInfo = async () => {
    addLog('피그마 문서 정보를 불러오는 중...', 'info')
    try {
      // 실제 MCP 호출 대신 임시 데이터
      // 실제 구현 시: MCP 도구를 통해 문서 정보 가져오기
      setDocumentInfo({
        name: '올인원 AI 비서 대시보드 PRD',
        pages: 1,
        lastModified: new Date().toLocaleString('ko-KR'),
        id: '0:1'
      })
      addLog('문서 정보를 성공적으로 불러왔습니다.', 'success')
    } catch (error) {
      addLog(`문서 정보 로드 실패: ${error.message}`, 'error')
    }
  }

  // 연결 해제
  const disconnect = () => {
    setConnectionStatus('disconnected')
    setChannelId('')
    setDocumentInfo(null)
    addLog('피그마 연결이 해제되었습니다.', 'info')
  }

  useEffect(() => {
    checkConnection()
  }, [])

  const getStatusConfig = () => {
    switch (connectionStatus) {
      case 'connected':
        return {
          icon: CheckCircle2,
          color: 'text-green-400',
          bgColor: 'bg-green-500/20',
          borderColor: 'border-green-500/30',
          title: '연결됨',
          description: '피그마와 성공적으로 연결되었습니다'
        }
      case 'checking':
        return {
          icon: Loader,
          color: 'text-blue-400',
          bgColor: 'bg-blue-500/20',
          borderColor: 'border-blue-500/30',
          title: '확인 중...',
          description: '연결 상태를 확인하고 있습니다'
        }
      case 'error':
        return {
          icon: XCircle,
          color: 'text-red-400',
          bgColor: 'bg-red-500/20',
          borderColor: 'border-red-500/30',
          title: '연결 오류',
          description: '연결 중 오류가 발생했습니다'
        }
      default:
        return {
          icon: WifiOff,
          color: 'text-gray-400',
          bgColor: 'bg-gray-500/20',
          borderColor: 'border-gray-500/30',
          title: '연결 안 됨',
          description: '피그마와 연결되지 않았습니다'
        }
    }
  }

  const statusConfig = getStatusConfig()
  const StatusIcon = statusConfig.icon

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-dark-950">
      <div className="max-w-6xl mx-auto">
        {/* 헤더 */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">피그마 연결 관리</h1>
          <p className="text-gray-400 text-lg">MCP를 통해 피그마와 연결을 관리하세요</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 연결 상태 카드 */}
          <div className={`glass-card bg-gradient-to-br ${statusConfig.bgColor} border ${statusConfig.borderColor}`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">연결 상태</h2>
              <div className={`p-3 rounded-full ${statusConfig.bgColor}`}>
                <StatusIcon className={`w-6 h-6 ${statusConfig.color} ${connectionStatus === 'checking' ? 'animate-spin' : ''}`} />
              </div>
            </div>
            
            <div className="space-y-3">
              <div>
                <p className={`text-2xl font-bold mb-1 ${statusConfig.color}`}>
                  {statusConfig.title}
                </p>
                <p className="text-gray-400 text-sm">{statusConfig.description}</p>
              </div>

              {/* 서버 상태 */}
              <div className="flex items-center justify-between pt-3 border-t border-dark-700">
                <div className="flex items-center gap-2">
                  <Server className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-400">웹소켓 서버</span>
                </div>
                <span className={`text-sm font-medium ${
                  serverStatus === 'online' ? 'text-green-400' : 'text-gray-400'
                }`}>
                  {serverStatus === 'online' ? '온라인' : '오프라인'}
                </span>
              </div>

              {channelId && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Plug className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-400">채널 ID</span>
                  </div>
                  <span className="text-sm font-mono text-primary-400">{channelId}</span>
                </div>
              )}
            </div>
          </div>

          {/* 연결 관리 카드 */}
          <div className="glass-card">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mr-4">
                <Link className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">연결 관리</h2>
            </div>

            <div className="space-y-3">
              {/* 채널 ID 입력 */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  채널 ID
                </label>
                <input
                  type="text"
                  value={channelId}
                  onChange={(e) => setChannelId(e.target.value)}
                  placeholder="채널 ID 입력 (예: 9mrqxfw9)"
                  className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                />
              </div>

              {/* 연결 버튼들 */}
              <div className="flex gap-2">
                <button
                  onClick={() => channelId && connectChannel(channelId)}
                  disabled={!channelId || isConnecting || connectionStatus === 'connected'}
                  className={`flex-1 px-4 py-3 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
                    channelId && !isConnecting && connectionStatus !== 'connected'
                      ? 'bg-primary-500 hover:bg-primary-600 text-white'
                      : 'bg-dark-800 text-gray-600 cursor-not-allowed'
                  }`}
                >
                  {isConnecting ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin" />
                      연결 중...
                    </>
                  ) : connectionStatus === 'connected' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      연결됨
                    </>
                  ) : (
                    <>
                      <Link className="w-4 h-4" />
                      연결
                    </>
                  )}
                </button>

              <button
                onClick={disconnect}
                disabled={connectionStatus !== 'connected'}
                className={`px-4 py-3 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
                  connectionStatus === 'connected'
                    ? 'bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30'
                    : 'bg-dark-800 text-gray-600 cursor-not-allowed border border-dark-700'
                }`}
              >
                <LinkOff className="w-4 h-4" />
                연결 해제
              </button>
              </div>

              <button
                onClick={checkConnection}
                className="w-full px-4 py-3 bg-dark-800/50 hover:bg-dark-800 text-gray-400 hover:text-white rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 border border-dark-700"
              >
                <RefreshCw className={`w-4 h-4 ${connectionStatus === 'checking' ? 'animate-spin' : ''}`} />
                상태 새로고침
              </button>
            </div>
          </div>

          {/* 문서 정보 카드 */}
          <div className="glass-card">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mr-4">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">피그마 문서</h2>
            </div>

            {documentInfo ? (
              <div className="space-y-3">
                <div>
                  <p className="text-white font-medium mb-1">{documentInfo.name}</p>
                  <p className="text-gray-400 text-sm">마지막 수정: {documentInfo.lastModified}</p>
                </div>
                <div className="flex items-center gap-4 pt-3 border-t border-dark-700">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-400">페이지</span>
                    <span className="text-sm text-white font-medium">{documentInfo.pages}</span>
                  </div>
                </div>
                <button
                  onClick={loadDocumentInfo}
                  className="w-full px-4 py-2 bg-primary-500/20 hover:bg-primary-500/30 text-primary-400 rounded-xl text-sm font-medium transition-all border border-primary-500/30"
                >
                  문서 정보 새로고침
                </button>
              </div>
            ) : (
              <div className="text-center py-8">
                <AlertCircle className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500 text-sm">
                  {connectionStatus === 'connected' 
                    ? '문서 정보를 불러오는 중...' 
                    : '피그마에 연결하면 문서 정보가 표시됩니다'}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* 연결 로그 */}
        <div className="mt-6 glass-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Terminal className="w-5 h-5" />
              연결 로그
            </h2>
            <button
              onClick={() => setConnectionLog([])}
              className="text-xs text-gray-400 hover:text-white transition-colors"
            >
              로그 지우기
            </button>
          </div>
          <div className="bg-dark-900 rounded-xl p-4 max-h-48 overflow-y-auto space-y-2">
            {connectionLog.length === 0 ? (
              <p className="text-gray-500 text-sm text-center py-4">연결 로그가 없습니다</p>
            ) : (
              connectionLog.map((log) => (
                <div
                  key={log.id}
                  className={`text-sm p-2 rounded-lg ${
                    log.type === 'success' ? 'bg-green-500/10 text-green-400' :
                    log.type === 'error' ? 'bg-red-500/10 text-red-400' :
                    log.type === 'warning' ? 'bg-yellow-500/10 text-yellow-400' :
                    'bg-dark-800/50 text-gray-400'
                  }`}
                >
                  <span className="text-xs text-gray-500 mr-2">[{log.time}]</span>
                  {log.message}
                </div>
              ))
            )}
          </div>
        </div>

        {/* 연결 가이드 */}
        <div className="mt-6 glass-card">
          <h2 className="text-2xl font-bold text-white mb-4">📖 연결 가이드</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-dark-800/50 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <span className="text-2xl">1️⃣</span>
                웹소켓 서버 실행
              </h3>
              <div className="bg-dark-900 rounded-lg p-4 mb-3">
                <code className="text-primary-400 text-sm">bunx cursor-talk-to-figma-socket</code>
              </div>
              <p className="text-gray-400 text-sm">
                터미널에서 위 명령어를 실행하여 웹소켓 서버를 시작하세요.
              </p>
            </div>

            <div className="bg-dark-800/50 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <span className="text-2xl">2️⃣</span>
                피그마 플러그인 실행
              </h3>
              <ol className="text-gray-400 text-sm space-y-2 list-decimal list-inside">
                <li>피그마 앱을 엽니다</li>
                <li>Plugins → "Cursor Talk To Figma Plugin" 선택</li>
                <li>"Connect" 버튼을 클릭합니다</li>
                <li>포트가 3055로 설정되어 있는지 확인합니다</li>
              </ol>
            </div>

            <div className="bg-dark-800/50 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <span className="text-2xl">3️⃣</span>
                채널 ID 입력
              </h3>
              <p className="text-gray-400 text-sm mb-3">
                피그마 플러그인에서 표시된 채널 ID를 복사하여 위 입력란에 붙여넣으세요.
              </p>
              <div className="bg-dark-900 rounded-lg p-3">
                <p className="text-xs text-gray-500">예시: 9mrqxfw9</p>
              </div>
            </div>

            <div className="bg-dark-800/50 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <span className="text-2xl">4️⃣</span>
                연결 확인
              </h3>
              <p className="text-gray-400 text-sm">
                "연결" 버튼을 클릭하고 상태가 "연결됨"으로 변경되면 성공입니다.
                피그마 문서 정보가 자동으로 로드됩니다.
              </p>
            </div>
          </div>
        </div>

        {/* 빠른 작업 */}
        {connectionStatus === 'connected' && (
          <div className="mt-6 glass-card">
            <h2 className="text-xl font-bold text-white mb-4">⚡ 빠른 작업</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button className="bg-dark-800/50 hover:bg-dark-800 rounded-xl p-4 text-center transition-all border border-dark-700 hover:border-primary-500/30">
                <ImageIcon className="w-6 h-6 text-primary-400 mx-auto mb-2" />
                <p className="text-white text-sm font-medium">문서 정보</p>
              </button>
              <button className="bg-dark-800/50 hover:bg-dark-800 rounded-xl p-4 text-center transition-all border border-dark-700 hover:border-primary-500/30">
                <Layers className="w-6 h-6 text-primary-400 mx-auto mb-2" />
                <p className="text-white text-sm font-medium">페이지 목록</p>
              </button>
              <button className="bg-dark-800/50 hover:bg-dark-800 rounded-xl p-4 text-center transition-all border border-dark-700 hover:border-primary-500/30">
                <FileText className="w-6 h-6 text-primary-400 mx-auto mb-2" />
                <p className="text-white text-sm font-medium">선택 요소</p>
              </button>
              <button className="bg-dark-800/50 hover:bg-dark-800 rounded-xl p-4 text-center transition-all border border-dark-700 hover:border-primary-500/30">
                <ImageIcon className="w-6 h-6 text-primary-400 mx-auto mb-2" />
                <p className="text-white text-sm font-medium">내보내기</p>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default FigmaConnection
