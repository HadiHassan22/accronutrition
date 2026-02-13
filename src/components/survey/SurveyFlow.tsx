"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import ProgressBar from "./ProgressBar";
import { type SurveyData, initialSurveyData, validateStep } from "./types";
import Step1Identity from "./steps/Step1Identity";
import Step2SecondaryFocuses from "./steps/Step2SecondaryFocuses";
import Step3Allergies from "./steps/Step3Allergies";
import Step4DietStyle from "./steps/Step4DietStyle";
import Step5Meals from "./steps/Step5Meals";
import Step6Constraints from "./steps/Step6Constraints";
import Step7Lifestyle from "./steps/Step7Lifestyle";
import Step8Training from "./steps/Step8Training";
import ReviewSubmit from "./ReviewSubmit";

const TOTAL_STEPS = 8;

export default function SurveyFlow() {
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState<SurveyData>(initialSurveyData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const updateField = <K extends keyof SurveyData>(
    field: K,
    value: SurveyData[K],
  ) => {
    setData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as string]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as string];
        return next;
      });
    }
  };

  const handleNext = () => {
    const stepErrors = validateStep(currentStep, data);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setCurrentStep((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    setErrors({});
    setCurrentStep((prev) => prev - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleEdit = (step: number) => {
    setCurrentStep(step);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Success screen
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-8 lg:p-12 max-w-lg w-full text-center">
          <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={32} className="text-sage-600" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-stone-900 mb-3">
            Survey Submitted!
          </h2>
          <p className="text-stone-500 mb-8">
            Thank you,{" "}
            <strong className="text-stone-700">{data.fullName}</strong>! Your
            personalized nutrition plan is being generated and will be sent to{" "}
            <strong className="text-stone-700">{data.email}</strong>.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-sage-600 hover:bg-sage-700 text-white px-6 py-3 rounded-full font-semibold transition-all"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const isReview = currentStep >= TOTAL_STEPS;

  const stepComponents = [
    <Step1Identity
      key="s1"
      data={data}
      updateField={updateField}
      errors={errors}
    />,
    <Step2SecondaryFocuses
      key="s2"
      data={data}
      updateField={updateField}
      errors={errors}
    />,
    <Step3Allergies
      key="s3"
      data={data}
      updateField={updateField}
      errors={errors}
    />,
    <Step4DietStyle
      key="s4"
      data={data}
      updateField={updateField}
      errors={errors}
    />,
    <Step5Meals
      key="s5"
      data={data}
      updateField={updateField}
      errors={errors}
    />,
    <Step6Constraints
      key="s6"
      data={data}
      updateField={updateField}
      errors={errors}
    />,
    <Step7Lifestyle
      key="s7"
      data={data}
      updateField={updateField}
      errors={errors}
    />,
    <Step8Training
      key="s8"
      data={data}
      updateField={updateField}
      errors={errors}
    />,
  ];

  return (
    <div className="min-h-screen bg-cream">
      {/* Header / Breadcrumb */}
      <div className="bg-white border-b border-stone-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center gap-2 text-sm text-stone-500">
            <Link
              href="/"
              className="text-sage-600 hover:text-sage-700 font-medium"
            >
              Accro Nutrition
            </Link>
            <ChevronRight size={14} />
            <span className={!isReview ? "text-stone-800 font-medium" : ""}>
              Survey
            </span>
            {isReview && (
              <>
                <ChevronRight size={14} />
                <span className="text-stone-800 font-medium">Review</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <ProgressBar currentStep={currentStep} totalSteps={TOTAL_STEPS} />

        <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6 lg:p-8">
          {isReview ? (
            <ReviewSubmit
              data={data}
              onEdit={handleEdit}
              onSubmit={handleSubmit}
            />
          ) : (
            <>
              {stepComponents[currentStep]}

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-stone-100">
                {currentStep > 0 ? (
                  <button
                    onClick={handleBack}
                    className="flex items-center gap-2 text-stone-500 hover:text-stone-800 font-medium transition-colors"
                  >
                    <ArrowLeft size={18} />
                    Back
                  </button>
                ) : (
                  <Link
                    href="/"
                    className="flex items-center gap-2 text-stone-500 hover:text-stone-800 font-medium transition-colors"
                  >
                    <ArrowLeft size={18} />
                    Home
                  </Link>
                )}
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 bg-sage-600 hover:bg-sage-700 text-white px-6 py-2.5 rounded-full font-semibold transition-all hover:shadow-md"
                >
                  {currentStep === TOTAL_STEPS - 1 ? "Review" : "Next"}
                  <ArrowRight size={18} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
