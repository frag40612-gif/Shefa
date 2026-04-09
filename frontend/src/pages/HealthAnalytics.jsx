import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import API from '../api'

const HealthAnalytics = () => {
  const { isAuthenticated } = useAuth()
  const [analytics, setAnalytics] = useState({
    heartRateTrend: [],
    oxygenTrend: [],
    sleepTrend: [],
    stepsTrend: [],
    anomalies: [],
    insights: []
  })
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('week') // week, month, year

  useEffect(() => {
    if (!isAuthenticated) return
    fetchAnalytics()
  }, [isAuthenticated, timeRange])

  const fetchAnalytics = async () => {
    try {
      setLoading(true)
      try {
        const response = await API.get(`/health/analytics?range=${timeRange}`)
        setAnalytics(response.data)
      } catch (error) {
        // بيانات تجريبية
        setAnalytics({
          heartRateTrend: [
            { date: '2024-12-19', value: 72 },
            { date: '2024-12-20', value: 75 },
            { date: '2024-12-21', value: 70 },
            { date: '2024-12-22', value: 78 },
            { date: '2024-12-23', value: 73 },
            { date: '2024-12-24', value: 76 },
            { date: '2024-12-25', value: 74 }
          ],
          oxygenTrend: [
            { date: '2024-12-19', value: 98 },
            { date: '2024-12-20', value: 97 },
            { date: '2024-12-21', value: 99 },
            { date: '2024-12-22', value: 98 },
            { date: '2024-12-23', value: 96 },
            { date: '2024-12-24', value: 98 },
            { date: '2024-12-25', value: 99 }
          ],
          sleepTrend: [
            { date: '2024-12-19', value: 7.5 },
            { date: '2024-12-20', value: 6.5 },
            { date: '2024-12-21', value: 8.0 },
            { date: '2024-12-22', value: 7.0 },
            { date: '2024-12-23', value: 7.5 },
            { date: '2024-12-24', value: 6.0 },
            { date: '2024-12-25', value: 8.5 }
          ],
          stepsTrend: [
            { date: '2024-12-19', value: 8500 },
            { date: '2024-12-20', value: 9200 },
            { date: '2024-12-21', value: 7800 },
            { date: '2024-12-22', value: 10500 },
            { date: '2024-12-23', value: 8800 },
            { date: '2024-12-24', value: 9500 },
            { date: '2024-12-25', value: 10200 }
          ],
          anomalies: [
            {
              type: 'heartRate',
              message: 'ارتفاع مفاجئ في معدل ضربات القلب',
              timestamp: '2024-12-22 14:30',
              severity: 'medium'
            },
            {
              type: 'sleep',
              message: 'قلة نوم لمدة 3 أيام متتالية',
              timestamp: '2024-12-24',
              severity: 'low'
            }
          ],
          insights: [
            'معدل النوم تحسن بنسبة 12% هذا الأسبوع',
            'مستوى النشاط البدني جيد ومستقر',
            'معدل ضربات القلب في النطاق الطبيعي'
          ]
        })
      }
      setLoading(false)
    } catch (error) {
      console.error('Error fetching analytics:', error)
      setLoading(false)
    }
  }

  const SimpleChart = ({ data, title, color = '#3E8295', unit = '' }) => {
    if (!data || data.length === 0) return <p className="text-shefa-muted">لا توجد بيانات</p>
    
    const values = data.map(d => d.value)
    const max = Math.max(...values)
    const min = Math.min(...values)
    const avg = values.reduce((a, b) => a + b, 0) / values.length

    return (
      <div className="shefa-content-card p-6 border border-shefa-light-blue/35">
        <h3 className="text-xl font-bold text-shefa-text mb-4">{title}</h3>
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-shefa-muted mb-4">
            <span>الحد الأدنى: {min}{unit}</span>
            <span>المتوسط: {avg.toFixed(1)}{unit}</span>
            <span>الحد الأقصى: {max}{unit}</span>
          </div>
          <div className="flex items-end gap-2 h-48">
            {data.map((item, index) => {
              const height = ((item.value - min) / (max - min || 1)) * 100
              return (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full rounded-t"
                    style={{
                      height: `${height}%`,
                      backgroundColor: color,
                      minHeight: '4px'
                    }}
                    title={`${item.value}${unit}`}
                  ></div>
                  <span className="text-xs text-shefa-muted mt-2 transform -rotate-45 origin-top-left">
                    {new Date(item.date).toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' })}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="shefa-page-inner min-h-screen flex items-center justify-center">
        <div className="text-2xl font-semibold text-shefa-primary">جاري التحميل...</div>
      </div>
    )
  }

  return (
    <div className="shefa-page-inner py-10 md:py-12" style={{ direction: 'rtl' }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-shefa-light-blue/80 text-shefa-primary text-xs font-semibold mb-2 border border-white/50">
              تحليلات ذكية
            </span>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-shefa-teal-dark to-shefa-primary bg-clip-text text-transparent">
              التحليلات الصحية
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {['week', 'month', 'year'].map((range) => (
              <button
                key={range}
                type="button"
                onClick={() => setTimeRange(range)}
                className={`px-5 py-2.5 rounded-full font-medium border transition-all ${
                  timeRange === range
                    ? 'bg-shefa-primary text-white border-shefa-primary shadow-md'
                    : 'bg-white/90 text-shefa-text border-shefa-light-blue/50 hover:border-shefa-primary/35'
                }`}
              >
                {range === 'week' ? 'أسبوع' : range === 'month' ? 'شهر' : 'سنة'}
              </button>
            ))}
          </div>
        </div>

        {/* Insights */}
        {analytics.insights && analytics.insights.length > 0 && (
          <div className="bg-shefa-cta text-white rounded-shefa-2xl shadow-xl p-6 md:p-8 mb-6 border border-white/15">
            <h2 className="text-2xl font-bold mb-4">💡 رؤى وتحليلات</h2>
            <ul className="space-y-2 text-on-dark-secondary">
              {analytics.insights.map((insight, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-white">•</span>
                  <span className="text-white/95">{insight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <SimpleChart
            data={analytics.heartRateTrend}
            title="معدل ضربات القلب"
            color="#ef4444"
            unit=" bpm"
          />
          <SimpleChart
            data={analytics.oxygenTrend}
            title="الأكسجين في الدم"
            color="#3b82f6"
            unit="%"
          />
          <SimpleChart
            data={analytics.sleepTrend}
            title="ساعات النوم"
            color="#8b5cf6"
            unit=" ساعة"
          />
          <SimpleChart
            data={analytics.stepsTrend}
            title="الخطوات اليومية"
            color="#10b981"
            unit=" خطوة"
          />
        </div>

        {/* Anomalies */}
        {analytics.anomalies && analytics.anomalies.length > 0 && (
          <div className="shefa-content-card p-6 md:p-8 border border-shefa-light-blue/35">
            <h2 className="text-2xl font-bold text-shefa-text mb-4">⚠️ حالات شاذة مكتشفة</h2>
            <div className="space-y-3">
              {analytics.anomalies.map((anomaly, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-[20px] border ${
                    anomaly.severity === 'high'
                      ? 'bg-red-50/90 border-red-200'
                      : anomaly.severity === 'medium'
                      ? 'bg-amber-50/90 border-amber-200'
                      : 'bg-shefa-light-blue/40 border-shefa-light-blue/60'
                  }`}
                >
                  <p className="font-semibold text-shefa-text">{anomaly.message}</p>
                  <p className="text-sm text-shefa-muted mt-1">{anomaly.timestamp}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default HealthAnalytics
