import Image from "next/image";
import { Award, BookOpen } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Trainer image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden">
              <Image
                src="/trainer.jpeg"
                alt="Accro Nutrition founder — licensed nutritionist and powerlifting world champion"
                fill
                className="object-cover rounded-3xl"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 sm:right-4 bg-white rounded-2xl shadow-lg p-4 flex items-center gap-3 border border-stone-100">
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                <Award size={20} className="text-amber-600" />
              </div>
              <div>
                <div className="text-sm font-bold text-stone-800">
                  World Champion
                </div>
                <div className="text-xs text-stone-500">Powerlifting</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-sage-600 font-medium mb-3 tracking-wide text-sm uppercase">
              The person behind the plan
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-stone-900 mb-6">
              Built by Someone
              <br />
              Who Gets It
            </h2>
            <p className="text-stone-500 leading-relaxed mb-6">
              Accro Nutrition was founded by a licensed nutritionist and
              powerlifting world champion who understands that nutrition
              isn&apos;t one-size-fits-all. With years of clinical training and
              competitive experience, every plan is grounded in evidence — not
              trends.
            </p>
            <p className="text-stone-500 leading-relaxed mb-8">
              The philosophy is simple: structure beats willpower. When your
              meals are planned around your life, your goals become achievable.
              No fad diets, no restriction — just smart, sustainable nutrition.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-stone-100">
                <BookOpen
                  size={20}
                  className="text-sage-600 mt-0.5 flex-shrink-0"
                />
                <div>
                  <div className="font-semibold text-stone-800 text-sm">
                    Licensed Nutritionist
                  </div>
                  <div className="text-xs text-stone-500">
                    Clinically trained &amp; certified
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-stone-100">
                <Award
                  size={20}
                  className="text-sage-600 mt-0.5 flex-shrink-0"
                />
                <div>
                  <div className="font-semibold text-stone-800 text-sm">
                    World Champion
                  </div>
                  <div className="text-xs text-stone-500">
                    Competitive powerlifter
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
