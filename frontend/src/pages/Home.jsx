import ScrollReveal from '../components/ScrollReveal'
import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Header from '../components/Header'
import SpecialityMenu from '../components/SpecialityMenu'
import TopDoctors from '../components/TopDoctors'
import DiseasesByLetter from '../components/DiseasesByLetter'
import { assets } from '../assets/assets'
import person1 from '../assets/person1.png'
import person2 from '../assets/person2.jpg'
import person3 from '../assets/person3.avif'


const Home = () => {
  const [isChatOpen, setIsChatOpen] = useState(false)
  const navigate = useNavigate()

  const Star = ({ filled, dark }) => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      className={filled ? 'text-amber-400' : dark ? 'text-white/25' : 'text-slate-200'}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 17.27l5.18 3.04-1.64-5.81 4.46-3.86-5.87-.5L12 4.7 9.87 10.14l-5.87.5 4.46 3.86-1.64 5.81L12 17.27z" />
    </svg>
  )

  return (
    <div className="relative min-h-screen shefa-mesh-home shefa-grid-overlay">
      <Header />

      <ScrollReveal>
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute top-10 end-0 w-[min(100%,520px)] h-[520px] bg-shefa-sky/25 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute bottom-10 start-0 w-[420px] h-[420px] bg-cyan-100/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 relative z-10" style={{ direction: 'rtl' }}>
          <div className="rounded-[36px] border border-white/20 bg-white/[0.07] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.12)] backdrop-blur-xl md:p-10 md:rounded-[40px]">
            <header className="mb-12 md:mb-14 text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/15 border border-white/30 text-white text-sm font-bold mb-5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-300" />
                </span>
                لماذا تختار شفاء؟
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.15rem] font-black text-white leading-[1.18] tracking-tight mb-4 drop-shadow-md">
                تجربة صحية
                <span className="mt-1 block bg-gradient-to-l from-white via-shefa-sky to-white bg-clip-text text-transparent">
                  مبنية على الثقة والوضوح
                </span>
              </h2>
              <p className="text-base md:text-lg text-white/85 leading-relaxed font-medium max-w-2xl mx-auto">
                أربعة محاور نركّز عليها كل يوم: سرعة الوصول، أمان البيانات، أطباء موثوقون، وتسعير يفهمك.
              </p>
              <div className="mt-7 mx-auto h-1 w-20 rounded-full bg-gradient-to-r from-transparent via-shefa-sky to-transparent opacity-90" />
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
              {[
                {
                  number: '01',
                  icon: '💬',
                  line: 'from-shefa-sky via-white/40 to-shefa-primary',
                  gradient: 'from-shefa-teal-dark to-shefa-primary',
                  title: 'استجابة على مدار الساعة',
                  subtitle: 'دعم وحجز',
                  description: 'تواصل مع مسار الرعاية في الوقت الذي يناسبك، مع تقليل الانتظار والتنقل غير الضروري.'
                },
                {
                  number: '02',
                  icon: '🔒',
                  line: 'from-shefa-primary via-shefa-sky/80 to-shefa-sky',
                  gradient: 'from-shefa-primary to-shefa-teal-mid',
                  title: 'خصوصية وبيانات محمية',
                  subtitle: 'أمان ومعايير',
                  description: 'ممارسات حديثة لحماية بياناتك الصحية، مع شفافية في الاستخدام والوصول.'
                },
                {
                  number: '03',
                  icon: '👨‍⚕️',
                  line: 'from-shefa-sky to-white',
                  gradient: 'from-shefa-teal-mid to-shefa-teal-dark',
                  title: 'شبكة أطباء معتمدين',
                  subtitle: 'خبرة سريرية',
                  description: 'تصفّح التخصصات واحجز مع مختصين يناسبون حالتك — رحلة واضحة من البداية للنهاية.'
                },
                {
                  number: '04',
                  icon: '💰',
                  line: 'from-white to-shefa-sky',
                  gradient: 'from-shefa-primary to-shefa-navy',
                  title: 'باقات وتكلفة مرنة',
                  subtitle: 'وضوح مالي',
                  description: 'خيارات تسعير تساعدك تخطّط لميزانيتك دون مفاجآت تؤثر على قرارك العلاجي.'
                }
              ].map((feature, index) => (
                <ScrollReveal key={index} delay={index * 0.08}>
                  <div className="group relative h-full overflow-hidden rounded-[26px] border border-white/25 bg-gradient-to-br from-white/[0.14] to-white/[0.04] p-7 md:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-all duration-500 hover:border-shefa-sky/55 hover:shadow-[0_16px_48px_rgba(0,0,0,0.15)] hover:-translate-y-0.5">
                    <div className={`absolute start-0 top-0 bottom-0 w-1 bg-gradient-to-b ${feature.line} opacity-90`} aria-hidden />
                    <div className="flex items-center justify-between gap-4 mb-5 ps-3">
                      <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-white/50">{feature.number}</span>
                      <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient} text-2xl shadow-md ring-2 ring-white/25`}>
                        {feature.icon}
                      </div>
                    </div>
                    <p className="ps-3 text-[11px] font-bold tracking-wider text-shefa-sky mb-1.5">{feature.subtitle}</p>
                    <h3 className="ps-3 text-lg md:text-xl font-bold text-white mb-2.5 leading-snug group-hover:text-shefa-sky transition-colors">
                      {feature.title}
                    </h3>
                    <p className="ps-3 text-sm leading-relaxed text-white/78">
                      {feature.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <div className="mt-12 text-center md:mt-14">
              <button
                type="button"
                onClick={() => navigate('/doctors')}
                className="inline-flex items-center justify-center px-11 py-4 rounded-shefa-nav bg-white text-shefa-teal-deep font-black text-base md:text-lg shadow-[0_12px_40px_rgba(0,0,0,0.18)] hover:bg-shefa-sky hover:scale-[1.02] transition-all duration-300 border border-white/60"
              >
                ابدأ رحلتك الصحية الآن
              </button>
            </div>
          </div>
        </div>
      </section>
      </ScrollReveal>

      <ScrollReveal variant="up">
      <section className="py-16 md:py-24 relative" style={{ direction: 'rtl' }}>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_40%,rgba(62,130,149,0.12),transparent_60%)]" />
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <div className="rounded-shefa-2xl p-[1px] bg-gradient-to-br from-white/45 via-shefa-sky/30 to-white/10 shadow-[0_28px_90px_rgba(0,0,0,0.35)]">
            <div className="shefa-glass-panel-dark rounded-[calc(2.2rem-1px)] px-8 py-10 md:px-12 md:py-14 text-center overflow-hidden relative">
              <div className="pointer-events-none absolute -top-20 start-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-shefa-sky/15 blur-[60px]" aria-hidden />
              <div className="relative">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/30 bg-white/[0.12] text-sm font-bold text-shefa-sky mb-6 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" aria-hidden />
                  من نحن
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-black text-white leading-[1.15] tracking-tight mb-4 [text-shadow:0_2px_28px_rgba(0,0,0,0.35)]">
                  قصة شفاء
                  <span className="mt-1 block bg-gradient-to-l from-shefa-sky via-white to-shefa-sky bg-clip-text text-transparent">
                    ورؤيتنا لرعايتك
                  </span>
                </h2>
                <p className="text-base md:text-lg text-white/80 leading-relaxed mb-10 max-w-xl mx-auto font-medium">
                  الأرقام، الفريق، والرؤية — معاً في صفحة واحدة. هنا نركّز على الحجز السريع؛ هناك نعرض من نحن بالكامل.
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center items-stretch sm:items-center">
                  <Link
                    to="/about"
                    className="inline-flex items-center justify-center px-9 py-3.5 rounded-shefa-nav bg-white text-shefa-teal-deep font-bold text-base shadow-xl border border-white/45 transition-all hover:bg-shefa-sky hover:scale-[1.02]"
                  >
                    تعرّف على شفاء
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center px-9 py-3.5 rounded-shefa-nav font-bold text-base text-white border-2 border-white/50 bg-white/[0.06] backdrop-blur-sm transition-all hover:bg-white/12 hover:border-shefa-sky/50"
                  >
                    تواصل معنا
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      </ScrollReveal>

      <ScrollReveal variant="up">
      <div className="py-8 md:py-12">
        <SpecialityMenu variant="dark" />
      </div>
      </ScrollReveal>

      <ScrollReveal variant="up">
      <div className="py-4 md:py-8">
        <TopDoctors variant="dark" />
      </div>
      </ScrollReveal>

      <DiseasesByLetter variant="dark" />

      {/* آراء المستخدمين */}
      <ScrollReveal variant="up">
      <section
        className="py-16 md:py-20 relative overflow-hidden"
        style={{ direction: 'rtl' }}
      >
        <div className="absolute -top-10 -left-10 w-64 h-64 bg-shefa-sky/15 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute -bottom-16 -right-10 w-72 h-72 bg-white/5 blur-3xl rounded-full pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/[0.12] border border-white/25 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-shefa-sky/35 ring-2 ring-white/35 shadow-sm">
                  <img
                    src={assets.verified_icon}
                    alt=""
                    className="h-5 w-5 object-contain drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]"
                  />
                </span>
                <span className="text-sm font-semibold text-white">آراء موثّقة من مستخدمين</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-white mt-4 mb-2">
                آراء المستخدمين
              </h2>
              <p className="text-white/70 text-base md:text-lg max-w-2xl">
                تقييمات تساعدك تختار بثقة — تصميم آمن، تجربة سلسة، واستجابة سريعة.
              </p>
            </div>

            <div
              className="rounded-shefa-xl shadow-lg px-5 py-4 w-full md:w-auto border border-white/20"
              style={{
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
              }}
            >
              <div className="flex items-center justify-between md:justify-start md:gap-4">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} filled={i <= 5} dark />
                  ))}
                </div>
                <div className="text-right">
                  <p className="font-extrabold text-white text-lg leading-tight">5.0/5</p>
                  <p className="text-sm text-white/60 leading-tight">متوسط التقييم</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between gap-4">
                <img
                  src={assets.group_profiles}
                  alt="مستخدمون"
                  className="h-7 w-auto opacity-90"
                />
                <button
                  type="button"
                  onClick={() => navigate('/doctors')}
                  className="text-sm font-semibold text-shefa-sky hover:text-white transition"
                >
                  تصفح الأطباء →
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'سارة حسن',
                title: 'مستخدمة للتطبيق',
                date: 'منذ أسبوع',
                quote:
                  'كنت مترددة من مشاركة بياناتي، لكن بعد التجربة والتواصل مع الطبيب شعرت بالأمان والخصوصية.',
                rating: 5,
                avatar: person2
              },
              {
                name: 'أحمد الجبيري',
                title: 'مستخدم منذ ٦ شهور',
                date: 'منذ شهر',
                quote:
                  'تواصلت مع طبيب عبر التطبيق، الرد كان سريع والطبيب متعاون جداً والمواعيد مرنة.',
                rating: 5,
                avatar: person1
              },
              {
                name: 'مها القحطاني',
                title: 'مستخدمة للتطبيق',
                date: 'منذ يومين',
                quote:
                  'التطبيق ساعدني أتواصل مع دكتور خصوصاً وقت الطوارئ، وسهّل علي حجز موعد مناسب.',
                rating: 4,
                avatar: person3
              }
            ].map((item, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1} variant="up">
              <article
                className="rounded-[28px] border border-white/20 p-7 hover:-translate-y-1 hover:shadow-2xl hover:border-shefa-sky/30 transition duration-300"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(18px)',
                  WebkitBackdropFilter: 'blur(18px)',
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.avatar}
                      alt=""
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-white/40 shadow-sm"
                    />
                    <div>
                      <p className="font-bold text-white text-lg leading-tight">{item.name}</p>
                      <p className="text-sm text-white/55 leading-tight">{item.title}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-white/55">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-shefa-sky/30 ring-1 ring-white/30">
                      <img
                        src={assets.verified_icon}
                        alt=""
                        className="h-3.5 w-3.5 object-contain drop-shadow-sm"
                      />
                    </span>
                    <span>Verified</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-1 flex-wrap">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} filled={i <= item.rating} dark />
                  ))}
                  <span className="text-sm text-white/50 mr-2">{item.date}</span>
                </div>

                <div className="mt-4 relative">
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    className="absolute -top-3 -right-2 text-white/15"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M7.17 6A5.17 5.17 0 0 0 2 11.17V18h6v-6H6.5a.5.5 0 0 1-.5-.5V11.17A1.17 1.17 0 0 1 7.17 10H9V6H7.17zM19.17 6A5.17 5.17 0 0 0 14 11.17V18h6v-6h-1.5a.5.5 0 0 1-.5-.5V11.17A1.17 1.17 0 0 1 19.17 10H21V6h-1.83z" />
                  </svg>
                  <p className="text-white/90 text-lg leading-relaxed pr-8">“{item.quote}”</p>
                </div>
              </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
      </ScrollReveal>

      {/* Floating Chat Container */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end">
        {/* Chat Box */}
        <div
          className={`transition-all duration-300 ease-in-out bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden ${
            isChatOpen
              ? "w-[90vw] max-w-[400px] h-[90vh] md:h-[700px] opacity-100"
              : "w-12 h-12 opacity-100"
          }`}
          style={{ backdropFilter: isChatOpen ? "blur(10px)" : "none" }}
        >
          {isChatOpen && (
            <div className="w-full h-full overflow-auto flex flex-col">
              <iframe
                src="https://dereistic-laurette-alpinely.ngrok-free.dev/widget"
                className="w-full h-full"
                title="Widget"
              ></iframe>

              {/* Close Button */}
              <button
                className="absolute top-2 right-2 bg-shefa-primary text-white p-2 rounded-full shadow-md z-50"
                onClick={() => setIsChatOpen(false)}
              >
                ❌
              </button>
            </div>
          )}
        </div>

        {/* Open Button */}
        {!isChatOpen && (
          <button
            className="mt-2 h-12 w-12 bg-shefa-primary text-white rounded-full shadow-lg flex items-center justify-center text-2xl border border-white/25"
            onClick={() => setIsChatOpen(true)}
          >
            💬
          </button>
        )}
      </div>
    </div>
  )
}

export default Home
