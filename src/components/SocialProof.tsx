import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah M.',
    role: 'Lost 12 lbs in 3 months',
    quote:
      "I finally have a plan that fits my vegetarian lifestyle and busy schedule. The grocery list alone saves me hours every week.",
    rating: 5,
  },
  {
    name: 'James R.',
    role: 'Lean bulk · Intermediate lifter',
    quote:
      "As someone who trains 5x a week, having macros dialed in specifically for my goals has been a game-changer. Highly recommend.",
    rating: 5,
  },
  {
    name: 'Priya K.',
    role: 'Maintenance · Gut health focus',
    quote:
      "The monthly refresh keeps things interesting and I've noticed a huge improvement in my digestion. Worth every penny.",
    rating: 5,
  },
]

export default function SocialProof() {
  return (
    <section className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Testimonials */}
        <div className="text-center mb-12">
          <p className="text-sage-600 font-medium mb-3 tracking-wide text-sm uppercase">
            Trusted by real people
          </p>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-stone-900 mb-4">
            Real People, Real Results
          </h2>
          <p className="text-lg text-stone-500">
            See what our members have to say.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map(({ name, role, quote, rating }) => (
            <div
              key={name}
              className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-shadow border border-stone-100"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <Quote size={24} className="text-sage-200 mb-3" />
              <p className="text-stone-600 leading-relaxed mb-6">{quote}</p>
              <div>
                <div className="font-semibold text-stone-800">{name}</div>
                <div className="text-sm text-stone-500">{role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
