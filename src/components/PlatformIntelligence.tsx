import Link from "next/link";

const capabilities = [
  {
    title: "Choose AI agent",
    description:
      "Start with the right context. Each agent is designed for a specific workflow, so answers and outcomes stay consistent with your processes.",
  },
  {
    title: "Ask anything",
    description:
      "Ask questions about your portfolio data and documentation in plain English and get answers you can trust.",
  },
  {
    title: "From reactive to proactive management",
    description:
      "Our platform uses Machine Learning to spot underperformance issues before they cost you.",
  },
  {
    title: "Fix Faults Faster",
    description:
      "Our AI Assistant is always-on and can handle complex, multi-stakeholder scheduling.",
  },
  {
    title: "Never miss a deadline",
    description:
      "Upload 100s of project documents. Metris AI extracts key terms, obligations and deadlines and turns them into structured workflows and tasks.",
  },
  {
    title: "Go from data to Done...",
    description:
      "Automate work without losing control. Move from document to data to done in a single flow.",
  },
];

export default function PlatformIntelligence() {
  return (
    <section className="bg-neutral-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            AI-native Operations
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Work with a co-pilot you can trust to analyse your data, identify issues and
            schedule call-outs
          </p>
        </div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-neutral-200 bg-white p-6"
            >
              <h3 className="font-semibold text-neutral-900">{item.title}</h3>
              <p className="mt-2 text-sm text-neutral-600">{item.description}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center">
          <Link
            href="#"
            className="inline-flex items-center text-base font-medium text-emerald-600 hover:text-emerald-700"
          >
            Explore MetrisAI
            <span className="ml-1">→</span>
          </Link>
        </p>
      </div>
    </section>
  );
}
