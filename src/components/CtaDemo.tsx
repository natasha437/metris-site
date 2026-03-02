import Link from "next/link";

export default function CtaDemo() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="mx-auto max-w-5xl rounded-2xl bg-neutral-900 px-6 py-16 text-center sm:px-16 sm:py-20"
          id="demo"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            See a live product demo of Metris
          </h2>
          <p className="mt-4 text-lg text-neutral-300">
            See why fast-growing IPPs and O&Ms are switching to Metris, the AI-native
            Operating System.
          </p>
          <Link
            href="https://calendly.com/natashaljones-book/"
            className="mt-8 inline-block rounded-[8px] bg-emerald-500 px-6 py-3 text-base font-medium text-white hover:bg-emerald-400"
          >
            Book A Call
          </Link>
        </div>
      </div>
    </section>
  );
}
