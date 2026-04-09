import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useHealthData } from '../hooks/useHealthData'
import HealthMetricCard from '../components/HealthMetricCard'
import LoadingSpinner from '../components/LoadingSpinner'
import { 
  getHeartRateStatus, 
  getOxygenStatus, 
  getSleepStatus, 
  getStressStatus,
  getRiskColor,
  getRiskText
} from '../utils/helpers'

const HealthDashboard = () => {
  const navigate = useNavigate()
  const { isAuthenticated, user } = useAuth()
  const { healthData, loading, syncWithWatch } = useHealthData()

  if (!isAuthenticated) {
    navigate('/login')
    return null
  }

  // إذا كان المستخدم طبيب، اذهب إلى dashboard الطبيب
  if (user?.role === 'doctor') {
    navigate('/doctor-dashboard')
    return null
  }

  if (loading) {
    return (
      <div className="shefa-page-inner min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  const heartRateStatus = getHeartRateStatus(healthData?.heartRate)
  const oxygenStatus = getOxygenStatus(healthData?.bloodOxygen)
  const sleepStatus = getSleepStatus(healthData?.sleepHours)
  const stressStatus = getStressStatus(healthData?.stressLevel)
  const alerts = healthData?.alerts || []
  const riskScore = healthData?.riskScore

  return (
    <div className="shefa-page-inner py-10 md:py-12" style={{ direction: 'rtl' }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-shefa-light-blue/80 text-shefa-primary text-xs font-semibold mb-2 border border-white/50">
              صحتك أولوية
            </span>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-shefa-teal-dark to-shefa-primary bg-clip-text text-transparent">
              لوحة البيانات الصحية
            </h1>
          </div>
          <button
            type="button"
            onClick={syncWithWatch}
            className="bg-shefa-primary text-white px-6 py-3 rounded-shefa-nav hover:opacity-95 transition-opacity border border-white/25 shadow-md shrink-0"
          >
            🔄 مزامنة مع الساعة
          </button>
        </div>

        {riskScore && (
          <div className="shefa-content-card p-6 md:p-8 mb-6 border border-shefa-light-blue/35">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-shefa-text mb-2">مستوى الخطر</h2>
                <p className="text-shefa-muted">بناءً على تحليل البيانات الصحية</p>
              </div>
              <div className={`${getRiskColor(riskScore)} text-white px-8 py-4 rounded-shefa-nav text-2xl font-bold shadow-md`}>
                {getRiskText(riskScore)}
              </div>
            </div>
          </div>
        )}

        {alerts.length > 0 && (
          <div className="bg-red-50/90 backdrop-blur-sm border border-red-200/80 rounded-shefa-2xl p-6 mb-6 shadow-shefa-glass">
            <h3 className="text-xl font-bold text-red-800 mb-4">⚠️ تنبيهات مهمة</h3>
            <div className="space-y-2">
              {alerts.map((alert, index) => (
                <div key={index} className="bg-white/95 rounded-[18px] p-4 border border-red-200/60">
                  <p className="text-red-800 font-semibold">{alert.message}</p>
                  <p className="text-sm text-red-600 mt-1">{alert.timestamp}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Health Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          <HealthMetricCard
            title="معدل ضربات القلب"
            value={healthData?.heartRate}
            unit="bpm"
            icon="❤️"
            status={heartRateStatus}
            statusMessage={heartRateStatus.message}
          />
          
          <HealthMetricCard
            title="الأكسجين في الدم"
            value={healthData?.bloodOxygen}
            unit="%"
            icon="🫁"
            status={oxygenStatus}
            statusMessage={oxygenStatus.message}
          />
          
          <HealthMetricCard
            title="الخطوات اليومية"
            value={healthData?.steps?.toLocaleString()}
            icon="🚶"
            progress={healthData?.steps}
            progressMax={10000}
          />
          
          <HealthMetricCard
            title="ساعات النوم"
            value={healthData?.sleepHours}
            unit="ساعة"
            icon="😴"
            status={{ color: 'text-shefa-primary' }}
            statusMessage={sleepStatus.message}
          />
          
          <HealthMetricCard
            title="مستوى التوتر"
            value={healthData?.stressLevel}
            unit="/10"
            icon="🧘"
            status={{ 
              color: healthData?.stressLevel > 7 ? 'text-red-600' :
                     healthData?.stressLevel > 4 ? 'text-yellow-600' : 'text-green-600'
            }}
            statusMessage={stressStatus.message}
          >
            <div className="w-full bg-shefa-light-blue/50 rounded-full h-2.5 mt-2 overflow-hidden">
              <div
                className={`h-2.5 rounded-full ${
                  healthData?.stressLevel > 7 ? 'bg-red-500' :
                  healthData?.stressLevel > 4 ? 'bg-yellow-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${((healthData?.stressLevel || 0) / 10) * 100}%` }}
              />
            </div>
          </HealthMetricCard>
          
          <HealthMetricCard
            title="آخر تحديث"
            value={healthData?.lastUpdate ? new Date(healthData.lastUpdate).toLocaleString('ar-EG', { 
              hour: '2-digit', 
              minute: '2-digit',
              day: 'numeric',
              month: 'short'
            }) : 'لا توجد بيانات'}
            icon="🕐"
          />
        </div>

        <div className="shefa-content-card p-6 md:p-8 border border-shefa-light-blue/35">
          <h3 className="text-xl font-bold text-shefa-text mb-5">إجراءات سريعة</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => navigate('/health-analytics')}
              className="bg-shefa-primary text-white px-6 py-3 rounded-shefa-nav hover:opacity-95 transition-opacity border border-white/20 shadow-md"
            >
              📊 عرض التحليلات التفصيلية
            </button>
            <button
              type="button"
              onClick={() => navigate('/emergency')}
              className="bg-red-500 text-white px-6 py-3 rounded-shefa-nav hover:bg-red-600 transition-colors border border-white/20 shadow-md"
            >
              🚨 طوارئ
            </button>
            <button
              type="button"
              onClick={() => navigate('/doctors')}
              className="bg-emerald-600 text-white px-6 py-3 rounded-shefa-nav hover:bg-emerald-700 transition-colors border border-white/20 shadow-md"
            >
              👨‍⚕️ احجز موعد مع طبيب
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HealthDashboard
