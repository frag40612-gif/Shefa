import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiService } from '../utils/api';
import { toast } from 'react-toastify';

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // Step 1: Email, Step 2: Code + New Password
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Step 1: Send code to email
  const handleSendCode = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email.trim()) {
      setError('بريد الإلكتروني مطلوب');
      return;
    }

    setLoading(true);
    try {
      const response = await apiService.forgotPassword(email);
      if (response.data) {
        toast.success('تم إرسال رمز التحقق إلى بريدك الإلكتروني');
        setStep(2);
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'حدث خطأ أثناء إرسال الرمز';
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify code and reset password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');

    if (!code.trim()) {
      setError('رمز التحقق مطلوب');
      return;
    }

    if (!newPassword.trim()) {
      setError('كلمة المرور الجديدة مطلوبة');
      return;
    }

    if (newPassword.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('كلمات المرور غير متطابقة');
      return;
    }

    setLoading(true);
    try {
      const response = await apiService.resetPassword(email, code, newPassword);
      if (response.data) {
        toast.success('تم تغيير كلمة المرور بنجاح!');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'حدث خطأ أثناء تغيير كلمة المرور';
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
          <h2 className="text-2xl font-bold text-shefa-text mb-2">استعادة كلمة المرور</h2>
          <p className="text-sm text-shefa-muted mb-6">
            {step === 1 
              ? 'أدخل بريدك الإلكتروني لاستقبال رمز التحقق' 
              : 'أدخل الرمز الذي تلقيته وكلمة المرور الجديدة'}
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-[18px] mb-4 w-full">
              {error}
            </div>
          )}

          {/* Step 1: Email Input */}
          {step === 1 && (
            <form className="space-y-5 w-full" onSubmit={handleSendCode}>
              <div className="relative">
                <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-shefa-muted">📧</span>
                <input
                  type="email"
                  placeholder="أدخل بريدك الإلكتروني"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                  disabled={loading}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-shefa-primary text-white py-3 rounded-shefa-nav font-medium hover:opacity-95 transition-opacity disabled:opacity-50 border border-white/25 shadow-lg"
              >
                {loading ? 'جاري الإرسال...' : 'إرسال رمز التحقق'}
              </button>

              <div className="text-center">
                <p className="text-sm text-shefa-muted">
                  تذكرت كلمة المرور؟{' '}
                  <button
                    type="button"
                    onClick={() => navigate('/login')}
                    className="text-shefa-primary hover:underline font-medium"
                  >
                    عُد للدخول
                  </button>
                </p>
              </div>
            </form>
          )}

          {/* Step 2: Code & New Password Input */}
          {step === 2 && (
            <form className="space-y-5 w-full" onSubmit={handleResetPassword}>
              <div className="relative">
                <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-shefa-muted">🔐</span>
                <input
                  type="text"
                  placeholder="أدخل رمز التحقق"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className={inputClass}
                  disabled={loading}
                  maxLength="6"
                />
              </div>

              <div className="relative">
                <span
                  className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer text-shefa-muted"
                  onClick={() => setShowPassword(!showPassword)}
                  role="button"
                  tabIndex={0}
                >
                  {showPassword ? '🙈' : '👁️'}
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="أدخل كلمة المرور الجديدة"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className={inputClass}
                  disabled={loading}
                />
              </div>

              <div className="relative">
                <span
                  className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer text-shefa-muted"
                  onClick={() => setShowPassword(!showPassword)}
                  role="button"
                  tabIndex={0}
                >
                  {showPassword ? '🙈' : '👁️'}
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="تأكيد كلمة المرور الجديدة"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={inputClass}
                  disabled={loading}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-shefa-primary text-white py-3 rounded-shefa-nav font-medium hover:opacity-95 transition-opacity disabled:opacity-50 border border-white/25 shadow-lg"
              >
                {loading ? 'جاري تغيير كلمة المرور...' : 'تغيير كلمة المرور'}
              </button>

              <div className="text-center">
                <p className="text-sm text-shefa-muted">
                  <button
                    type="button"
                    onClick={() => {
                      setStep(1);
                      setCode('');
                      setNewPassword('');
                      setConfirmPassword('');
                      setError('');
                    }}
                    className="text-shefa-primary hover:underline font-medium"
                  >
                    عُد للخطوة السابقة
                  </button>
                </p>
              </div>
            </form>
          )}
        </div>

        <div className="hidden md:flex md:w-1/2 items-center justify-center p-8 bg-shefa-light-blue/30 border-r border-white/30">
          <img
            src="https://i.postimg.cc/xdVmPjF9/signup.png"
            alt="استعادة كلمة المرور"
            className="w-full h-auto max-w-md rounded-shefa-xl"
          />
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
