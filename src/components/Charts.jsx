import React from 'react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

function Charts() {
  const lineData = [
    { name: '1월', 매출: 4000, 사용자: 2400 },
    { name: '2월', 매출: 3000, 사용자: 1398 },
    { name: '3월', 매출: 2000, 사용자: 9800 },
    { name: '4월', 매출: 2780, 사용자: 3908 },
    { name: '5월', 매출: 1890, 사용자: 4800 },
    { name: '6월', 매출: 2390, 사용자: 3800 },
    { name: '7월', 매출: 3490, 사용자: 4300 },
  ]

  const barData = [
    { name: '월', 값: 4000 },
    { name: '화', 값: 3000 },
    { name: '수', 값: 2000 },
    { name: '목', 값: 2780 },
    { name: '금', 값: 1890 },
    { name: '토', 값: 2390 },
    { name: '일', 값: 3490 },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">매출 추이</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="매출" stroke="#0ea5e9" strokeWidth={2} />
            <Line type="monotone" dataKey="사용자" stroke="#8b5cf6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">주간 통계</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="값" fill="#0ea5e9" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default Charts
