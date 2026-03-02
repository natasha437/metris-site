import Image from "next/image";
import Link from "next/link";

const features = [
  {
    title: "Metris AI",
    description: "Your team's superpower",
    href: "#",
    image: "/features/metris-ai.png",
  },
  {
    title: "Energy Resource Management",
    description: "The system of record for all asset data",
    href: "#",
    image: "/features/energy-resource-management.png",
  },
  {
    title: "Get Paid Faster",
    description: "Best-in-class FiT, PAP and CfD billing",
    href: "#",
    image: "/features/get-paid-faster.png",
  },
  {
    title: "Workflow Builder",
    description: "Build the perfect automation for every task",
    href: "#",
    image: "/features/workflow-builder.png",
  },
  {
    title: "Smart Documents",
    description: "Turn paperwork into actionable data with AI",
    href: "#",
    image: "/features/smart-documents.png",
  },
  {
    title: "BESS ready",
    description: "Integrate BESS into one smart system",
    href: "#",
    image: "/features/bess-ready.png",
  },
  {
    title: "Multi-entity & global ready",
    description: "Bring every project into one place",
    href: "#",
    image: "/features/multi-entity-global-ready.png",
  },
  {
    title: "O&M Hub",
    description: "Alarms, tickets and automation working together",
    href: "#",
    image: "/features/om-hub.png",
  },
];

export default function Features() {
  return (
    <section className="bg-neutral-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            Work smarter, not harder with Metris
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Everything you need to run your renewable portfolio at scale
          </p>
        </div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Link
              key={feature.title}
              href={feature.href}
              className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-shadow hover:shadow-md"
            >
              <div className="relative h-40 w-full overflow-hidden">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover transition-transform duration-200 group-hover:scale-105"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-base font-semibold text-neutral-900 group-hover:text-emerald-600">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-neutral-600">{feature.description}</p>
                <span className="mt-3 inline-block text-sm font-medium text-emerald-600">
                  Learn more →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
