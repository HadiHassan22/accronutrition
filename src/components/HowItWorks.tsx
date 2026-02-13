import { ClipboardList, Sparkles, RefreshCcw } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Take the Survey",
    description:
      "Answer 8 quick questions about your goals, diet, lifestyle, and training. It takes under 5 minutes.",
  },
  {
    icon: Sparkles,
    step: "02",
    title: "Get Your Plan",
    description:
      "We generate a personalized meal plan complete with macros, meals, and a ready-to-use grocery list.",
  },
  {
    icon: RefreshCcw,
    step: "03",
    title: "Stay on Track",
    description:
      "Your plan refreshes monthly, adjusting to your progress and evolving goals. No cookie-cutter templates.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sage-600 font-medium mb-3 tracking-wide text-sm uppercase">
            Simple process
          </p>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-stone-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-stone-500 max-w-2xl mx-auto">
            Three simple steps to a nutrition plan that actually fits your life.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map(({ icon: Icon, step, title, description }) => (
            <div key={step} className="relative group">
              <div className="bg-cream rounded-2xl p-8 h-full transition-all duration-300 group-hover:shadow-lg group-hover:shadow-sage-100/50">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 bg-sage-100 rounded-xl flex items-center justify-center group-hover:bg-sage-200 transition-colors">
                    <Icon size={22} className="text-sage-700" />
                  </div>
                  <span className="text-sm font-bold text-sage-600 tracking-wider">
                    {step}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-3">
                  {title}
                </h3>
                <p className="text-stone-500 leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
