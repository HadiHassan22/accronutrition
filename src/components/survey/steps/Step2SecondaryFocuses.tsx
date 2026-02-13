import { type StepProps } from "../types";

const focusOptions = [
  "Better performance",
  "Reduce sugar cravings",
  "Hormonal health",
  "Gut health",
  "Joint health",
  "Efficient meal prepping",
  "Other",
];

export default function Step2SecondaryFocuses({
  data,
  updateField,
  errors,
}: StepProps) {
  const toggleFocus = (focus: string) => {
    const updated = data.secondaryFocuses.includes(focus)
      ? data.secondaryFocuses.filter((f) => f !== focus)
      : [...data.secondaryFocuses, focus];
    updateField("secondaryFocuses", updated);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Secondary Focuses</h2>
        <p className="text-gray-500 mt-1">
          What else would you like to improve? Select all that apply.
        </p>
      </div>

      <div>
        <label className="form-label">What would you like to improve?</label>
        <div className="grid grid-cols-2 gap-3 mt-2">
          {focusOptions.map((focus) => {
            const isSelected = data.secondaryFocuses.includes(focus);
            return (
              <label
                key={focus}
                className={`option-card ${
                  isSelected ? "option-card-selected" : "option-card-default"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => toggleFocus(focus)}
                  className="sr-only"
                />
                {focus}
              </label>
            );
          })}
        </div>
      </div>

      {data.secondaryFocuses.includes("Other") && (
        <div>
          <label className="form-label">
            Other Focus <span className="form-required">*</span>
          </label>
          <input
            type="text"
            value={data.otherFocus}
            onChange={(e) => updateField("otherFocus", e.target.value)}
            placeholder="Describe your other focus..."
            className={`form-input ${
              errors.otherFocus ? "form-input-error" : ""
            }`}
          />
          {errors.otherFocus && (
            <p className="form-error">{errors.otherFocus}</p>
          )}
        </div>
      )}
    </div>
  );
}
