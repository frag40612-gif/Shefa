import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const PatientSignUp = () => {
  const navigate = useNavigate();
  const { signup, signupWithGoogle } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('');
  const [age, setAge] = useState('');
  const [disease, setDisease] = useState('');
  const [medications, setMedications] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [companionId, setCompanionId] = useState('');
  const [bloodType, setBloodType] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('كلمة المرور وتأكيد كلمة المرور غير متطابقين');
      return;
    }

    setLoading(true);
    const userData = {
      fullName,
      email,
      password,
      phone,
      gender,
      age,
      disease,
      medications,
      doctorId: doctorId || undefined,
      companionId: companionId || undefined,
      bloodType,
      role: 'patient'
    };

    const result = await signup(userData, 'patient');
    setLoading(false);

    if (result.success) {
      toast.success('تم التسجيل بنجاح!');
      navigate('/');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen bg-shefa-login flex flex-col items-center justify-center px-4 py-12" style={{ direction: 'rtl' }}>
      <div className="w-full max-w-5xl shefa-glass-light rounded-shefa-nav shadow-2xl border border-white/40 overflow-hidden flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 flex flex-col items-start px-4 md:px-8 py-8 max-h-[88vh] overflow-y-auto">
          <h2 className="text-2xl font-bold text-shefa-text mb-2 text-left">تسجيل مريض جديد</h2>
          <p className="text-sm text-shefa-muted mb-6 text-left">املأ البيانات لإنشاء حساب جديد</p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-[18px] mb-4 w-full">
              {error}
            </div>
          )}

          <form className="space-y-5 w-full" onSubmit={handleSignUp}>
            <input
              type="text"
              placeholder="الاسم بالكامل"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3E8295]"
              required
            />
            <input
              type="email"
              placeholder="البريد الإلكتروني"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3E8295]"
              required
            />
            {/* كلمة المرور */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="كلمة المرور"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3E8295]"
                required
              />
              <span
                className="absolute inset-y-0 left-0 flex items-center pl-3 cursor-pointer text-gray-400"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '🙈' : '👁️'}
              </span>
            </div>

            {/* تأكيد كلمة المرور */}
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="تأكيد كلمة المرور"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3E8295]"
                required
              />
              <span
                className="absolute inset-y-0 left-0 flex items-center pl-3 cursor-pointer text-gray-400"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? '🙈' : '👁️'}
              </span>
            </div>

            <input
              type="tel"
              placeholder="رقم الهاتف"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3E8295]"
              required
            />

            {/* النوع */}
            <div>
              <label className="block mb-2 font-medium">النوع</label>
              <div className="flex gap-4">
                <div
                  onClick={() => setGender('male')}
                  className={`cursor-pointer flex-1 text-center py-3 rounded-lg border 
                    ${gender === 'male' ? 'bg-[#3E8295] text-white border-[#3E8295]' : 'bg-white text-gray-700 border-gray-300'} 
                    transition-all duration-200`}
                >
                  ذكر
                </div>
                <div
                  onClick={() => setGender('female')}
                  className={`cursor-pointer flex-1 text-center py-3 rounded-lg border 
                    ${gender === 'female' ? 'bg-[#3E8295] text-white border-[#3E8295]' : 'bg-white text-gray-700 border-gray-300'} 
                    transition-all duration-200`}
                >
                  أنثى
                </div>
              </div>
            </div>

            <input
              type="number"
              placeholder="العمر"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3E8295]"
              required
            />
            <input
              type="text"
              placeholder="المرض"
              value={disease}
              onChange={(e) => setDisease(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3E8295]"
              required
            />
            <input
              type="text"
              placeholder="الأدوية الحالية"
              value={medications}
              onChange={(e) => setMedications(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3E8295]"
            />
            <input
              type="text"
              placeholder="الرقم التعريفي للطبيب المعالج"
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3E8295]"
            />
            <input
              type="text"
              placeholder="الرقم التعريفي للمرافق"
              value={companionId}
              onChange={(e) => setCompanionId(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3E8295]"
            />

            {/* فصيلة الدم */}
            <select
              value={bloodType}
              onChange={(e) => setBloodType(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3E8295]"
              required
            >
              <option value="">اختر فصيلة الدم</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
            </select>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-shefa-primary text-white py-3 rounded-shefa-nav font-medium hover:opacity-95 transition-opacity border border-white/25 shadow-lg"
            >
              {loading ? 'جاري التسجيل...' : 'سجل الآن'}
            </button>
          </form>

          <div className="flex items-center my-6 w-full">
            <div className="flex-1 border-t border-gray-300"></div>
            <span className="px-3 text-gray-500 text-sm">أو</span>
            <div className="flex-1 border-t border-gray-300"></div>
          </div>

          <button
            onClick={signupWithGoogle}
            className="w-full flex items-center justify-center bg-white border border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          >
            <img 
              src="https://developers.google.com/identity/images/g-logo.png" 
              alt="Google" 
              className="w-5 h-5 mr-3"
            />
            تسجيل الاشتراك باستخدام جوجل
          </button>
        </div>

        <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-shefa-light-blue/30 border-t md:border-t-0 md:border-r border-white/30">
          <img
            src="https://i.postimg.cc/Gh4sP8C1/signup-icon.png"
            alt="Signup Illustration"
            className="w-full h-auto max-w-[420px] rounded-shefa-xl"
          />
        </div>

      </div>
    </div>
  );
};

export default PatientSignUp;
