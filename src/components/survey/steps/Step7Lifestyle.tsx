import { type StepProps } from "../types";

export default function Step7Lifestyle({
  data,
  updateField,
  errors,
}: StepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Lifestyle, Activity &amp; Sleep
        </h2>
        <p className="text-gray-500 mt-1">
          Your daily activity and rest help us calibrate your plan.
        </p>
      </div>

      {/* Daily activity */}
      <div>
        <label className="form-label">
          Daily activity (occupation) <span className="form-required">*</span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2">
          {[
            { value: "sedentary", label: "Mostly seated (8h+)" },
            { value: "moderate", label: "Moderate" },
            { value: "active", label: "Active" },
          ].map((opt) => (
            <label
              key={opt.value}
              className={`option-card ${
                data.dailyActivity === opt.value
                  ? "option-card-selected"
                  : "option-card-default"
              }`}
            >
              <input
                type="radio"
                name="dailyActivity"
                value={opt.value}
                checked={data.dailyActivity === opt.value}
                onChange={(e) => updateField("dailyActivity", e.target.value)}
                className="sr-only"
              />
              {opt.label}
            </label>
          ))}
        </div>
        {errors.dailyActivity && (
          <p className="form-error">{errors.dailyActivity}</p>
        )}
      </div>

      {/* Sleep duration */}
      <div>
        <label className="form-label">
          Sleep duration <span className="form-required">*</span>
        </label>
        <div className="grid grid-cols-3 gap-3 mt-2">
          {[
            { value: "<6h", label: "< 6 hours" },
            { value: "7-8h", label: "7–8 hours" },
            { value: ">8h", label: "> 8 hours" },
          ].map((opt) => (
            <label
              key={opt.value}
              className={`option-card ${
                data.sleepDuration === opt.value
                  ? "option-card-selected"
                  : "option-card-default"
              }`}
            >
              <input
                type="radio"
                name="sleepDuration"
                value={opt.value}
                checked={data.sleepDuration === opt.value}
                onChange={(e) => updateField("sleepDuration", e.target.value)}
                className="sr-only"
              />
              {opt.label}
            </label>
          ))}
        </div>
        {errors.sleepDuration && (
          <p className="form-error">{errors.sleepDuration}</p>
        )}
      </div>

      {/* Steps per day */}
      <div>
        <label className="form-label">
          Steps per day <span className="form-required">*</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2">
          {[
            { value: "<5k", label: "< 5,000" },
            { value: "5-7k", label: "5,000–7,000" },
            { value: "8-12k", label: "8,000–12,000" },
            { value: "12k+", label: "12,000+" },
          ].map((opt) => (
            <label
              key={opt.value}
              className={`option-card ${
                data.stepsPerDay === opt.value
                  ? "option-card-selected"
                  : "option-card-default"
              }`}
            >
              <input
                type="radio"
                name="stepsPerDay"
                value={opt.value}
                checked={data.stepsPerDay === opt.value}
                onChange={(e) => updateField("stepsPerDay", e.target.value)}
                className="sr-only"
              />
              {opt.label}
            </label>
          ))}
        </div>
        {errors.stepsPerDay && (
          <p className="form-error">{errors.stepsPerDay}</p>
        )}
      </div>
    </div>
  );
}
