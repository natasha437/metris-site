const comparisons = [
  {
    competitor: "Portals & Excel",
    pain: [
      "Time-consuming calculations",
      "Manual task logging",
      "Version out-of-control",
    ],
    withMetris: "Metris",
    benefits: ["Real-time data", "Automated workflows", "One space for all your team"],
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

export default function WhySwitchV2() {
  return (
    <section className="bg-[#F7F7F8] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#0D0D0D] sm:text-4xl">
            Why teams switch to Metris
          </h2>
          <p className="mt-4 text-base text-[#6B6B80] sm:text-lg">
            Metris replaces multiple duct-taped systems with one integrated platform built
            for modern renewable operators.
          </p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {comparisons.map((comp) => (
            <article
              key={comp.competitor}
              className="rounded-2xl border border-[#E8E8EC] bg-white p-6 shadow-sm sm:p-7"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9393A5]">
                    Without Metris
                  </p>
                  <h3 className="mt-1 text-sm font-semibold text-[#0D0D0D]">
                    {comp.competitor}
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-sm text-[#6B6B80]">
                    {comp.pain.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-[3px] text-[#EF4444]">×</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#22C55E]">
                    Switch to
                  </p>
                  <h3 className="mt-1 text-sm font-semibold text-[#0D0D0D]">
                    {comp.withMetris}
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-sm text-[#4A4A5A]">
                    {comp.benefits.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-[3px] text-[#22C55E]">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

