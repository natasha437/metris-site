import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-neutral-950 text-white">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/hero-background.png"
          alt="Metris workspace"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-950/90 via-neutral-950/70 to-neutral-900/40" />
      </div>

      <div className="relative mx-auto flex min-h-[320px] max-w-7xl items-center px-4 py-20 sm:min-h-[400px] sm:px-6 sm:py-28 lg:min-h-[480px] lg:px-8 lg:py-32">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            The Future of Renewables is Here
          </h1>
          <p className="mt-6 text-lg leading-8 text-neutral-200">
            Metris is the AI-native operating system for renewable owners and operators.
            Integrate your energy data, design powerful workflows and deploy AI.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="https://calendly.com/natashaljones-book/"
              className="rounded-[8px] bg-emerald-500 px-6 py-3 text-base font-medium text-white hover:bg-emerald-400"
            >
              Book a Call
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
