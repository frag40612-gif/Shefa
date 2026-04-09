import React, { useState } from 'react'
import ScrollReveal from './ScrollReveal'
import {
  getDiseasesByLetter,
  getAvailableLetters,
  AR_LETTERS,
  EN_LETTERS
} from '../data/diseasesByLetter'

const TAB_AR = 'ar'
const TAB_EN = 'en'

const DiseasesByLetter = ({ variant = 'light' }) => {
  const [lang, setLang] = useState(TAB_AR)
  const [selectedLetter, setSelectedLetter] = useState(null)
  const isDark = variant === 'dark'

  const letters = lang === TAB_AR ? getAvailableLetters(TAB_AR) : getAvailableLetters(TAB_EN)
  const allLettersForGrid = lang === TAB_AR ? AR_LETTERS : EN_LETTERS
  const diseases = selectedLetter ? getDiseasesByLetter(lang, selectedLetter) : []

  return (
    <ScrollReveal variant="up">
      <section
        className={`py-16 md:py-20 relative overflow-hidden ${
          isDark
            ? 'border-y border-white/10 bg-black/15 backdrop-blur-sm'
            : 'bg-gradient-to-br from-shefa-light-blue/35 via-white to-shefa-sky/40'
        }`}
        style={{ direction: lang === TAB_AR ? 'rtl' : 'ltr' }}
      >
        <div
          className={`absolute top-0 left-0 w-72 h-72 rounded-full blur-3xl ${
            isDark ? 'bg-shefa-primary/15' : 'bg-shefa-primary/10'
          }`}
        />
        <div
          className={`absolute bottom-0 right-0 w-96 h-96 rounded-full blur-3xl ${
            isDark ? 'bg-shefa-sky/10' : 'bg-shefa-teal-dark/10'
          }`}
        />

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center mb-10">
            <span
              className={`inline-block px-4 py-2 rounded-[18px] font-semibold text-sm mb-4 border ${
                isDark
                  ? 'bg-white/10 text-shefa-sky border-white/25'
                  : 'bg-shefa-light-blue/90 text-shefa-primary border-white/60'
              }`}
            >
              {lang === TAB_AR ? 'موسوعة الأمراض' : 'Diseases Encyclopedia'}
            </span>
            <h2
              className={`text-3xl md:text-4xl font-extrabold mb-2 ${
                isDark
                  ? 'text-white drop-shadow-md'
                  : 'bg-gradient-to-r from-shefa-teal-dark to-shefa-primary bg-clip-text text-transparent'
              }`}
            >
              {lang === TAB_AR ? 'ابحث عن الأمراض بالحرف الأول' : 'Search diseases by first letter'}
            </h2>
            <p className={`max-w-2xl mx-auto ${isDark ? 'text-white/70' : 'text-shefa-muted'}`}>
              {lang === TAB_AR
                ? 'اختر اللغة ثم الحرف لعرض قائمة بالأمراض وشرح مختصر لكل مرض.'
                : 'Choose language and a letter to see a list of diseases with a short description for each.'}
            </p>
          </div>

          <div className="flex justify-center gap-2 mb-8">
            <button
              type="button"
              onClick={() => { setLang(TAB_AR); setSelectedLetter(null) }}
              className={`px-6 py-3 rounded-shefa-nav font-semibold transition-all border ${
                lang === TAB_AR
                  ? 'bg-white text-shefa-teal-deep shadow-lg border-white/40'
                  : isDark
                    ? 'bg-white/10 text-white/85 border-white/20 hover:bg-white/15'
                    : 'bg-white/90 text-shefa-muted border-shefa-light-blue/50 hover:border-shefa-primary/40'
              }`}
            >
              بحث بالعربي
            </button>
            <button
              type="button"
              onClick={() => { setLang(TAB_EN); setSelectedLetter(null) }}
              className={`px-6 py-3 rounded-shefa-nav font-semibold transition-all border ${
                lang === TAB_EN
                  ? 'bg-white text-shefa-teal-deep shadow-lg border-white/40'
                  : isDark
                    ? 'bg-white/10 text-white/85 border-white/20 hover:bg-white/15'
                    : 'bg-white/90 text-shefa-muted border-shefa-light-blue/50 hover:border-shefa-primary/40'
              }`}
            >
              English
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {allLettersForGrid.map((letter) => {
              const hasData = letters.includes(letter)
              const isSelected = selectedLetter === letter
              return (
                <button
                  key={letter}
                  type="button"
                  onClick={() => hasData && setSelectedLetter(letter)}
                  disabled={!hasData}
                  className={`w-10 h-10 rounded-[14px] font-bold text-lg transition-all ${
                    !hasData
                      ? isDark
                        ? 'bg-white/5 text-white/25 cursor-not-allowed border border-white/10'
                        : 'bg-shefa-card text-shefa-muted/40 cursor-not-allowed border border-shefa-light-blue/30'
                      : isSelected
                        ? 'bg-white text-shefa-teal-deep shadow-lg scale-110 border border-white/50'
                        : isDark
                          ? 'bg-white/15 text-white border border-white/25 hover:bg-white/25'
                          : 'bg-white/95 text-shefa-primary border border-shefa-light-blue/60 hover:bg-shefa-light-blue/40'
                  }`}
                >
                  {letter}
                </button>
              )
            })}
          </div>

          {selectedLetter && (
            <div className="mt-8">
              <h3 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-shefa-teal-deep'}`}>
                {lang === TAB_AR ? `أمراض تبدأ بحرف "${selectedLetter}"` : `Diseases starting with "${selectedLetter}"`}
                <span className={`font-normal text-base mr-2 ${isDark ? 'text-white/60' : 'text-shefa-muted'}`}>
                  ({diseases.length} {lang === TAB_AR ? 'مرض' : 'diseases'})
                </span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {diseases.map((d, idx) => (
                  <ScrollReveal key={idx} delay={idx * 0.05} variant="up">
                    <article
                      className={`p-5 rounded-[22px] border transition-all hover:shadow-xl ${
                        isDark
                          ? 'bg-white/[0.1] border-white/20 hover:border-shefa-sky/40'
                          : 'shefa-content-card border-shefa-light-blue/35 hover:border-shefa-primary/25'
                      }`}
                    >
                      <h4 className={`text-lg font-bold mb-2 ${isDark ? 'text-shefa-sky' : 'text-shefa-primary'}`}>
                        {d.name}
                      </h4>
                      <p className={`text-sm leading-relaxed ${isDark ? 'text-white/75' : 'text-shefa-muted'}`}>
                        {d.description}
                      </p>
                    </article>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}

          {selectedLetter && diseases.length === 0 && (
            <p className={`text-center py-8 ${isDark ? 'text-white/60' : 'text-shefa-muted'}`}>
              {lang === TAB_AR ? 'لا توجد أمراض مسجّلة لهذا الحرف حالياً.' : 'No diseases listed for this letter yet.'}
            </p>
          )}
        </div>
      </section>
    </ScrollReveal>
  )
}

export default DiseasesByLetter
