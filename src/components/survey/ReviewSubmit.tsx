import { ArrowLeft, ArrowRight, Pencil } from "lucide-react";
import { type SurveyData } from "./types";

interface ReviewSubmitProps {
  data: SurveyData;
  onEdit: (step: number) => void;
  onSubmit: () => void;
}

function displayValue(val: string | string[]): string {
  if (Array.isArray(val)) {
    return val.length > 0 ? val.join(", ") : "—";
  }
  return val ? val.replace(/-/g, " ") : "—";
}

function displayYesNo(val: string): string {
  if (val === "yes") return "Yes";
  if (val === "no") return "No";
  return "—";
}

const sectionLabels = [
  "Identity & Goals",
  "Secondary Focuses",
  "Allergies & Digestion",
  "Diet Style & Preferences",
  "Meals & Hydration",
  "Constraints & Kitchen",
  "Lifestyle & Sleep",
  "Training",
];

export default function ReviewSubmit({
  data,
  onEdit,
  onSubmit,
}: ReviewSubmitProps) {
  const sections: { fields: [string, string][] }[] = [
    {
      fields: [
        ["Full Name", data.fullName],
        ["Email", data.email],
        ["Age", `${data.age} years`],
        ["Sex", displayValue(data.sex)],
        ["Height", `${data.height} cm`],
        ["Weight", `${data.weight} kg`],
        ["Primary Goal", displayValue(data.primaryGoal)],
      ],
    },
    {
      fields: [
        ["Focuses", displayValue(data.secondaryFocuses)],
        ...(data.secondaryFocuses.includes("Other")
          ? ([["Other Focus", data.otherFocus]] as [string, string][])
          : []),
      ],
    },
    {
      fields: [
        ["Food Allergies", displayYesNo(data.hasAllergies)],
        ...(data.hasAllergies === "yes"
          ? ([
              ["Allergies", displayValue(data.allergies)],
              ...(data.allergies.includes("Other")
                ? [["Other Allergies", data.allergiesOther]]
                : []),
            ] as [string, string][])
          : []),
        ["Digestive Symptoms", displayYesNo(data.hasDigestiveSymptoms)],
        ...(data.hasDigestiveSymptoms === "yes"
          ? ([
              ["Symptoms", displayValue(data.digestiveSymptoms)],
              ...(data.digestiveSymptoms.includes("Other")
                ? [["Other Symptoms", data.digestiveSymptomsOther]]
                : []),
            ] as [string, string][])
          : []),
      ],
    },
    {
      fields: [
        ["Diet Style", displayValue(data.dietStyle)],
        ["Foods to Exclude", displayYesNo(data.hasDislikes)],
        ...(data.hasDislikes === "yes"
          ? ([
              ["Dislikes", displayValue(data.dislikes)],
              ...(data.dislikes.includes("Other")
                ? [["Other Dislikes", data.dislikesOther]]
                : []),
            ] as [string, string][])
          : []),
        ["Open to Cuisines", displayValue(data.openToCuisines)],
        ["Open to Whey", displayYesNo(data.openToWhey)],
      ],
    },
    {
      fields: [
        ["Meals/Day", displayValue(data.mealsPerDay)],
        ["Snacks/Day", displayValue(data.snacksPerDay)],
        ["Daily Water", displayValue(data.dailyWater)],
        ["Beverages", displayValue(data.beverages)],
        ...(data.beverages.includes("Other")
          ? ([["Other Beverages", data.beveragesOther]] as [string, string][])
          : []),
      ],
    },
    {
      fields: [
        ["Biggest Struggle", displayValue(data.biggestStruggle)],
        ["Cooking Effort", displayValue(data.cookingEffort)],
        ["Time to Cook", displayValue(data.timeToCook)],
        ["Budget", displayValue(data.budgetSensitivity)],
        ["Access to Food", displayValue(data.accessToFood)],
      ],
    },
    {
      fields: [
        ["Daily Activity", displayValue(data.dailyActivity)],
        ["Sleep Duration", displayValue(data.sleepDuration)],
        ["Steps/Day", displayValue(data.stepsPerDay)],
      ],
    },
    {
      fields: [
        ["Training Status", displayValue(data.trainingStatus)],
        ...(data.trainingStatus && data.trainingStatus !== "not-training"
          ? ([
              ["Training Types", displayValue(data.trainingTypes)],
              ...(data.trainingTypes.includes("Other")
                ? [["Other Training", data.trainingOther]]
                : []),
              ["Frequency", `${data.trainingFrequency} days/week`],
              ["Intensity", displayValue(data.trainingIntensity)],
            ] as [string, string][])
          : []),
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-stone-900">
          Review Your Answers
        </h2>
        <p className="text-stone-500 mt-1">
          Please review your responses before submitting.
        </p>
      </div>

      <div className="space-y-4">
        {sections.map((section, index) => (
          <div
            key={index}
            className="border border-stone-100 rounded-xl overflow-hidden"
          >
            <div className="flex items-center justify-between bg-cream px-5 py-3">
              <h3 className="font-semibold text-stone-800 text-sm">
                {sectionLabels[index]}
              </h3>
              <button
                onClick={() => onEdit(index)}
                className="flex items-center gap-1.5 text-sage-600 hover:text-sage-700 text-sm font-medium transition-colors"
              >
                <Pencil size={14} />
                Edit
              </button>
            </div>
            <div className="px-5 py-3 divide-y divide-stone-50">
              {section.fields.map(([label, value], i) => (
                <div key={i} className="flex items-start justify-between py-2">
                  <span className="text-sm text-stone-500">{label}</span>
                  <span className="text-sm font-medium text-stone-800 text-right max-w-[60%] capitalize">
                    {value || "—"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-6 border-t border-stone-100">
        <button
          onClick={() => onEdit(7)}
          className="flex items-center gap-2 text-stone-500 hover:text-stone-800 font-medium transition-colors"
        >
          <ArrowLeft size={18} />
          Back
        </button>
        <button
          onClick={onSubmit}
          className="flex items-center gap-2 bg-sage-600 hover:bg-sage-700 text-white px-8 py-3 rounded-full font-semibold transition-all hover:shadow-md"
        >
          Confirm &amp; Submit
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
