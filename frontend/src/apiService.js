import axios from 'axios'
import { toast } from 'react-toastify'
import { API_ENDPOINTS, REPLIT_API_ORIGIN } from './constants'

/**
 * baseURL:
 * - Dev: VITE_API_URL=/api (with Vite proxy) لتفادي CORS
 * - Prod: VITE_API_URL=<backend-origin>
 */
const baseURL = import.meta.env.VITE_API_URL || REPLIT_API_ORIGIN || ''

const API = axios.create({
  baseURL,
  withCredentials: true,
})

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

API.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLoginPage = window.location.pathname === '/login'
    const status = error.response?.status

    try {
      const cfg = error.config || {}
      console.error('API request failed', {
        method: (cfg.method || '').toUpperCase(),
        url: cfg.url || cfg.baseURL || '',
        status,
        respData: error.response?.data,
      })
    } catch {
      // no-op
    }

    if (status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      if (!isLoginPage) {
        window.location.href = '/login'
        toast.error('انتهت صلاحية الجلسة، يرجى تسجيل الدخول مرة أخرى')
      }
    } else if (status === 403 && !isLoginPage) {
      toast.error('ليس لديك صلاحية للوصول إلى هذا المورد')
    } else if (status === 404 && !isLoginPage) {
      toast.error('المورد غير موجود (404) — تحقق من مسار الـ API')
    } else if (status >= 500 && !isLoginPage) {
      toast.error('حدث خطأ في الخادم، يرجى المحاولة لاحقاً')
    } else if (status >= 400 && status < 500 && !isLoginPage) {
      toast.error(error.response?.data?.message || 'حدث خطأ غير متوقع')
    } else if (error.request && !isLoginPage) {
      toast.error('خطأ في الاتصال بالخادم، يرجى التحقق من اتصالك بالإنترنت')
    }

    return Promise.reject(error)
  }
)

export const apiService = {
  // ---- User/Auth ----
  signup: (data) => API.post(API_ENDPOINTS.signUp, data),
  resendOtp: (email) => API.post(API_ENDPOINTS.resendOtp, { email }),
  confirmEmail: (data) => API.patch(API_ENDPOINTS.confirmEmail, data),
  /**
   * ربط تسجيل الدخول من الصفر (مطابق Postman):
   * POST /user/login
   * body: { email, password }
   */
  login: (email, password) =>
    API.post(API_ENDPOINTS.LOGIN || API_ENDPOINTS.login, {
      email: String(email || '').trim(),
      password,
    }),
  revokeToken: () => API.patch(API_ENDPOINTS.revokeToken),
  forgotPassword: (email) => API.post(API_ENDPOINTS.forgetPassword, { email }),
  resetPassword: (data) => API.patch(API_ENDPOINTS.resetPassword, data),
  updatePassword: (data) => API.patch(API_ENDPOINTS.updatePassword, data),
  logout: (flag = 'current') => API.post(API_ENDPOINTS.logOut, { flag }),

  // ---- Profile ----
  getUserProfile: () => API.get(API_ENDPOINTS.USER_PROFILE),
  getUserProfileById: (id) => API.get(API_ENDPOINTS.USER_PROFILE_BY_ID(id)),
  updateUserProfile: (data) => API.patch(API_ENDPOINTS.UPDATE_PROFILE, data),
  updateUserProfileById: (id, data) => API.patch(API_ENDPOINTS.UPDATE_PROFILE_BY_ID(id), data),

  // ---- Doctor / Availability ----
  createAvailableTime: (data) => API.post(API_ENDPOINTS.DOCTOR_CREATE_AVAILABLE_TIME, data),
  getAvailableTime: (date) => API.get(API_ENDPOINTS.DOCTOR_AVAILABLE_TIME, { params: { date } }),
  getAvailableTimeByDoctorId: (doctorId, date) =>
    API.get(API_ENDPOINTS.DOCTOR_AVAILABLE_TIME_BY_ID(doctorId), { params: { date } }),

  // ---- Appointment ----
  createAppointment: (data) => API.post(API_ENDPOINTS.APPOINTMENT_CREATE, data),
  cancelAppointment: (appointmentId) => API.patch(API_ENDPOINTS.APPOINTMENT_CANCEL(appointmentId)),

  // ---- OAuth ----
  loginWithGoogle: () => (window.location.href = API_ENDPOINTS.LOGIN_WITH_GOOGLE),
  signupWithGoogle: () => (window.location.href = API_ENDPOINTS.SIGNUP_WITH_GOOGLE),

  // ---- Legacy existing calls (kept for app compatibility) ----
  signupDoctor: (data) => API.post(API_ENDPOINTS.SIGNUP_DOCTOR, data),
  signupPatient: (data) => API.post(API_ENDPOINTS.SIGNUP_PATIENT, data),
  signupCompanion: (data) => API.post(API_ENDPOINTS.SIGNUP_COMPANION, data),
  getMyDoctor: () => API.get(API_ENDPOINTS.MY_DOCTOR),
  getAllDoctors: () => API.get(API_ENDPOINTS.DOCTORS_ALL),
  getDoctorById: (id) => API.get(API_ENDPOINTS.DOCTOR_BY_ID(id)),
  getDoctorPatients: () => API.get(API_ENDPOINTS.DOCTOR_PATIENTS),
  getDoctorAlerts: () => API.get(API_ENDPOINTS.DOCTOR_ALERTS),
  getMyAppointments: () => API.get(API_ENDPOINTS.APPOINTMENT_MY),
  deleteAppointmentLegacy: (id) => API.delete(API_ENDPOINTS.APPOINTMENT_DELETE(id)),
  getHealthData: () => API.get(API_ENDPOINTS.HEALTH_DATA),
  syncHealthData: () => API.post(API_ENDPOINTS.HEALTH_SYNC),
  getHealthAnalytics: (range) => API.get(`${API_ENDPOINTS.HEALTH_ANALYTICS}?range=${range}`),
  triggerEmergency: (data) => API.post(API_ENDPOINTS.EMERGENCY_TRIGGER, data),
  notifyDoctor: (data) => API.post(API_ENDPOINTS.EMERGENCY_NOTIFY_DOCTOR, data),
  sendContactMessage: (data) => API.post(API_ENDPOINTS.CONTACT, data),
}

export default API
