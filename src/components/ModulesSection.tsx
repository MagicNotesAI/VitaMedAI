const modules = [
  {
    title: 'AI documentation',
    body: 'Point-of-care notes auto-drafted; the clinical record, captured.',
  },
  {
    title: 'AI coding & billing',
    body: 'Code suggestions and claim scrubbing from the note itself.',
  },
  {
    title: 'Check-in, scheduling & patient flow',
    body: 'The front office, connected to the chart.',
  },
  {
    title: 'Patient communication (Connect)',
    body: 'Reminders, follow-ups & no-show recovery.',
  },
  {
    title: 'One shared workspace',
    body: 'Labs, prior notes, forms & messages in a single context.',
  },
  {
    title: 'EHR-agnostic',
    body: 'Live in under 2 weeks, no migration. HIPAA/BAA ready.',
  },
]

export function ModulesSection() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-blue-600 text-sm font-semibold uppercase tracking-wider mb-3">
            Five tools. One platform.
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            One platform for the whole clinic
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            The clinical record sits at the core and flows into every other module, so the note, the claim and the
            front office stay in sync. Turn on modules as you grow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((m) => (
            <div key={m.title} className="bg-white border border-gray-200 rounded-2xl p-6">
              <div className="w-10 h-10 rounded-full bg-blue-50 mb-4 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{m.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{m.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
