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
      "Our platform uses Machine Learning to spot underperformance issues before they cost you",
  },
  {
    title: "Fix Faults Faster",
    description:
      "Our AI Assistant is always-on and can handle complex, multi-stakeholder scheduling.",
  },
  {
    title: "Never miss a deadline",
    description:
      "Upload 100s of project documents. Volta AI extracts key terms, obligations and deadlines and turns them into structured workflows and tasks.",
  },
  {
    title: "Go from data to Done...",
    description:
      "Automate work without losing control. Move from document to data to done in a single flow.",
  },
];

export default function PlatformIntelligenceV2() {
  return (
    <section
      id="platform-intelligence"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#0D0D0D] sm:text-4xl">
            AI-native Operations
          </h2>
          <p className="mt-4 text-base text-[#6B6B80] sm:text-lg">
            Work with a co-pilot you can trust to analyse your data, identify issues and
            schedule call-outs
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item) => (
            <article
              key={item.title}
              className="flex h-full flex-col rounded-2xl border border-[#E8E8EC] bg-white p-5 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <h3 className="text-sm font-semibold text-[#0D0D0D]">{item.title}</h3>
              <p className="mt-2 text-sm text-[#6B6B80]">{item.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="#"
            className="inline-flex items-center text-sm font-medium text-[#6C5CE7]"
          >
            Explore MetrisAI
            <span className="ml-1 transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

