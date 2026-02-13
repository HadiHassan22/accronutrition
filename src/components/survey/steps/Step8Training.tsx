import { type StepProps } from "../types";

const trainingTypeOptions = ["Cardio", "Lifting", "Other"];

const intensityLevels = [
  {
    value: "light",
    label: "Light",
    desc: "Easy effort, can hold conversation",
  },
  {
    value: "moderate",
    label: "Moderate",
    desc: "Somewhat hard, breathing heavier",
  },
  {
    value: "high",
    label: "High",
    desc: "Hard effort, limited conversation",
  },
  {
    value: "very-high",
    label: "Very high",
    desc: "Maximum effort, short bursts",
  },
];

export default function Step8Training({
  data,
  updateField,
  errors,
}: StepProps) {
  const toggleTrainingType = (item: string) => {
    const updated = data.trainingTypes.includes(item)
      ? data.trainingTypes.filter((t) => t !== item)
      : [...data.trainingTypes, item];
    updateField("trainingTypes", updated);
  };

  const isTraining =
    data.trainingStatus && data.trainingStatus !== "not-training";

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Training</h2>
        <p className="text-gray-500 mt-1">
          Tell us about your exercise routine so we can match your nutrition.
        </p>
      </div>

      {/* Training status */}
      <div>
        <label className="form-label">
          Training status <span className="form-required">*</span>
        </label>
        <div className="grid grid-cols-2 gap-3 mt-2">
          {[
            { value: "not-training", label: "Not training" },
            { value: "beginner", label: "Beginner" },
            { value: "intermediate", label: "Intermediate" },
            { value: "advanced", label: "Advanced" },
          ].map((opt) => (
            <label
              key={opt.value}
              className={`option-card ${
                data.trainingStatus === opt.value
                  ? "option-card-selected"
                  : "option-card-default"
              }`}
            >
              <input
                type="radio"
                name="trainingStatus"
                value={opt.value}
                checked={data.trainingStatus === opt.value}
                onChange={(e) => updateField("trainingStatus", e.target.value)}
                className="sr-only"
              />
              {opt.label}
            </label>
          ))}
        </div>
        {errors.trainingStatus && (
          <p className="form-error">{errors.trainingStatus}</p>
        )}
      </div>

      {isTraining && (
        <>
          {/* Training types */}
          <div>
            <label className="form-label">
              Training types <span className="form-required">*</span>
            </label>
            <div className="grid grid-cols-3 gap-3 mt-2">
              {trainingTypeOptions.map((item) => {
                const isSelected = data.trainingTypes.includes(item);
                return (
                  <label
                    key={item}
                    className={`option-card ${
                      isSelected
                        ? "option-card-selected"
                        : "option-card-default"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleTrainingType(item)}
                      className="sr-only"
                    />
                    {item}
                  </label>
                );
              })}
            </div>
            {errors.trainingTypes && (
              <p className="form-error">{errors.trainingTypes}</p>
            )}
          </div>

          {data.trainingTypes.includes("Other") && (
            <div>
              <label className="form-label">
                Other training <span className="form-required">*</span>
              </label>
              <input
                type="text"
                value={data.trainingOther}
                onChange={(e) => updateField("trainingOther", e.target.value)}
                placeholder="e.g., Yoga, Swimming, HIIT..."
                className={`form-input ${
                  errors.trainingOther ? "form-input-error" : ""
                }`}
              />
              {errors.trainingOther && (
                <p className="form-error">{errors.trainingOther}</p>
              )}
            </div>
          )}

          {/* Training frequency */}
          <div>
            <label className="form-label">
              Training frequency (days/week){" "}
              <span className="form-required">*</span>
            </label>
            <div className="grid grid-cols-7 gap-2 mt-2">
              {["1", "2", "3", "4", "5", "6", "7"].map((val) => (
                <label
                  key={val}
                  className={`option-card ${
                    data.trainingFrequency === val
                      ? "option-card-selected"
                      : "option-card-default"
                  }`}
                >
                  <input
                    type="radio"
                    name="trainingFrequency"
                    value={val}
                    checked={data.trainingFrequency === val}
                    onChange={(e) =>
                      updateField("trainingFrequency", e.target.value)
                    }
                    className="sr-only"
                  />
                  {val}
                </label>
              ))}
            </div>
            {errors.trainingFrequency && (
              <p className="form-error">{errors.trainingFrequency}</p>
            )}
          </div>

          {/* Training intensity */}
          <div>
            <label className="form-label">
              Training intensity <span className="form-required">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3 mt-2">
              {intensityLevels.map((level) => (
                <label
                  key={level.value}
                  className={`option-card !flex-col !items-start !text-left ${
                    data.trainingIntensity === level.value
                      ? "option-card-selected"
                      : "option-card-default"
                  }`}
                >
                  <input
                    type="radio"
                    name="trainingIntensity"
                    value={level.value}
                    checked={data.trainingIntensity === level.value}
                    onChange={(e) =>
                      updateField("trainingIntensity", e.target.value)
                    }
                    className="sr-only"
                  />
                  <span className="font-semibold">{level.label}</span>
                  <span className="text-xs opacity-70 mt-0.5">
                    {level.desc}
                  </span>
                </label>
              ))}
            </div>
            {errors.trainingIntensity && (
              <p className="form-error">{errors.trainingIntensity}</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
