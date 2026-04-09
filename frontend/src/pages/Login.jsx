import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login(email, password);

      if (result.success) {
        const message = result.message || 'تم تسجيل الدخول بنجاح!';
        toast.success(message);

        setTimeout(() => {
          const userRole = JSON.parse(localStorage.getItem('user') || '{}')?.role;
          if (userRole === 'doctor') {
            navigate('/doctor-dashboard');
          } else if (userRole === 'patient') {
            navigate('/health-dashboard');
          } else {
            navigate('/');
          }
        }, 1000);
      } else {
        const errorMsg = result.message || 'حدث خطأ أثناء تسجيل الدخول';
        setError(errorMsg);
        toast.error(errorMsg);
      }
    } catch (err) {
      console.error('Login error:', err);
      const errorMsg = err.message || 'حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.';
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full pl-10 pr-4 py-3 rounded-[22px] border border-white/35 bg-white/80 text-shefa-text placeholder:text-shefa-muted/80 focus:outline-none focus:border-shefa-primary focus:ring-2 focus:ring-shefa-primary/20';

  return (
    <div
      className="min-h-screen bg-shefa-login flex flex-col items-center justify-center px-4 py-12"
      style={{ direction: 'rtl' }}
    >
      <div className="w-full max-w-5xl shefa-glass-light rounded-shefa-nav shadow-2xl border border-white/40 overflow-hidden flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 flex flex-col justify-center px-6 md:px-10 py-10 md:py-12">
          <h2 className="text-2xl font-bold text-shefa-text mb-2">مرحباً بعودتك، الرجاء تسجيل الدخول</h2>
          <p className="text-sm text-shefa-muted mb-6">سجل الدخول باستخدام البيانات التي أدخلتها أثناء التسجيل</p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-[18px] mb-4 w-full">
              {error}
            </div>
          )}

          <form className="space-y-5 w-full" onSubmit={handleLogin}>
            <div className="relative">
              <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-shefa-muted">📧</span>
              <input
                type="text"
                placeholder="ادخل البريد الإلكتروني أو رقم الهاتف"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="relative">
              <span
                className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer text-shefa-muted"
                onClick={() => setShowPassword(!showPassword)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setShowPassword(!showPassword)}
              >
                {showPassword ? '🙈' : '👁️'}
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="ادخل كلمة المرور"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="text-right">
              <button
                type="button"
                onClick={() => navigate('/forgot-password')}
                className="text-sm text-shefa-muted hover:underline hover:text-shefa-primary"
              >
                هل نسيت كلمة المرور؟
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-shefa-primary text-white py-3 rounded-shefa-nav font-medium hover:opacity-95 transition-opacity border border-white/25 shadow-lg disabled:opacity-60"
            >
              {loading ? 'جاري تسجيل الدخول...' : 'سجل الدخول الآن'}
            </button>
          </form>

          <p className="text-center text-sm text-shefa-muted mt-6 w-full">
            ليس لديك حساب؟
            <button
              type="button"
              onClick={() => navigate('/signup/patient')}
              className="font-semibold text-shefa-primary hover:underline mr-1"
            >
              أنشئ حساباً جديداً
            </button>
          </p>
        </div>

        <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-shefa-light-blue/30 border-t md:border-t-0 md:border-r border-white/30">
          <img
            src="https://i.postimg.cc/pdJT09K5/login-icon.png"
            alt="Login Illustration"
            className="w-full h-auto max-w-[420px] rounded-shefa-xl"
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
