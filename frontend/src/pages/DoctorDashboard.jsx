import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import API from '../api'

const DoctorDashboard = () => {
  const { isAuthenticated, user } = useAuth()
  const navigate = useNavigate()
  const [patients, setPatients] = useState([])
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedPatient, setSelectedPatient] = useState(null)
  const [filter, setFilter] = useState('all') // all, high-risk, alerts

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    // التحقق من أن المستخدم طبيب
    if (user?.role !== 'doctor') {
      navigate('/')
      return
    }
    fetchData()
  }, [isAuthenticated, navigate, user])

  const fetchData = async () => {
    try {
      setLoading(true)
      try {
        const [patientsRes, alertsRes] = await Promise.all([
          API.get('/doctor/patients'),
          API.get('/doctor/alerts')
        ])
        setPatients(patientsRes.data)
        setAlerts(alertsRes.data)
      } catch (error) {
        // بيانات تجريبية
        setPatients([
          {
            _id: '1',
            name: 'أحمد محمد',
            age: 45,
            condition: 'أمراض القلب',
            riskScore: 'high',
            lastUpdate: '2024-12-25 10:30',
            healthData: {
              heartRate: 95,
              bloodOxygen: 96,
              steps: 3200,
              sleepHours: 5.5
            },
            alerts: 2
          },
          {
            _id: '2',
            name: 'فاطمة علي',
            age: 32,
            condition: 'سكري',
            riskScore: 'medium',
            lastUpdate: '2024-12-25 09:15',
            healthData: {
              heartRate: 78,
              bloodOxygen: 98,
              steps: 8500,
              sleepHours: 7.0
            },
            alerts: 0
          },
          {
            _id: '3',
            name: 'محمد حسن',
            age: 28,
            condition: 'ربو',
            riskScore: 'low',
            lastUpdate: '2024-12-25 11:00',
            healthData: {
              heartRate: 72,
              bloodOxygen: 97,
              steps: 12000,
              sleepHours: 8.0
            },
            alerts: 0
          }
        ])
        setAlerts([
          {
            _id: '1',
            patientId: '1',
            patientName: 'أحمد محمد',
            type: 'heartRate',
            message: 'ارتفاع مفاجئ في معدل ضربات القلب',
            severity: 'high',
            timestamp: '2024-12-25 10:30'
          },
          {
            _id: '2',
            patientId: '1',
            patientName: 'أحمد محمد',
            type: 'oxygen',
            message: 'انخفاض في مستوى الأكسجين',
            severity: 'medium',
            timestamp: '2024-12-25 09:45'
          }
        ])
      }
      setLoading(false)
    } catch (error) {
      console.error('Error fetching data:', error)
      setLoading(false)
    }
  }

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'high':
        return 'bg-red-500'
      case 'medium':
        return 'bg-yellow-500'
      case 'low':
        return 'bg-green-500'
      default:
        return 'bg-gray-500'
    }
  }

  const getRiskText = (risk) => {
    switch (risk) {
      case 'high':
        return 'عالي'
      case 'medium':
        return 'متوسط'
      case 'low':
        return 'منخفض'
      default:
        return 'غير محدد'
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'text-red-600 bg-red-50 border-red-200'
      case 'medium':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'low':
        return 'text-blue-600 bg-blue-50 border-blue-200'
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  const filteredPatients = patients.filter(patient => {
    if (filter === 'high-risk') return patient.riskScore === 'high'
    if (filter === 'alerts') return patient.alerts > 0
    return true
  })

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
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-10">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-shefa-light-blue/80 text-shefa-primary text-xs font-semibold mb-2 border border-white/50">
              لوحة الطبيب
            </span>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-shefa-teal-dark to-shefa-primary bg-clip-text text-transparent">
              لوحة تحكم الطبيب
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {['all', 'high-risk', 'alerts'].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`px-5 py-2.5 rounded-full font-medium border transition-all ${
                  filter === f
                    ? 'bg-shefa-primary text-white border-shefa-primary shadow-md'
                    : 'bg-white/90 text-shefa-text border-shefa-light-blue/50 hover:border-shefa-primary/35'
                }`}
              >
                {f === 'all' ? 'الكل' : f === 'high-risk' ? 'خطر عالي' : 'تنبيهات'}
              </button>
            ))}
          </div>
        </div>

        {alerts.length > 0 && (
          <div className="bg-red-50/90 backdrop-blur-sm border border-red-200/80 rounded-shefa-2xl p-6 mb-6 shadow-shefa-glass">
            <h2 className="text-2xl font-bold text-red-800 mb-4">⚠️ تنبيهات عاجلة</h2>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div
                  key={alert._id}
                  className={`p-4 rounded-[20px] border ${getSeverityColor(alert.severity)}`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <p className="font-semibold text-shefa-text">{alert.patientName}</p>
                      <p className="text-sm mt-1">{alert.message}</p>
                      <p className="text-xs mt-1 opacity-75">{alert.timestamp}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedPatient(patients.find(p => p._id === alert.patientId))}
                      className="bg-shefa-primary text-white px-4 py-2 rounded-shefa-nav hover:opacity-95 transition-opacity border border-white/20 shrink-0"
                    >
                      عرض التفاصيل
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Patients Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPatients.map((patient) => (
            <div
              key={patient._id}
              role="button"
              tabIndex={0}
              className="shefa-content-card p-6 cursor-pointer border border-shefa-light-blue/35 hover:border-shefa-primary/25 hover:shadow-xl transition-all"
              onClick={() => setSelectedPatient(patient)}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedPatient(patient)}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-shefa-text">{patient.name}</h3>
                {patient.alerts > 0 && (
                  <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    {patient.alerts} تنبيه
                  </span>
                )}
              </div>

              <div className="space-y-2 mb-4">
                <p className="text-shefa-muted">العمر: {patient.age} سنة</p>
                <p className="text-shefa-muted">الحالة: {patient.condition}</p>
                <p className="text-sm text-shefa-muted/90">
                  آخر تحديث: {new Date(patient.lastUpdate).toLocaleString('ar-EG')}
                </p>
              </div>

              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-shefa-muted">مستوى الخطر:</span>
                <span
                  className={`${getRiskColor(patient.riskScore)} text-white px-3 py-1 rounded-full text-sm font-semibold shadow-sm`}
                >
                  {getRiskText(patient.riskScore)}
                </span>
              </div>

              {patient.healthData && (
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="bg-shefa-light-blue/35 p-3 rounded-[14px] border border-shefa-light-blue/40">
                    <p className="text-shefa-muted text-xs">نبض</p>
                    <p className="font-semibold text-shefa-text">{patient.healthData.heartRate} bpm</p>
                  </div>
                  <div className="bg-shefa-light-blue/35 p-3 rounded-[14px] border border-shefa-light-blue/40">
                    <p className="text-shefa-muted text-xs">أكسجين</p>
                    <p className="font-semibold text-shefa-text">{patient.healthData.bloodOxygen}%</p>
                  </div>
                  <div className="bg-shefa-light-blue/35 p-3 rounded-[14px] border border-shefa-light-blue/40">
                    <p className="text-shefa-muted text-xs">خطوات</p>
                    <p className="font-semibold text-shefa-text">{patient.healthData.steps?.toLocaleString()}</p>
                  </div>
                  <div className="bg-shefa-light-blue/35 p-3 rounded-[14px] border border-shefa-light-blue/40">
                    <p className="text-shefa-muted text-xs">نوم</p>
                    <p className="font-semibold text-shefa-text">{patient.healthData.sleepHours} س</p>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedPatient(patient)
                }}
                className="w-full mt-4 bg-shefa-primary text-white py-3 rounded-shefa-nav hover:opacity-95 transition-opacity border border-white/20 shadow-sm"
              >
                عرض التفاصيل الكاملة
              </button>
            </div>
          ))}
        </div>

        {/* Patient Details Modal */}
        {selectedPatient && (
          <div className="fixed inset-0 bg-shefa-teal-deep/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="shefa-content-card max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8 border border-white/50 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-shefa-text">تفاصيل المريض: {selectedPatient.name}</h2>
                <button
                  type="button"
                  onClick={() => setSelectedPatient(null)}
                  className="text-shefa-muted hover:text-shefa-text text-2xl w-10 h-10 rounded-full hover:bg-shefa-light-blue/40 transition-colors"
                  aria-label="إغلاق"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 rounded-[20px] bg-shefa-light-blue/25 border border-shefa-light-blue/40">
                  <h3 className="font-semibold text-shefa-primary mb-2">المعلومات الشخصية</h3>
                  <p className="text-shefa-muted">العمر: {selectedPatient.age} سنة</p>
                  <p className="text-shefa-muted">الحالة: {selectedPatient.condition}</p>
                </div>

                {selectedPatient.healthData && (
                  <div className="p-4 rounded-[20px] bg-shefa-light-blue/25 border border-shefa-light-blue/40">
                    <h3 className="font-semibold text-shefa-primary mb-2">البيانات الصحية الحالية</h3>
                    <div className="space-y-2 text-shefa-muted text-sm">
                      <p>معدل ضربات القلب: {selectedPatient.healthData.heartRate} bpm</p>
                      <p>الأكسجين: {selectedPatient.healthData.bloodOxygen}%</p>
                      <p>الخطوات: {selectedPatient.healthData.steps?.toLocaleString()}</p>
                      <p>ساعات النوم: {selectedPatient.healthData.sleepHours} ساعة</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => navigate(`/health-analytics?patient=${selectedPatient._id}`)}
                  className="bg-shefa-primary text-white px-6 py-3 rounded-shefa-nav hover:opacity-95 transition-opacity border border-white/20 shadow-md"
                >
                  عرض التحليلات التفصيلية
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPatient(null)}
                  className="bg-shefa-light-blue text-shefa-text px-6 py-3 rounded-shefa-nav hover:bg-shefa-sky transition-colors border border-shefa-light-blue"
                >
                  إغلاق
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DoctorDashboard
