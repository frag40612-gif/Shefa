import React, { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div className="min-h-screen text-shefa-text" style={{ direction: 'rtl' }}>
      {/* ——— هيرو سينمائي ——— */}
      <section className="relative shefa-mesh-dark shefa-grid-overlay min-h-[100svh] overflow-hidden text-white">
        <div
          className="pointer-events-none absolute -top-40 -end-32 h-[520px] w-[520px] rounded-full bg-shefa-sky/15 blur-[120px]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-0 -start-40 h-[440px] w-[440px] rounded-full bg-shefa-primary/20 blur-[100px]"
          aria-hidden
        />

        <div className="relative z-10 grid min-h-[100svh] lg:grid-cols-[1fr_1.05fr]">
          <div className="flex flex-col justify-center px-5 py-14 md:px-10 lg:px-14 xl:px-20 order-2 lg:order-1">
            <div className="shefa-glass-panel-dark max-w-xl rounded-shefa-2xl p-8 md:p-10 xl:p-12">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-bold text-shefa-sky backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                من نحن — شفاء
              </div>
              <h1 className="text-4xl font-black leading-[1.12] tracking-tight md:text-5xl xl:text-6xl">
                رعاية صحية
                <span className="mt-1 block bg-gradient-to-l from-shefa-sky via-white to-shefa-sky bg-clip-text text-transparent">
                  بتجربة رقمية تليق بك
                </span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-white/82 md:text-xl">
                نربطك بأطباء موثوقين، ونبسّط الحجز والمتابعة — مع خصوصية وأمان في كل خطوة.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/doctors"
                  className="inline-flex items-center justify-center rounded-shefa-nav bg-white px-8 py-3.5 text-base font-bold text-shefa-teal-deep shadow-xl transition-all hover:scale-[1.02] hover:bg-shefa-sky border border-white/40"
                >
                  احجز موعداً
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-shefa-nav border-2 border-white/45 px-8 py-3.5 text-base font-bold text-white transition-all hover:bg-white/10 backdrop-blur-sm"
                >
                  تواصل معنا
                </Link>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-3 border-t border-white/15 pt-8">
                {[
                  { v: '100+', l: 'طبيب' },
                  { v: '24/7', l: 'دعم' },
                  { v: 'آمن', l: 'خصوصية' },
                ].map((x) => (
                  <div key={x.l} className="text-center">
                    <p className="text-xl font-black text-shefa-sky md:text-2xl">{x.v}</p>
                    <p className="text-xs font-medium text-white/65 md:text-sm">{x.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative order-1 min-h-[42vh] lg:order-2 lg:min-h-[100svh]">
            <div className="absolute inset-0 lg:inset-6 lg:rounded-shefa-2xl overflow-hidden shadow-[0_32px_100px_rgba(0,0,0,0.45)] ring-1 ring-white/20">
              <img
                src={assets.header_img}
                alt="منصة شفاء — رعاية صحية"
                className="h-full w-full object-cover object-center scale-[1.02] lg:scale-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-shefa-teal-deep/80 via-shefa-primary/15 to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-shefa-teal-deep/25 lg:to-shefa-teal-deep/70" />
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#d4e8ee]/90 to-transparent lg:h-32" />
      </section>

      {/* ——— الجزء السفلي: تصميم نظيف وهواء ——— */}
      <section
        className="relative -mt-16 overflow-hidden rounded-t-[48px] bg-gradient-to-b from-[#e8f3f6] via-white to-[#f4fafb] pt-16 pb-16 shadow-[0_-24px_60px_rgba(62,130,149,0.08)] md:rounded-t-[56px] md:pt-20 md:pb-24"
        style={{ direction: 'rtl' }}
      >
        <div
          className="pointer-events-none absolute -top-32 end-0 h-80 w-80 rounded-full bg-shefa-sky/50 blur-[100px]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-0 -start-24 h-72 w-72 rounded-full bg-shefa-primary/8 blur-[90px]"
          aria-hidden
        />

        <div className="relative mx-auto max-w-5xl px-5">
          {/* أرقام — شريط بسيط بدون صناديق مزدحمة */}
          <div className="flex flex-wrap items-center justify-center gap-8 border-b border-shefa-primary/10 pb-12 md:gap-0 md:pb-14">
            {[
              { n: '100+', l: 'طبيب', d: 'شبكة تخصصات' },
              { n: '1000+', l: 'مريض', d: 'يثقون بنا' },
              { n: '24/7', l: 'دعم', d: 'عند الحاجة' },
            ].map((s, i) => (
              <Fragment key={s.l}>
                {i > 0 && (
                  <div
                    className="hidden h-14 w-px shrink-0 bg-shefa-primary/15 md:mx-10 lg:mx-14"
                    aria-hidden
                  />
                )}
                <div className="min-w-[140px] text-center">
                  <p className="text-4xl font-black tracking-tight text-shefa-primary md:text-5xl">{s.n}</p>
                  <p className="mt-1 text-base font-bold text-shefa-teal-deep">{s.l}</p>
                  <p className="text-sm text-shefa-muted">{s.d}</p>
                </div>
              </Fragment>
            ))}
          </div>

          {/* رؤية + قيم — عمودان */}
          <div className="grid gap-14 py-14 md:grid-cols-2 md:gap-16 md:py-16">
            <div>
              <p className="mb-3 text-sm font-bold text-shefa-primary">رؤيتنا</p>
              <h2 className="text-2xl font-black leading-snug text-shefa-teal-deep md:text-3xl">
                رعاية رقمية موثوقة، في متناول الجميع — بجودة سريرية وهوية عربية واضحة.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-shefa-muted">
                نؤمن أن التكنولوجيا تُحسّن تجربة المريض والطبيب معاً، دون المساس بالخصوصية أو جودة الخدمة.
              </p>
            </div>
            <div className="rounded-shefa-2xl bg-shefa-light-blue/35 px-6 py-8 md:px-8 md:py-10">
              <p className="mb-5 text-sm font-bold text-shefa-primary">قيمنا</p>
              <ul className="space-y-5">
                {[
                  { t: 'الجودة', d: 'معايير واضحة في كل خطوة.' },
                  { t: 'السرعة', d: 'حجز وتنسيق في دقائق.' },
                  { t: 'الأمان', d: 'بياناتك محمية بما يليق بالقطاع الصحي.' },
                ].map((v) => (
                  <li key={v.t} className="flex gap-4">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-shefa-primary" aria-hidden />
                    <div>
                      <p className="font-bold text-shefa-text">{v.t}</p>
                      <p className="text-sm text-shefa-muted">{v.d}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ما نوفّره — قائمة خفيفة */}
          <div className="rounded-shefa-2xl bg-white/90 px-6 py-10 shadow-[0_20px_50px_rgba(62,130,149,0.07)] ring-1 ring-shefa-light-blue/60 md:px-10 md:py-12">
            <h2 className="text-center text-xl font-black text-shefa-teal-deep md:text-2xl">ماذا نوفّر لك؟</h2>
            <p className="mx-auto mt-2 max-w-lg text-center text-sm text-shefa-muted md:text-base">
              أربع ركائز تغطي رحلتك من البحث حتى المتابعة.
            </p>
            <div className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-2">
              {[
                ['أطباء متخصصون', 'تصفح التخصصات واحجز بسهولة'],
                ['مواعيد إلكترونية', 'تذكيرات وتنبيهات بموعدك'],
                ['مرافقون', 'ربط المريض بمن يساعده'],
                ['دعم مستمر', 'فريق يرد على استفساراتك'],
              ].map(([title, desc]) => (
                <div
                  key={title}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-transparent bg-shefa-card/80 px-4 py-3.5 transition-colors hover:border-shefa-primary/15 hover:bg-shefa-light-blue/40"
                >
                  <div>
                    <p className="font-bold text-shefa-text">{title}</p>
                    <p className="text-xs text-shefa-muted md:text-sm">{desc}</p>
                  </div>
                  <span className="text-shefa-primary/70" aria-hidden>
                    ←
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* شريط دعوة للإجراء */}
          <div className="mt-12 overflow-hidden rounded-shefa-2xl bg-gradient-to-l from-shefa-teal-deep via-shefa-primary to-shefa-teal-dark p-8 text-center text-white shadow-xl md:mt-14 md:p-10">
            <p className="text-lg font-black md:text-xl">ابدأ من هنا</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-white/85 md:text-base">
              احجز موعداً أو راسلنا — خطوة واحدة تفصلك عن تجربة أبسط.
            </p>
            <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:justify-center">
              <Link
                to="/doctors"
                className="inline-flex items-center justify-center rounded-shefa-nav bg-white px-8 py-3.5 text-base font-bold text-shefa-teal-deep transition-transform hover:scale-[1.02]"
              >
                تصفح الأطباء
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-shefa-nav border-2 border-white/70 px-8 py-3.5 text-base font-bold text-white transition-colors hover:bg-white/10"
              >
                تواصل معنا
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
