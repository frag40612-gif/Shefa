import React from 'react';
import { Link } from 'react-router-dom';
import { assets } from '../assets/assets';

const Header = () => {
  return (
    <header
      className="relative min-h-[min(92vh,900px)] flex flex-col items-center justify-center overflow-hidden rounded-b-[48px] bg-transparent shadow-[0_25px_80px_rgba(0,0,0,0.2)]"
      style={{ direction: 'rtl' }}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_-10%,rgba(62,130,149,0.2),transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-32 -right-40 h-[420px] w-[420px] rounded-full bg-shefa-sky/22 blur-[100px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-32 h-[380px] w-[380px] rounded-full bg-shefa-navy/35 blur-[90px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.05]"
        aria-hidden
      />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-5 md:px-8 py-16 md:py-20 text-center">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/25 text-white/90 text-sm font-semibold mb-8 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          منصة رعاية صحية رقمية — شفاء
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.15] mb-6 drop-shadow-md">
          صحتك في يدك
          <br />
          <span className="bg-gradient-to-l from-shefa-sky via-white to-shefa-sky bg-clip-text text-transparent">
            بتجربة تليق بك
          </span>
        </h1>

        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed mb-10 font-medium">
          احجز مع أطباء موثوقين، تابع مؤشراتك الصحية، وتواصل مع الدعم في أي وقت — بنفس روح تسجيل الدخول:
          بساطة، أمان، وهوية تركواز واضحة.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <a
            href="#speciality"
            className="group inline-flex items-center justify-center gap-2 min-w-[200px] px-10 py-4 rounded-shefa-nav bg-white text-shefa-teal-deep font-bold text-lg shadow-xl hover:bg-shefa-sky hover:scale-[1.02] transition-all border border-white/50"
          >
            احجز الآن
            <img
              className="w-4 h-4 transition-transform group-hover:-translate-x-0.5 rtl:rotate-180"
              src={assets.arrow_icon}
              alt=""
            />
          </a>
          <Link
            to="/doctors"
            className="inline-flex items-center justify-center min-w-[200px] px-10 py-4 rounded-shefa-nav font-bold text-lg text-white border-2 border-white/40 hover:bg-white/10 hover:border-white/60 transition-all backdrop-blur-sm"
          >
            تصفح الأطباء
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {[
            { n: '100+', t: 'طبيب معتمد' },
            { n: '24/7', t: 'دعم ومتابعة' },
            { n: 'آمن', t: 'خصوصية البيانات' },
          ].map((item) => (
            <div
              key={item.t}
              className="rounded-[22px] bg-white/[0.08] border border-white/15 backdrop-blur-md px-5 py-4 text-center"
            >
              <p className="text-2xl md:text-3xl font-black text-shefa-sky">{item.n}</p>
              <p className="text-sm text-white/75 font-medium mt-1">{item.t}</p>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
