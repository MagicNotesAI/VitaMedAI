const reasons = [
  {
    title: 'AI-native from day zero',
    body: 'One system, not bolted onto an EHR.',
  },
  {
    title: 'Sub-2-week onboarding',
    body: 'EHR-agnostic. Land in weeks, not quarters.',
  },
  {
    title: 'One workspace, shared context',
    body: "Point tools can't replicate it without a rebuild.",
  },
]

export function WhyVitaMedSection() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-blue-600 text-sm font-semibold uppercase tracking-wider mb-3">Why VitaMed</div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Not another point tool</h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Other tools each solve one slice: documentation, scheduling or billing. VitaMed is the unified OS that owns
            the record and connects it across the clinic.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {reasons.map((r) => (
            <div key={r.title} className="bg-white border border-gray-200 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{r.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
