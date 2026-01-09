import React from 'react'
import { MoreVertical, ArrowUpRight, ArrowDownRight } from 'lucide-react'

function DataTable() {
  const tableData = [
    { id: 1, 제품: '제품 A', 카테고리: '전자제품', 판매량: 1234, 매출: '₩2,450,000', 상태: '활성' },
    { id: 2, 제품: '제품 B', 카테고리: '의류', 판매량: 856, 매출: '₩1,890,000', 상태: '활성' },
    { id: 3, 제품: '제품 C', 카테고리: '식품', 판매량: 2341, 매출: '₩3,120,000', 상태: '활성' },
    { id: 4, 제품: '제품 D', 카테고리: '전자제품', 판매량: 567, 매출: '₩890,000', 상태: '대기' },
    { id: 5, 제품: '제품 E', 카테고리: '의류', 판매량: 1890, 매출: '₩2,340,000', 상태: '활성' },
  ]

  const getStatusBadge = (status) => {
    if (status === '활성') {
      return (
        <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
          {status}
        </span>
      )
    }
    return (
      <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
        {status}
      </span>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">최근 거래</h2>
          <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            전체 보기
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                제품
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                카테고리
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                판매량
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                매출
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                상태
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                작업
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {tableData.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{row.제품}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{row.카테고리}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{row.판매량.toLocaleString()}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{row.매출}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">{getStatusBadge(row.상태)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DataTable
