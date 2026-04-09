import React from 'react';
import { useNavigate } from 'react-router-dom';
import { specialityData } from '../assets/assets';
import { getSpecialityName } from '../utils/helpers';

const SpecialityMenu = ({ variant = 'light' }) => {
  const navigate = useNavigate();
  const isDark = variant === 'dark';

  return (
    <div
      id="speciality"
      className={`relative my-14 scroll-mt-24 md:my-20 md:mx-6 lg:mx-10 ${
        isDark ? 'text-white' : 'text-shefa-text'
      }`}
    >
      {isDark && (
        <>
          <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[min(100%,480px)] -translate-x-1/2 rounded-full bg-shefa-sky/20 blur-[100px]" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-white/10 blur-[90px]" />
        </>
      )}

      <div
        className={`relative overflow-hidden rounded-[36px] border px-4 py-10 sm:px-6 md:rounded-[44px] md:px-10 md:py-14 ${
          isDark
            ? 'border-white/20 bg-gradient-to-b from-white/[0.1] via-white/[0.04] to-transparent shadow-[0_24px_80px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl'
            : 'border-shefa-light-blue/50 bg-white/80 shadow-shefa-glass'
        }`}
      >
        <div
          className={`pointer-events-none absolute inset-0 opacity-40 ${
            isDark ? 'bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(211,231,238,0.15),transparent_60%)]' : ''
          }`}
          aria-hidden
        />

        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold md:text-sm ${
              isDark
                ? 'border-white/25 bg-white/10 text-shefa-sky'
                : 'border-shefa-primary/20 bg-shefa-light-blue/50 text-shefa-primary'
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${isDark ? 'bg-shefa-sky shadow-[0_0_8px_rgba(211,231,238,0.8)]' : 'bg-shefa-primary'}`} />
            تخصصات طبية
          </div>
          <h2
            className={`text-3xl font-black md:text-4xl lg:text-5xl ${
              isDark
                ? 'text-white drop-shadow-md'
                : 'bg-clip-text text-transparent bg-gradient-to-r from-shefa-teal-dark to-shefa-primary'
            }`}
          >
            خدماتنا الطبية
          </h2>
          <p
            className={`max-w-xl text-base leading-relaxed md:text-lg ${
              isDark ? 'text-white/82' : 'text-shefa-muted'
            }`}
          >
            تصفّح التخصصات واختر ما يناسبك — كل بطاقة تفتح قائمة الأطباء في هذا الفرع مباشرة.
          </p>
          <div
            className={`mt-2 h-1 w-16 rounded-full ${isDark ? 'bg-gradient-to-r from-transparent via-shefa-sky to-transparent' : 'bg-shefa-primary/30'}`}
            aria-hidden
          />
        </div>

        <div className="relative z-10 mx-auto mt-10 grid w-full max-w-6xl [grid-template-columns:repeat(auto-fill,_minmax(200px,1fr))] gap-5 md:mt-12 md:gap-7 md:[grid-template-columns:repeat(auto-fill,_minmax(220px,1fr))]">
          {specialityData.map((item, index) => (
            <div
              key={index}
              role="button"
              tabIndex={0}
              onClick={() => navigate(`/doctors/${item.speciality}`)}
              onKeyDown={(e) => e.key === 'Enter' && navigate(`/doctors/${item.speciality}`)}
              className={`group relative cursor-pointer overflow-hidden rounded-[26px] border transition-all duration-500 ease-out ${
                isDark
                  ? 'border-white/20 bg-white/[0.06] shadow-[0_12px_40px_rgba(0,0,0,0.18)] ring-1 ring-white/5 hover:-translate-y-1 hover:border-shefa-sky/50 hover:bg-white/[0.1] hover:shadow-[0_24px_56px_rgba(0,0,0,0.28),0_0_0_1px_rgba(211,231,238,0.15)]'
                  : 'border-shefa-light-blue/45 bg-white/90 shadow-shefa-glass hover:border-shefa-primary/35 hover:shadow-xl'
              }`}
            >
              {isDark && (
                <div className="pointer-events-none absolute inset-0 z-[1] rounded-[26px] opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[linear-gradient(180deg,transparent_40%,rgba(211,231,238,0.08)_100%)]" />
              )}
              <div className="relative overflow-hidden">
                <img
                  className={`h-48 w-full object-cover transition-transform duration-700 ease-out md:h-56 ${
                    isDark ? 'group-hover:scale-[1.07]' : 'group-hover:scale-105'
                  }`}
                  src={item.image}
                  alt={getSpecialityName(item.speciality)}
                />
                <div
                  className={`absolute inset-0 ${
                    isDark
                      ? 'bg-gradient-to-t from-shefa-teal-deep/95 via-shefa-primary/30 to-transparent'
                      : 'bg-gradient-to-t from-shefa-teal-deep/50 to-transparent'
                  }`}
                />
                {isDark && (
                  <span className="absolute end-3 top-3 z-[2] rounded-full border border-white/25 bg-black/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white/90 backdrop-blur-sm">
                    تخصص
                  </span>
                )}
              </div>
              <div
                className={`relative z-[2] border-t px-4 py-4 text-center md:px-5 md:py-5 ${
                  isDark
                    ? 'border-white/10 bg-black/30 backdrop-blur-md'
                    : 'border-white/50 bg-white/70'
                }`}
              >
                <p
                  className={`text-base font-bold md:text-lg ${
                    isDark
                      ? 'text-shefa-sky transition-colors group-hover:text-white'
                      : 'text-shefa-primary group-hover:text-shefa-teal-deep'
                  }`}
                >
                  {getSpecialityName(item.speciality)}
                </p>
                <span
                  className={`mx-auto mt-2 block h-0.5 w-0 rounded-full transition-all duration-300 group-hover:w-4/5 ${
                    isDark ? 'bg-shefa-sky shadow-[0_0_10px_rgba(211,231,238,0.4)]' : 'bg-shefa-primary'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-10 mt-10 flex justify-center md:mt-12">
          <button
            type="button"
            onClick={() => navigate('/doctors')}
            className={`group relative overflow-hidden rounded-shefa-nav px-11 py-4 font-bold transition-all duration-300 ${
              isDark
                ? 'text-shefa-teal-deep shadow-[0_12px_40px_rgba(0,0,0,0.35),0_0_0_1px_rgba(255,255,255,0.35)] hover:shadow-[0_16px_48px_rgba(0,0,0,0.4)] hover:scale-[1.03] active:scale-[0.99]'
                : 'bg-shefa-primary text-white border border-white/25 shadow-xl hover:opacity-95 hover:scale-[1.02]'
            }`}
          >
            {isDark ? (
              <>
                <span
                  className="absolute inset-0 bg-gradient-to-r from-white via-shefa-sky to-white bg-[length:200%_100%] motion-safe:animate-shefa-shimmer"
                  aria-hidden
                />
                <span
                  className="absolute inset-[2px] rounded-[calc(2.5rem-2px)] bg-gradient-to-br from-white to-shefa-sky/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]"
                  aria-hidden
                />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  عرض كل التخصصات
                  <svg
                    className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1 rtl:rotate-180"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    aria-hidden
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </span>
              </>
            ) : (
              <span className="relative z-10 flex items-center justify-center gap-2">
                عرض كل التخصصات
                <svg
                  className="h-5 w-5 transition-transform group-hover:-translate-x-1 rtl:rotate-180"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SpecialityMenu;
