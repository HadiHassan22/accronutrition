import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-28 pb-20 lg:pt-40 lg:pb-32 bg-cream overflow-hidden">
      {/* Soft organic background shapes */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-sage-100/60 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] bg-sage-50/80 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-sand/40 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          {/* Tagline */}
          <p className="text-sage-600 font-medium mb-5 tracking-wide text-sm uppercase">
            Personalized nutrition plans
          </p>

          {/* Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-stone-900 leading-[1.15] mb-6">
            Eat well, feel great —
            <br />
            <span className="text-sage-600">built around your life</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-stone-500 max-w-xl mx-auto mb-10 leading-relaxed">
            Custom meal plans, macros, and grocery lists crafted by a licensed
            nutritionist. Refreshed monthly as your goals evolve.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-10">
            <Link
              href="/survey"
              className="group bg-sage-600 hover:bg-sage-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all hover:shadow-xl hover:shadow-sage-600/20 flex items-center gap-2"
            >
              Build my plan
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <span className="text-stone-400 text-sm">
              Starting at{" "}
              <span className="text-stone-700 font-semibold text-base">
                $14.99
              </span>
              /month
            </span>
          </div>

          {/* Trust line */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-stone-400">
            <span>Cancel anytime</span>
            <span className="hidden sm:inline w-1 h-1 rounded-full bg-stone-300" />
            <span>Licensed nutritionist</span>
            <span className="hidden sm:inline w-1 h-1 rounded-full bg-stone-300" />
            <span>Monthly refreshes</span>
          </div>
        </div>
      </div>
    </section>
  );
}
