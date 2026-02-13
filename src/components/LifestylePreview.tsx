"use client";

import { useState } from "react";
import {
  UtensilsCrossed,
  BarChart3,
  ShoppingCart,
  CalendarClock,
  FileText,
  HeartPulse,
  X,
  Eye,
} from "lucide-react";

const features = [
  {
    icon: UtensilsCrossed,
    title: "Custom Meals",
    description:
      "Meals tailored to your diet style, allergies, and taste preferences.",
  },
  {
    icon: BarChart3,
    title: "Macro Breakdown",
    description:
      "Precise protein, carb, and fat targets aligned with your goals.",
  },
  {
    icon: ShoppingCart,
    title: "Grocery List",
    description:
      "A ready-to-use shopping list so you know exactly what to buy.",
  },
  {
    icon: CalendarClock,
    title: "Monthly Refresh",
    description:
      "Your plan evolves with you — updated every month automatically.",
  },
  {
    icon: FileText,
    title: "PDF Delivery",
    description: "Everything delivered as a clean PDF straight to your inbox.",
  },
  {
    icon: HeartPulse,
    title: "Health-First Approach",
    description:
      "Designed around your digestion, sleep, activity, and lifestyle.",
  },
];

const exampleMeals = {
  breakfast: {
    name: "Greek Yogurt Power Bowl",
    macros: { calories: 420, protein: 35, carbs: 48, fat: 12 },
    items: [
      "200g Greek yogurt (2% fat)",
      "40g rolled oats",
      "100g mixed berries",
      "15g honey",
      "10g chia seeds",
    ],
  },
  lunch: {
    name: "Grilled Chicken & Quinoa Salad",
    macros: { calories: 580, protein: 45, carbs: 52, fat: 18 },
    items: [
      "150g grilled chicken breast",
      "80g cooked quinoa",
      "Mixed greens, cucumber, cherry tomatoes",
      "30g feta cheese",
      "1 tbsp olive oil + lemon dressing",
    ],
  },
  dinner: {
    name: "Salmon with Sweet Potato & Broccoli",
    macros: { calories: 620, protein: 42, carbs: 55, fat: 22 },
    items: [
      "150g baked salmon fillet",
      "200g roasted sweet potato",
      "150g steamed broccoli",
      "1 tsp olive oil",
      "Herbs & spices",
    ],
  },
  snack: {
    name: "Protein Smoothie",
    macros: { calories: 280, protein: 28, carbs: 30, fat: 6 },
    items: [
      "1 scoop whey protein",
      "1 medium banana",
      "200ml almond milk",
      "1 tbsp peanut butter",
    ],
  },
};

export default function LifestylePreview() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sage-600 font-medium mb-3 tracking-wide text-sm uppercase">
              Your plan includes
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-stone-900 mb-4">
              What&apos;s Inside Your Plan
            </h2>
            <p className="text-lg text-stone-500 max-w-2xl mx-auto">
              Everything you need to eat well, feel great, and hit your goals —
              no guesswork.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group flex gap-4 p-6 rounded-2xl hover:bg-cream transition-colors"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-sage-100 rounded-xl flex items-center justify-center group-hover:bg-sage-200 transition-colors">
                  <Icon size={20} className="text-sage-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-stone-800 mb-1">{title}</h3>
                  <p className="text-sm text-stone-500 leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Example plan CTA */}
          <div className="text-center">
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center gap-2 text-sage-600 hover:text-sage-700 font-semibold transition-colors border-2 border-sage-200 hover:border-sage-300 rounded-full px-6 py-3"
            >
              <Eye size={18} />
              See an example plan
            </button>
          </div>
        </div>
      </section>

      {/* Example Plan Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="sticky top-0 bg-white border-b border-stone-100 px-6 py-4 flex items-center justify-between rounded-t-2xl">
              <div>
                <h3 className="text-lg font-serif font-bold text-stone-900">
                  Example Day Plan
                </h3>
                <p className="text-sm text-stone-500">
                  Fat loss · Omnivore · 3 meals + 1 snack
                </p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-stone-400 hover:text-stone-600 transition-colors p-1"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Daily totals */}
            <div className="px-6 py-4 bg-sage-50 border-b border-sage-100">
              <p className="text-xs font-semibold text-sage-700 mb-2 uppercase tracking-wider">
                Daily Totals
              </p>
              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: "Calories", value: "1,900" },
                  { label: "Protein", value: "150g" },
                  { label: "Carbs", value: "185g" },
                  { label: "Fat", value: "58g" },
                ].map(({ label, value }) => (
                  <div key={label} className="text-center">
                    <div className="text-lg font-bold text-sage-800">
                      {value}
                    </div>
                    <div className="text-xs text-sage-600">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Meals */}
            <div className="px-6 py-4 space-y-5">
              {Object.entries(exampleMeals).map(([key, meal]) => (
                <div
                  key={key}
                  className="border border-stone-100 rounded-xl p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-xs font-semibold text-sage-600 uppercase tracking-wider mb-0.5">
                        {key}
                      </p>
                      <p className="font-semibold text-stone-800">
                        {meal.name}
                      </p>
                    </div>
                    <div className="text-right text-xs text-stone-500">
                      <span className="font-semibold text-stone-700">
                        {meal.macros.calories}
                      </span>{" "}
                      cal
                    </div>
                  </div>
                  <ul className="space-y-1">
                    {meal.items.map((item, i) => (
                      <li
                        key={i}
                        className="text-sm text-stone-600 flex items-start gap-2"
                      >
                        <span className="text-sage-400 mt-1.5 text-[6px]">
                          ●
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-4 mt-3 pt-3 border-t border-stone-50 text-xs text-stone-500">
                    <span>
                      P:{" "}
                      <span className="font-medium text-stone-700">
                        {meal.macros.protein}g
                      </span>
                    </span>
                    <span>
                      C:{" "}
                      <span className="font-medium text-stone-700">
                        {meal.macros.carbs}g
                      </span>
                    </span>
                    <span>
                      F:{" "}
                      <span className="font-medium text-stone-700">
                        {meal.macros.fat}g
                      </span>
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Modal footer */}
            <div className="px-6 py-4 border-t border-stone-100 bg-cream rounded-b-2xl">
              <p className="text-xs text-stone-500 text-center">
                This is a sample plan. Your plan will be fully personalized to
                your goals, preferences, and dietary needs.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
