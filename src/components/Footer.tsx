import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer>
      {/* Final CTA banner */}
      <section className="bg-sage-700 py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl lg:text-3xl font-bold text-white mb-4">
            Ready to eat with a plan?
          </h2>
          <p className="text-sage-200 mb-8 max-w-xl mx-auto">
            Take a 5-minute survey and get a personalized nutrition plan
            delivered to your inbox — backed by science, not trends.
          </p>
          <Link
            href="/survey"
            className="group inline-flex items-center gap-2 bg-white text-sage-700 px-8 py-4 rounded-full text-lg font-semibold transition-all hover:shadow-xl hover:bg-cream"
          >
            Build My Plan — $14.99/mo
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </section>

      {/* Footer proper */}
      <div className="bg-sage-800 text-sage-300 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <Link
                href="/"
                className="font-serif text-xl font-bold text-white tracking-tight"
              >
                Accro<span className="text-sage-300">Nutrition</span>
              </Link>
              <p className="text-sm mt-2 max-w-xs text-sage-400">
                Evidence-based personalized nutrition, designed for your goals
                and lifestyle.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm">
              <a
                href="#how-it-works"
                className="hover:text-white transition-colors"
              >
                How it Works
              </a>
              <a href="#about" className="hover:text-white transition-colors">
                About
              </a>
              <a href="#pricing" className="hover:text-white transition-colors">
                Pricing
              </a>
              <a href="#faq" className="hover:text-white transition-colors">
                FAQ
              </a>
            </div>
          </div>

          <div className="border-t border-sage-700 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-sage-400">
            <p>
              &copy; {new Date().getFullYear()} Accro Nutrition. All rights
              reserved.
            </p>
            <p>Designed for general wellness. Not medical advice.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
