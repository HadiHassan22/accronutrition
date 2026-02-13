"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How is the plan delivered?",
    answer:
      "After completing the survey, your personalized nutrition plan is generated and delivered as a clean PDF straight to your email. Make sure to double-check your email address during the survey!",
  },
  {
    question: "Can I adjust or change my plan?",
    answer:
      "Absolutely. Your plan refreshes monthly based on your updated inputs. If your goals, preferences, or lifestyle change, simply update your survey responses and we'll generate a fresh plan.",
  },
  {
    question: "How does billing work?",
    answer:
      "Billing is handled securely through Stripe at $14.99/month. You'll be charged monthly from the date of your first plan generation. No hidden fees or surprise charges.",
  },
  {
    question: "How do I cancel?",
    answer:
      "You can cancel anytime by sending us an email. There are no cancellation fees or long-term commitments. Once cancelled, you'll retain access until the end of your current billing period.",
  },
  {
    question: "Is this suitable for medical conditions?",
    answer:
      "Accro Nutrition is designed for general wellness — fat loss, muscle gain, maintenance, and overall health improvement. It is not intended to treat, diagnose, or manage clinical conditions. Please consult your healthcare provider for medical dietary needs.",
  },
  {
    question: "What if I have food allergies?",
    answer:
      "Our survey includes detailed allergy and dietary preference questions. Your plan will exclude any allergens you flag and accommodate your diet style (omnivore, vegetarian, or vegan).",
  },
  {
    question: "How long does it take to get my plan?",
    answer:
      "Plans are generated shortly after you complete the survey. You'll receive your PDF via email typically within minutes.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 lg:py-32 bg-cream">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sage-600 font-medium mb-3 tracking-wide text-sm uppercase">
            Common questions
          </p>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-stone-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-stone-500">
            Everything you need to know about Accro Nutrition.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map(({ question, answer }, index) => (
            <div
              key={question}
              className="bg-white rounded-2xl overflow-hidden border border-stone-100"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-stone-50 transition-colors"
              >
                <span className="font-medium text-stone-800 pr-4">
                  {question}
                </span>
                <ChevronDown
                  size={20}
                  className={`text-stone-400 transition-transform duration-200 flex-shrink-0 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-200 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="px-5 pb-5 text-stone-500 leading-relaxed">
                  {answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
