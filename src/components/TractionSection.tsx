const facts = [
  { value: 'LIVE', label: 'paid pilot at an LA pulmonology clinic · 2 physicians + 4+ admins, daily use' },
  { value: '400+', label: 'patients using the in-app AI chat' },
  { value: '~6 wks', label: 'a new module shipped about every six weeks' },
]

export function TractionSection() {
  return (
    <section className="bg-gray-900 py-4">
      <div className="max-w-7xl mx-auto px-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-8">
        {facts.map((f) => (
          <div key={f.value} className="flex items-center gap-3">
            <span className="text-white text-2xl font-bold">{f.value}</span>
            <span className="text-gray-400 text-sm">{f.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
