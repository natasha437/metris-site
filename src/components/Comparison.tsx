const comparisons = [
  {
    competitor: "Portals & Excel",
    pain: [
      "Time-consuming calculations",
      "Manual task logging",
      "Version out-of-control",
    ],
    withMetris: "Metris",
    benefits: [
      "Real-time data",
      "Automated workflows",
      "One space for all your team",
    ],
  },
  {
    competitor: "Meteocontrol",
    pain: [
      "Chart overload",
      "Technical but not financial",
      "Manual data transfer to other systems",
    ],
    withMetris: "Metris",
    benefits: [
      "AI-driven insights",
      "Financial operations automated",
      "Connects all your stack",
    ],
  },
];

export default function Comparison() {
  return (
    <section className="bg-neutral-950 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Why teams switch to Metris
          </h2>
          <p className="mt-4 text-lg text-neutral-200">
            Metris replaces multiple duct-taped systems with one integrated platform
            built for modern renewable operators.
          </p>
        </div>
        <div className="mt-16 space-y-12">
          {comparisons.map((comp) => (
            <div
              key={comp.competitor}
              className="grid gap-8 rounded-2xl border border-neutral-800 bg-neutral-900/80 p-8 sm:grid-cols-2 lg:p-10"
            >
              <div>
                <h3 className="text-lg font-semibold text-neutral-100">
                  {comp.competitor}
                </h3>
                <ul className="mt-4 space-y-2">
                  {comp.pain.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-neutral-300"
                    >
                      <span className="text-red-400">×</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-emerald-400">
                  {comp.withMetris}
                </h3>
                <ul className="mt-4 space-y-2">
                  {comp.benefits.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-neutral-100"
                    >
                      <span className="text-emerald-400">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
