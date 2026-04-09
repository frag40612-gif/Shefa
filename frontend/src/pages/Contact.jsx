import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../api'
import { toast } from 'react-toastify'

const inputClass =
  'w-full rounded-[18px] border border-shefa-light-blue/50 bg-white px-4 py-3.5 text-shefa-text shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)] placeholder:text-shefa-muted/55 transition-all focus:border-shefa-primary focus:outline-none focus:ring-2 focus:ring-shefa-primary/15'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      await API.post('/contact', formData)
      toast.success('تم إرسال الرسالة بنجاح!')
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      })
    } catch (error) {
      console.error('Error sending message:', error)
      toast.error('حدث خطأ أثناء إرسال الرسالة')
    } finally {
      setLoading(false)
    }
  }

  const rows = [
    { icon: '📧', title: 'البريد', text: 'info@shefa.com', hint: 'رد خلال 24 ساعة' },
    { icon: '📞', title: 'الهاتف', text: '+20 123 456 7890', hint: 'متاح على مدار الساعة' },
    { icon: '📍', title: 'الموقع', text: 'القاهرة، مصر', hint: 'زيارة بموعد مسبق' },
  ]

  return (
    <div
      className="relative min-h-screen shefa-mesh-dark shefa-grid-overlay overflow-hidden text-white"
      style={{ direction: 'rtl' }}
    >
      <div
        className="pointer-events-none absolute -top-48 start-1/4 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-shefa-sky/12 blur-[130px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 -end-32 h-[480px] w-[480px] rounded-full bg-shefa-primary/25 blur-[110px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-1/3 end-0 h-72 w-72 rounded-full bg-white/[0.04] blur-3xl"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-4 py-16 md:px-8 md:py-20">
        <div className="mb-10 text-center md:mb-14">
          <div className="mx-auto max-w-2xl rounded-shefa-2xl border border-white/30 bg-white/[0.14] px-6 py-8 shadow-[0_20px_60px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-xl md:px-10 md:py-10">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/15 px-4 py-1.5 text-sm font-bold text-white shadow-sm">
              <span className="h-2 w-2 rounded-full bg-shefa-sky shadow-[0_0_12px_rgba(211,231,238,0.9)]" aria-hidden />
              تواصل مع شفاء
            </p>
            <h1 className="text-4xl font-black tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] md:text-5xl lg:text-[3.35rem] lg:leading-tight">
              نحن هنا
              <span className="mt-2 block bg-gradient-to-l from-shefa-sky via-white to-shefa-sky bg-clip-text text-transparent drop-shadow-none [filter:drop-shadow(0_2px_16px_rgba(0,0,0,0.35))]">
                لأي استفسار
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-lg text-base font-medium leading-relaxed text-white md:text-lg [text-shadow:0_1px_18px_rgba(0,0,0,0.45)]">
              حجز، اقتراح، أو دعم فني — رسالتك تصل للفريق مباشرة وسنرد بأسرع وقت ممكن.
            </p>
          </div>
        </div>

        {/* بطاقة موحّدة: زجاج + نموذج */}
        <div className="mx-auto w-full max-w-5xl rounded-[40px] p-[1px] shadow-[0_32px_100px_rgba(0,0,0,0.35)] bg-gradient-to-br from-white/35 via-shefa-sky/25 to-transparent md:rounded-[48px]">
          <div className="overflow-hidden rounded-[39px] bg-shefa-teal-deep/35 backdrop-blur-2xl md:rounded-[47px] md:grid md:grid-cols-[1fr_1.15fr] border border-white/10">
            <div className="border-b border-white/10 p-8 md:border-b-0 md:border-e md:p-10 lg:p-12">
              <div className="shefa-glass-panel-dark mb-8 rounded-shefa-xl p-6 md:p-7">
                <h2 className="text-lg font-black text-white md:text-xl">قنوات التواصل</h2>
                <p className="mt-2 text-sm text-white/70">اختر الطريقة الأنسب لك.</p>
              </div>
              <div className="space-y-3">
                {rows.map((row) => (
                  <div
                    key={row.title}
                    className="flex gap-4 rounded-[22px] border border-white/15 bg-white/[0.07] p-4 backdrop-blur-md transition-all hover:border-shefa-sky/40 hover:bg-white/[0.1]"
                  >
                    <span
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-white/25 to-white/[0.06] text-2xl shadow-inner ring-1 ring-white/20"
                      aria-hidden
                    >
                      {row.icon}
                    </span>
                    <div className="min-w-0 pt-1">
                      <p className="font-bold text-white">{row.title}</p>
                      <p className="mt-0.5 text-sm text-white/90">{row.text}</p>
                      <p className="mt-1.5 text-xs font-medium text-shefa-sky/95">{row.hint}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                to="/doctors"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-shefa-nav border-2 border-white/35 bg-white/10 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/15 md:w-auto md:px-8"
              >
                تصفح الأطباء
                <span aria-hidden>←</span>
              </Link>
            </div>

            <div className="bg-gradient-to-br from-white/[0.97] via-white to-shefa-light-blue/25 p-8 text-shefa-text md:p-10 lg:p-12">
              <div className="mb-8 flex items-center gap-3">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-shefa-primary to-shefa-teal-deep text-xl text-white shadow-lg"
                  aria-hidden
                >
                  ✉️
                </span>
                <div>
                  <h2 className="text-xl font-black text-shefa-teal-deep md:text-2xl">أرسل رسالة</h2>
                  <p className="text-sm text-shefa-muted">املأ الحقول وسنعود إليك قريباً.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="الاسم"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={inputClass}
                    required
                  />
                  <input
                    type="email"
                    placeholder="البريد الإلكتروني"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={inputClass}
                    required
                  />
                </div>
                <input
                  type="tel"
                  placeholder="رقم الهاتف (اختياري)"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={inputClass}
                />
                <input
                  type="text"
                  placeholder="موضوع الرسالة"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className={inputClass}
                  required
                />
                <textarea
                  placeholder="اكتب رسالتك هنا..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`${inputClass} min-h-[160px] resize-y`}
                  rows={6}
                  required
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full overflow-hidden rounded-shefa-nav py-4 text-lg font-black text-white shadow-[0_14px_40px_rgba(62,130,149,0.4)] transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:hover:scale-100"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-shefa-teal-dark via-shefa-primary to-shefa-teal-mid" />
                  <span className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.2),transparent)]" />
                  <span className="relative z-10">{loading ? 'جاري الإرسال...' : 'إرسال الرسالة'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
