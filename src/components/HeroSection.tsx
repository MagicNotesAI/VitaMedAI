import { ArrowRight, Search, ShieldCheck } from 'lucide-react'
import { REQUEST_ACCESS_FORM_URL } from '@/constants/urls'

export function HeroSection() {

  return (
    <section className="max-w-7xl mx-auto px-8 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 text-blue-600 text-sm font-medium mb-6 md:mb-8">
            <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
            Now in Private Beta
          </div>

          <h1 className="mb-4 md:mb-6">
            <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-1 md:mb-2">
              Intelligence at
            </div>
            <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-1 md:mb-2">
              the
            </div>
            <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-blue-600 leading-tight">
              Point of Care.
            </div>
          </h1>

          <div className="text-gray-900 text-base md:text-lg font-semibold mb-3 md:mb-4 max-w-xl">
            The AI-native clinical OS for outpatient specialty clinics
          </div>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6 md:mb-8 max-w-xl">
            <span className="font-semibold text-gray-900">VitaMed</span>{" "}replaces 5+ disconnected tools with one
            platform for documentation, coding &amp; billing, scheduling, and patient communication. EHR-agnostic, no
            migration, live in under two weeks.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 md:gap-4 mb-8 md:mb-12">
            <a
              href={REQUEST_ACCESS_FORM_URL}
              target="_blank"
              rel="noreferrer"
              className="bg-gray-900 text-white px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
            >
              Join the Private Beta
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600">
            <ShieldCheck className="w-5 h-5 text-blue-600 flex-shrink-0" />
            <span>
              <span className="font-semibold text-gray-900">HIPAA-ready</span> · BAA available
            </span>
          </div>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 relative">
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl md:rounded-3xl p-4 md:p-6 aspect-square flex items-center justify-center relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1758691462126-2ee47c8bf9e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBwYXRpZW50JTIwY29uc3VsdGF0aW9uJTIwaG9zcGl0YWx8ZW58MXx8fHwxNzcwNTYyMTc2fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Doctor Consultant"
              className="absolute inset-0 w-full h-full object-cover opacity-30"
            />
            <span className="text-xs sm:text-sm text-gray-600 font-medium relative z-10">Doctor Consultant</span>
          </div>

          <div className="bg-gray-200 rounded-2xl md:rounded-3xl overflow-hidden aspect-square">
            <img
              src="https://images.unsplash.com/photo-1758691462126-2ee47c8bf9e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBwYXRpZW50JTIwY29uc3VsdGF0aW9uJTIwaG9zcGl0YWx8ZW58MXx8fHwxNzcwNTYyMTc2fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Doctor with patient"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-500 rounded-2xl md:rounded-3xl p-5 md:p-8 flex flex-col justify-between aspect-square overflow-hidden relative">
            <div className="absolute top-3 right-3 md:top-4 md:right-4 w-20 h-16 md:w-32 md:h-24 opacity-20">
              <img
                src="https://images.unsplash.com/photo-1747224317356-6dd1a4a078fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwRU1SJTIwZGFzaGJvYXJkJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc3MDY3MzUwM3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="EMR Interface"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <div className="text-white relative z-10 mt-auto">
              <div className="text-lg sm:text-xl md:text-2xl font-bold leading-tight">One platform for</div>
              <div className="text-lg sm:text-xl md:text-2xl font-bold leading-tight">the whole clinic.</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-600 to-fuchsia-500 rounded-2xl md:rounded-3xl overflow-hidden aspect-square relative">
            <img
              src="https://images.unsplash.com/photo-1758691461884-ff702418afde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwcHJvZmVzc2lvbmFsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcwNjY5MjgwfDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Healthcare professional"
              className="w-full h-full object-cover mix-blend-overlay opacity-80"
            />
            <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 right-4 md:right-6 bg-white rounded-xl md:rounded-2xl p-3 md:p-4 shadow-lg">
              <div className="flex items-center gap-2 md:gap-3">
                <Search className="w-4 h-4 md:w-5 md:h-5 text-blue-600 flex-shrink-0" />
                <div className="flex-1 h-1.5 md:h-2 bg-gray-200 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}