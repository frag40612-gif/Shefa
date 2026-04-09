import React from 'react'
import { doctors } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const TopDoctors = ({ variant = 'light' }) => {
  const navigate = useNavigate()
  const isDark = variant === 'dark'

  return (
    <div
      className={`flex flex-col items-center gap-5 my-12 md:my-20 md:mx-10 ${
        isDark ? 'text-white' : 'text-shefa-text'
      }`}
    >
      <span
        className={`px-4 py-2 rounded-full text-sm font-bold border ${
          isDark
            ? 'bg-white/10 text-shefa-sky border-white/25'
            : 'bg-shefa-light-blue/80 text-shefa-primary border-white/50'
        }`}
      >
        موثوقون ومعتمدون
      </span>
      <h2
        className={`text-3xl md:text-4xl font-bold text-center ${
          isDark ? 'text-white drop-shadow-md' : 'bg-gradient-to-r from-shefa-teal-dark to-shefa-primary bg-clip-text text-transparent'
        }`}
      >
        أفضل الأطباء للحجز
      </h2>
      <p className={`sm:w-1/2 text-center leading-relaxed ${isDark ? 'text-white/70' : 'text-shefa-muted'}`}>
        تصفح قائمة أطبائنا الموثوقين وحدد موعدك بسهولة وسرعة.
      </p>

      <div className="w-full grid [grid-template-columns:repeat(auto-fill,_minmax(200px,1fr))] gap-5 pt-6 px-3 sm:px-0">
        {doctors.slice(0, 10).map((item, index) => (
          <div
            key={index}
            role="button"
            tabIndex={0}
            onClick={() => navigate(`/appointment/${item._id}`)}
            onKeyDown={(e) => e.key === 'Enter' && navigate(`/appointment/${item._id}`)}
            className={`rounded-[26px] overflow-hidden cursor-pointer border backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
              isDark
                ? 'border-white/20 bg-white/[0.1] hover:border-shefa-sky/40 hover:bg-white/[0.14]'
                : 'border-shefa-light-blue/50 bg-white/80 hover:border-shefa-primary/35 shadow-shefa-glass'
            }`}
          >
            <div className={`relative h-48 overflow-hidden ${isDark ? 'bg-shefa-teal-deep/50' : 'bg-shefa-light-blue/30'}`}>
              <img className="w-full h-full object-cover" src={item.image} alt={item.name} />
            </div>
            <div className={`p-4 ${isDark ? 'bg-black/25 border-t border-white/10' : 'bg-white/50'}`}>
              <div className="flex items-center gap-2 text-sm justify-center text-emerald-400 mb-1">
                <span className="w-2 h-2 bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
                <span className="font-medium">متاح</span>
              </div>
              <p className={`text-lg font-semibold text-center ${isDark ? 'text-white' : 'text-shefa-text'}`}>
                {item.name}
              </p>
              <p className={`text-sm text-center font-medium mt-0.5 ${isDark ? 'text-shefa-sky' : 'text-shefa-primary'}`}>
                {item.speciality === 'General Surgery'
                  ? 'الجراحة العامة'
                  : item.speciality === 'Chest Diseases'
                    ? 'الأمراض الصدرية'
                    : item.speciality === 'Kidney Diseases'
                      ? 'أمراض الكلى'
                      : item.speciality === 'Blood Diseases'
                        ? 'أمراض الدم'
                        : item.speciality}
              </p>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => navigate('/doctors')}
        className="mt-4 px-8 py-3 bg-white text-shefa-teal-deep rounded-shefa-nav font-bold border border-white/40 shadow-lg hover:bg-shefa-sky transition-all"
      >
        المزيد من الأطباء
      </button>
    </div>
  )
}

export default TopDoctors
