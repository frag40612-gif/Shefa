import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { specialityData } from '../assets/assets'
import { useDoctors } from '../hooks/useDoctors'
import LoadingSpinner from '../components/LoadingSpinner'
import { getSpecialityName } from '../utils/helpers'

const pillBase =
  'px-5 py-2.5 rounded-full font-medium transition-all duration-200 flex items-center gap-2 border'

const Doctors = () => {
  const { speciality } = useParams()
  const navigate = useNavigate()
  const { doctors: filteredDoctors, loading, filterBySpeciality } = useDoctors(speciality)
  const [selectedSpeciality, setSelectedSpeciality] = React.useState(speciality || 'all')

  React.useEffect(() => {
    if (speciality) {
      setSelectedSpeciality(speciality)
      filterBySpeciality(speciality)
    }
  }, [speciality, filterBySpeciality])

  const handleSpecialityClick = (spec) => {
    setSelectedSpeciality(spec)
    filterBySpeciality(spec)
    navigate(spec === 'all' ? '/doctors' : `/doctors/${spec}`)
  }

  if (loading) {
    return (
      <div className="shefa-page-inner flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div className="shefa-page-inner py-10 md:py-14" style={{ direction: 'rtl' }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <span className="inline-block px-4 py-2 rounded-[18px] bg-shefa-light-blue/90 text-shefa-primary font-semibold text-sm border border-white/70 mb-4">
            احجز مع أفضل الأطباء
          </span>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-shefa-teal-dark to-shefa-primary bg-clip-text text-transparent mb-3">
            قائمة الأطباء
          </h1>
          {speciality && (
            <p className="text-lg text-shefa-muted">
              التخصص: <span className="font-semibold text-shefa-primary">{getSpecialityName(speciality)}</span>
            </p>
          )}
        </div>

        <div className="shefa-content-card p-6 md:p-8 mb-10">
          <p className="text-sm text-shefa-muted mb-4 text-center md:text-right">تصفية حسب التخصص</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              type="button"
              onClick={() => handleSpecialityClick('all')}
              className={`${pillBase} ${
                selectedSpeciality === 'all'
                  ? 'bg-shefa-primary text-white border-shefa-primary shadow-md'
                  : 'bg-white/90 text-shefa-text border-shefa-light-blue/50 hover:border-shefa-primary/40 hover:bg-shefa-light-blue/20'
              }`}
            >
              الكل
            </button>
            {specialityData.map((item, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleSpecialityClick(item.speciality)}
                className={`${pillBase} ${
                  selectedSpeciality === item.speciality
                    ? 'bg-shefa-primary text-white border-shefa-primary shadow-md'
                    : 'bg-white/90 text-shefa-text border-shefa-light-blue/50 hover:border-shefa-primary/40 hover:bg-shefa-light-blue/20'
                }`}
              >
                <img src={item.image} alt="" className="w-6 h-6 rounded-md object-cover" />
                {getSpecialityName(item.speciality)}
              </button>
            ))}
          </div>
        </div>

        {filteredDoctors.length === 0 ? (
          <div className="shefa-content-card p-16 text-center">
            <p className="text-xl text-shefa-muted">لا يوجد أطباء متاحون في هذا التخصص</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredDoctors.map((doctor) => (
              <div
                key={doctor._id}
                role="button"
                tabIndex={0}
                onClick={() => navigate(`/appointment/${doctor._id}`)}
                onKeyDown={(e) => e.key === 'Enter' && navigate(`/appointment/${doctor._id}`)}
                className="group shefa-content-card overflow-hidden cursor-pointer border border-shefa-light-blue/35 hover:border-shefa-primary/35 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-0"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-64 object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-shefa-teal-deep/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-5 bg-white/40 backdrop-blur-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-sm" />
                    <span className="text-sm text-emerald-700 font-medium">متاح</span>
                  </div>
                  <h3 className="text-xl font-bold text-shefa-text mb-1">{doctor.name}</h3>
                  <p className="text-shefa-primary text-sm font-medium mb-2">
                    {getSpecialityName(doctor.speciality)}
                  </p>
                  <p className="text-shefa-muted text-sm mb-2">
                    {doctor.degree} • {doctor.experience}
                  </p>
                  <p className="text-shefa-primary font-bold text-lg">${doctor.fees}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Doctors
