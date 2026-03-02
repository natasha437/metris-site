import Link from "next/link";

export default function HeroV2() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="mx-auto inline-flex items-center rounded-full border border-[#E8E8EC] bg-[#F4F4F6] px-3 py-1 text-xs font-medium tracking-[0.08em] text-[#4A4A5A]">
          AI-native OS for renewables
        </p>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-[#0D0D0D] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
          The Future of Renewables is Here
        </h1>
        <p className="mt-4 text-base text-[#4A4A5A] sm:mt-5 sm:text-lg sm:leading-relaxed">
          Metris is the AI-native operating system for renewable owners and operators.
          Integrate your energy data, design powerful workflows and deploy AI.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="https://calendly.com/natashaljones-book/"
            className="rounded-lg bg-[#6C5CE7] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#5A4FCF]"
          >
            Book a Call
          </Link>
          <Link
            href="#platform-intelligence"
            className="rounded-lg border border-[#E8E8EC] px-5 py-2.5 text-sm font-medium text-[#0D0D0D] hover:bg-[#F4F4F6]"
          >
            Explore MetrisAI
          </Link>
        </div>
      </div>
    </section>
  );
}

