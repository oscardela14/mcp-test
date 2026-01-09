import React from 'react'
import { TrendingUp, Users, DollarSign, Activity } from 'lucide-react'

function StatsCards() {
  const stats = [
    {
      title: '총 매출',
      value: '₩12,450,000',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'bg-green-500',
    },
    {
      title: '사용자 수',
      value: '2,341',
      change: '+8.2%',
      trend: 'up',
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      title: '주문 수',
      value: '1,234',
      change: '+5.1%',
      trend: 'up',
      icon: Activity,
      color: 'bg-purple-500',
    },
    {
      title: '성장률',
      value: '24.3%',
      change: '+2.4%',
      trend: 'up',
      icon: TrendingUp,
      color: 'bg-orange-500',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mb-2">{stat.value}</p>
                <div className="flex items-center">
                  <span
                    className={`text-sm font-medium ${
                      stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {stat.change}
                  </span>
                  <span className="text-sm text-gray-500 ml-2">전월 대비</span>
                </div>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default StatsCards
