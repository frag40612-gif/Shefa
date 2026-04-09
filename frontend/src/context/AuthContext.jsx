import React, { createContext, useState, useContext, useEffect } from 'react'
import { apiService } from '../utils/api'

// حالة المستخدم والتوكن (يُحفظ في localStorage للطلبات التالية)
const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')
    if (storedToken && storedUser) {
      setToken(storedToken)
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)

    // التحقق من وجود توكن في URL parameters (للـ Google OAuth callback)
    const urlParams = new URLSearchParams(window.location.search)
    const tokenFromUrl = urlParams.get('token') || urlParams.get('access_token')
    const refreshTokenFromUrl = urlParams.get('refresh_token')
    const userFromUrl = urlParams.get('user')

    if (tokenFromUrl) {
      // حفظ التوكن من URL
      localStorage.setItem('token', tokenFromUrl)
      if (refreshTokenFromUrl) {
        localStorage.setItem('refreshToken', refreshTokenFromUrl)
      }
      if (userFromUrl) {
        try {
          const userData = JSON.parse(decodeURIComponent(userFromUrl))
          localStorage.setItem('user', JSON.stringify(userData))
          setUser(userData)
        } catch (e) {
          console.error('Error parsing user data from URL:', e)
        }
      }
      setToken(tokenFromUrl)
      
      // تنظيف URL من الـ parameters
      window.history.replaceState({}, document.title, window.location.pathname)
      
      // إعادة توجيه المستخدم حسب الدور
      const userRole = JSON.parse(localStorage.getItem('user') || '{}')?.role
      if (userRole === 'doctor') {
        window.location.href = '/doctor-dashboard'
      } else if (userRole === 'patient') {
        window.location.href = '/health-dashboard'
      } else {
        window.location.href = '/'
      }
    }
  }, [])

  // اللوجن: الرد المتوقع { data: { token, user } }
const login = async (email, password) => {
  try {
    const response = await apiService.login(email, password);

    if (!response?.data) throw new Error('استجابة غير صحيحة من الخادم');

    // يدعم أشكال رد مختلفة من الباكند
    const data = response.data || {}
    const newToken =
      data.access_token ||
      data.token ||
      data.accessToken ||
      data.jwt ||
      data.data?.access_token
    const refreshToken = data.refresh_token || data.refreshToken || data.data?.refresh_token

    if (!newToken) throw new Error('لم يتم استلام رمز الدخول من الخادم');

    const userData = data.user || data.data?.user || {};

    // تخزين التوكن و refresh token في localStorage
    localStorage.setItem('token', newToken);
    localStorage.setItem('refreshToken', refreshToken || '');
    localStorage.setItem('user', JSON.stringify(userData));

    // تحديث الـ context
    setToken(newToken);
    setUser(userData);

    return { success: true };
  } catch (error) {
    const message = error.response?.data?.message || error.message || 'حدث خطأ أثناء تسجيل الدخول. يرجى التحقق من بياناتك والمحاولة مرة أخرى.';
    return { success: false, message };
  }
};

  // تسجيل الدخول باستخدام جوجل
  const loginWithGoogle = () => {
    apiService.loginWithGoogle();
  };

  // تسجيل الاشتراك باستخدام جوجل
  const signupWithGoogle = () => {
    apiService.signupWithGoogle();
  };
  const mapRoleForApi = (role) => {
    if (role === 'doctor') return 'Doctor'
    if (role === 'patient') return 'Patient'
    if (role === 'companion') return 'Companion'
    return role
  }

  const splitName = (fullName = '') => {
    const normalized = String(fullName).trim().replace(/\s+/g, ' ')
    if (!normalized) return { fName: '', lName: '' }
    const parts = normalized.split(' ')
    const fName = parts.shift() || ''
    const lName = parts.join(' ') || fName
    return { fName, lName }
  }

  // التسجيل: يستخدم /user/signUp حسب Postman collection
  const signup = async (userData, role) => {
    try {
      const { fName, lName } = splitName(userData.fullName || '')
      const payload = {
        fName,
        lName,
        email: userData.email,
        password: userData.password,
        cPassword: userData.password,
        address: userData.address || userData.location || '',
        phone: userData.phone,
        gender: userData.gender,
        role: mapRoleForApi(role),
        specialization: userData.specialization,
        price: userData.price,
        age: userData.age,
        bloodType: userData.bloodType,
        disease: userData.disease,
        medications: userData.medications,
        doctorId: userData.doctorId,
        companionId: userData.companionId,
      }

      const response = await apiService.signup(payload)
      const { token: newToken, user: newUser } = response.data
      localStorage.setItem('token', newToken)
      localStorage.setItem('user', JSON.stringify(newUser))
      setToken(newToken)
      setUser(newUser)
      return { success: true }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'حدث خطأ أثناء التسجيل'
      }
    }
  }

  const confirmEmail = async (data) => {
    try {
      const response = await apiService.confirmEmail(data);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'حدث خطأ أثناء تأكيد البريد الإلكتروني'
      };
    }
  };

  const updatePassword = async (data) => {
    try {
      const response = await apiService.updatePassword(data);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'حدث خطأ أثناء تحديث كلمة المرور'
      };
    }
  };

  const logout = async () => {
    try {
      await apiService.logout();
      await apiService.revokeToken();
    } catch (error) {
      console.error('Logout API call failed:', error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');
      setToken(null);
      setUser(null);
    }
  };

  const updateUser = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const value = {
    user,
    token,
    loading,
    login,
    loginWithGoogle,
    signupWithGoogle,
    signup,
    confirmEmail,
    updatePassword,
    logout,
    updateUser,
    isAuthenticated: !!token
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

