const points = [
  {
    title: 'Custom models',
    body: 'Trained on 2,000+ proprietary clinical records, not generic internet text.',
  },
  {
    title: 'Prompts tuned to each physician',
    body: 'Every physician gets their own prompts, so notes match their style, specialty and templates.',
  },
  {
    title: 'Knowledge graphs for pulmonary patients',
    body: 'Conditions, medications, labs and prior notes connected into one clinical picture.',
  },
  {
    title: 'Two patents in pursuit',
    body: 'One technical and one clinical, protecting what we have built.',
  },
]

export function ProprietaryDataSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-blue-600 text-sm font-semibold uppercase tracking-wider mb-3">Proprietary data</div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Built on our own clinical data.</h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Generic AI was not built for your clinic. VitaMed learns from proprietary clinical data and adapts to each
            physician.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {points.map((p) => (
            <div key={p.title} className="bg-blue-50 border border-gray-200 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{p.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
