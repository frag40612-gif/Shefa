import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useAppointments } from '../hooks/useAppointments'
import { getSpecialityName, getAppointmentStatusColor, getAppointmentStatusText } from '../utils/helpers'

const MyAppointments = () => {
  const navigate = useNavigate()
  const { isAuthenticated, user } = useAuth()
  const { appointments, loading, cancelAppointment } = useAppointments()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }

    if (user?.role === 'doctor') {
      navigate('/doctor-dashboard')
      return
    }
  }, [isAuthenticated, navigate, user])

  if (loading) {
    return (
      <div
        className="min-h-screen bg-shefa-appointments flex flex-col items-center justify-center gap-4"
        style={{ direction: 'rtl' }}
      >
        <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin" />
        <p className="text-white/70">جاري التحميل...</p>
      </div>
    )
  }

  return (
    <div
      className="min-h-screen bg-shefa-appointments py-10 px-4"
      style={{ direction: 'rtl' }}
    >
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-2 drop-shadow-sm">مواعيدي</h1>
        <p className="text-on-dark-secondary text-sm mb-8">إدارة مواعيدك الطبية</p>

        {appointments.length === 0 ? (
          <div className="shefa-glass rounded-shefa-2xl shadow-2xl p-12 text-center border border-white/25">
            <p className="text-xl text-white mb-4">لا توجد مواعيد محجوزة</p>
            <button
              type="button"
              onClick={() => navigate('/doctors')}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-shefa-nav text-white font-bold text-lg bg-white/15 border border-white/30 hover:bg-white/25 transition-all shadow-lg"
            >
              احجز موعد الآن
              <span aria-hidden>←</span>
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {appointments.map((appointment) => (
              <div
                key={appointment._id}
                className="shefa-glass-light rounded-[30px] shadow-xl p-6 flex flex-col md:flex-row items-center gap-6 border border-white/35"
              >
                <img
                  src={appointment.doctor?.image || 'https://i.postimg.cc/MTzRJqFH/logoo.png'}
                  alt={appointment.doctor?.name}
                  className="w-24 h-24 rounded-full object-cover ring-2 ring-white/50 shadow-md"
                />
                <div className="flex-1 text-center md:text-right">
                  <h3 className="text-xl font-bold text-shefa-text mb-2">
                    {appointment.doctor?.name || 'طبيب'}
                  </h3>
                  <p className="text-shefa-primary font-medium mb-2">
                    {getSpecialityName(appointment.doctor?.speciality)}
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm text-shefa-muted justify-center md:justify-start">
                    <span>📅 {appointment.date}</span>
                    <span>🕐 {appointment.time}</span>
                    {appointment.reason && <span>📝 {appointment.reason}</span>}
                  </div>
                  <span
                    className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-medium ${getAppointmentStatusColor(
                      appointment.status
                    )}`}
                  >
                    {getAppointmentStatusText(appointment.status)}
                  </span>
                </div>
                {appointment.status !== 'cancelled' && (
                  <button
                    type="button"
                    onClick={() => cancelAppointment(appointment._id)}
                    className="bg-red-500 text-white px-6 py-2 rounded-[18px] hover:bg-red-600 transition-colors shrink-0"
                  >
                    إلغاء الموعد
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MyAppointments
