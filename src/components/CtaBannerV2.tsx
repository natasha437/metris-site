import Link from "next/link";

export default function CtaBannerV2() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[20px] bg-[#1E1B4B] px-8 py-10 text-center sm:px-12 sm:py-14">
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            See a live product demo of Metris
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[rgba(255,255,255,0.75)] sm:text-base">
            See why fast-growing IPPs and O&Ms are switching to Metris, the AI-native
            Operating System.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="https://calendly.com/natashaljones-book/"
              className="rounded-lg bg-white px-6 py-2.5 text-sm font-medium text-[#0D0D0D] shadow-sm hover:bg-[#F4F4F6]"
            >
              Book A Call
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

