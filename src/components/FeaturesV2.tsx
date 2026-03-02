import Link from "next/link";

const features = [
  {
    title: "Metris AI",
    description: "your team’s superpower",
  },
  {
    title: "Energy Resource Management",
    description: "the system of record for all asset data",
  },
  {
    title: "Get Paid Faster",
    description: "Best-in-class FiT, PAP and CfD billing",
  },
  {
    title: "Workflow Builder",
    description: "Build the perfect automation for every task",
  },
  {
    title: "Smart Documents",
    description: "Turn paperwork into actionable data with AI",
  },
  {
    title: "BESS ready",
    description: "integrate BESS into one smart system",
  },
  {
    title: "Multi-entity & global ready",
    description: "Bring every project into one place",
  },
  {
    title: "O&M Hub",
    description: "Alarms, tickets and automation working together",
  },
];

export default function FeaturesV2() {
  return (
    <section className="bg-[#F7F7F8] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#0D0D0D] sm:text-4xl">
            Work smarter, not harder with Metris
          </h2>
          <p className="mt-4 text-base text-[#6B6B80] sm:text-lg">
            Everything you need to run your renewable portfolio at scale
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group flex flex-col justify-between rounded-2xl border border-[#E8E8EC] bg-white p-5 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div>
                <h3 className="text-base font-semibold text-[#0D0D0D]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-[#6B6B80]">{feature.description}</p>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-[#9393A5]">
                <span>Product capability</span>
                <Link
                  href="#"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6C5CE7]"
                >
                  Learn more
                  <span className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

