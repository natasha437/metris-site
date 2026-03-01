import Link from "next/link";
import { HeroImage } from "./HeroImage";

const logos = [
  "SolarEdge",
  "SMA",
  "Fronius",
  "Huawei",
  "Sungrow",
  "Xero",
  "Stripe",
  "SunSystems",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <HeroImage />
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl">
            The Future of Renewables is Here
          </h1>
          <p className="mt-6 text-lg leading-8 text-neutral-600">
            Metris is the AI-native operating system for renewable owners and operators.
            Integrate your energy data, design powerful workflows and deploy AI.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="https://calendly.com/natashaljones-book/"
              className="rounded-full bg-emerald-600 px-6 py-3 text-base font-medium text-white hover:bg-emerald-700"
            >
              Book a Call
            </Link>
            <Link
              href="#"
              className="rounded-full border border-neutral-300 bg-white px-6 py-3 text-base font-medium text-neutral-700 hover:bg-neutral-50"
            >
              Play video
            </Link>
          </div>
        </div>
        <p className="mt-16 text-center text-sm font-medium text-neutral-500">
          Trusted by asset managers and O&M providers
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {logos.map((name) => (
            <span
              key={name}
              className="text-lg font-medium text-neutral-400"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
