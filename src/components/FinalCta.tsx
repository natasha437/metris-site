import Link from "next/link";

export default function FinalCta() {
  return (
    <section className="bg-neutral-900 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Get one step closer to
            <br />
            simpler solar operations
          </h2>
          <p className="mt-4 text-lg text-neutral-300">
            One platform for data, billing, and reporting. Fewer spreadsheets, real-time
            visibility.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="https://calendly.com/natashaljones-book/"
              className="rounded-[8px] bg-emerald-500 px-6 py-3 text-base font-medium text-white hover:bg-emerald-400"
            >
              Book a Call
            </Link>
            <Link
              href="#"
              className="rounded-[8px] border border-neutral-500 px-6 py-3 text-base font-medium text-white hover:bg-neutral-800"
            >
              See it in action
            </Link>
          </div>
          <div className="mt-12">
            <p className="text-sm text-neutral-400">Stay updated on Metris</p>
            <form className="mt-3 flex max-w-md flex-wrap gap-2 mx-auto justify-center">
              <input
                type="email"
                placeholder="you@company.com"
                className="min-w-[200px] rounded-full border border-neutral-600 bg-neutral-800 px-4 py-2.5 text-white placeholder:text-neutral-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
              <button
                type="submit"
                className="rounded-full bg-white px-4 py-2.5 text-sm font-medium text-neutral-900 hover:bg-neutral-200"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
