import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";

const features = [
  "Personalized meal plan",
  "Custom macro targets",
  "Weekly grocery list",
  "Monthly plan refresh",
  "PDF delivered to your inbox",
  "Adjusts to your progress",
  "Allergy & preference aware",
  "Cancel anytime by email",
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sage-600 font-medium mb-3 tracking-wide text-sm uppercase">
            One simple plan
          </p>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-stone-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-stone-500">
            Everything included. No hidden fees.
          </p>
        </div>

        <div className="max-w-md mx-auto">
          <div className="relative bg-cream rounded-3xl p-8 lg:p-10 border-2 border-sage-200 overflow-hidden">
            {/* Subtle decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-sage-100/40 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl pointer-events-none" />

            <div className="relative">
              <div className="text-sm font-medium text-sage-600 mb-2">
                Monthly Plan
              </div>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="font-serif text-5xl font-bold text-stone-900">
                  $14.99
                </span>
                <span className="text-stone-500">/month</span>
              </div>
              <p className="text-stone-500 text-sm mb-8">
                Billed monthly via Stripe. Cancel anytime.
              </p>

              <div className="space-y-3 mb-8">
                {features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-sage-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check size={12} className="text-sage-600" />
                    </div>
                    <span className="text-sm text-stone-600">{feature}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/survey"
                className="group w-full bg-sage-600 hover:bg-sage-700 text-white py-4 rounded-full font-semibold transition-all hover:shadow-lg hover:shadow-sage-600/20 flex items-center justify-center gap-2"
              >
                Build My Plan
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
