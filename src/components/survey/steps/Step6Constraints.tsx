import { type StepProps } from "../types";

const struggleOptions = [
  "Consistency",
  "Emotional eating",
  "Time",
  "Knowledge",
  "Motivation",
];

export default function Step6Constraints({
  data,
  updateField,
  errors,
}: StepProps) {
  const toggleStruggle = (item: string) => {
    const updated = data.biggestStruggle.includes(item)
      ? data.biggestStruggle.filter((s) => s !== item)
      : [...data.biggestStruggle, item];
    updateField("biggestStruggle", updated);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Constraints &amp; Kitchen
        </h2>
        <p className="text-gray-500 mt-1">
          Let us know about your cooking setup and any constraints.
        </p>
      </div>

      {/* Biggest struggle (optional) */}
      <div>
        <label className="form-label">
          Current biggest struggle{" "}
          <span className="text-gray-400 text-xs font-normal">(optional)</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
          {struggleOptions.map((item) => {
            const isSelected = data.biggestStruggle.includes(item);
            return (
              <label
                key={item}
                className={`option-card ${
                  isSelected ? "option-card-selected" : "option-card-default"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => toggleStruggle(item)}
                  className="sr-only"
                />
                {item}
              </label>
            );
          })}
        </div>
      </div>

      {/* Cooking effort */}
      <div>
        <label className="form-label">
          Cooking effort <span className="form-required">*</span>
        </label>
        <div className="grid grid-cols-3 gap-3 mt-2">
          {["Minimal", "Basic", "Comfortable"].map((val) => (
            <label
              key={val}
              className={`option-card ${
                data.cookingEffort === val.toLowerCase()
                  ? "option-card-selected"
                  : "option-card-default"
              }`}
            >
              <input
                type="radio"
                name="cookingEffort"
                value={val.toLowerCase()}
                checked={data.cookingEffort === val.toLowerCase()}
                onChange={(e) => updateField("cookingEffort", e.target.value)}
                className="sr-only"
              />
              {val}
            </label>
          ))}
        </div>
        {errors.cookingEffort && (
          <p className="form-error">{errors.cookingEffort}</p>
        )}
      </div>

      {/* Time to cook */}
      <div>
        <label className="form-label">
          Time to cook <span className="form-required">*</span>
        </label>
        <div className="grid grid-cols-3 gap-3 mt-2">
          {[
            { value: "<10min", label: "< 10 min" },
            { value: "10-20min", label: "10–20 min" },
            { value: "20-40min", label: "20–40 min" },
          ].map((opt) => (
            <label
              key={opt.value}
              className={`option-card ${
                data.timeToCook === opt.value
                  ? "option-card-selected"
                  : "option-card-default"
              }`}
            >
              <input
                type="radio"
                name="timeToCook"
                value={opt.value}
                checked={data.timeToCook === opt.value}
                onChange={(e) => updateField("timeToCook", e.target.value)}
                className="sr-only"
              />
              {opt.label}
            </label>
          ))}
        </div>
        {errors.timeToCook && <p className="form-error">{errors.timeToCook}</p>}
      </div>

      {/* Budget sensitivity */}
      <div>
        <label className="form-label">
          Budget sensitivity <span className="form-required">*</span>
        </label>
        <div className="grid grid-cols-3 gap-3 mt-2">
          {[
            { value: "budget-conscious", label: "Budget conscious" },
            { value: "moderate", label: "Moderate flexibility" },
            { value: "flexible", label: "Flexible" },
          ].map((opt) => (
            <label
              key={opt.value}
              className={`option-card ${
                data.budgetSensitivity === opt.value
                  ? "option-card-selected"
                  : "option-card-default"
              }`}
            >
              <input
                type="radio"
                name="budgetSensitivity"
                value={opt.value}
                checked={data.budgetSensitivity === opt.value}
                onChange={(e) =>
                  updateField("budgetSensitivity", e.target.value)
                }
                className="sr-only"
              />
              {opt.label}
            </label>
          ))}
        </div>
        {errors.budgetSensitivity && (
          <p className="form-error">{errors.budgetSensitivity}</p>
        )}
      </div>

      {/* Access to food */}
      <div>
        <label className="form-label">
          Access to food <span className="form-required">*</span>
        </label>
        <div className="grid grid-cols-3 gap-3 mt-2">
          {[
            { value: "home-cooked", label: "Mostly home cooked" },
            { value: "mixed", label: "Mixed" },
            { value: "outside", label: "Mostly outside" },
          ].map((opt) => (
            <label
              key={opt.value}
              className={`option-card ${
                data.accessToFood === opt.value
                  ? "option-card-selected"
                  : "option-card-default"
              }`}
            >
              <input
                type="radio"
                name="accessToFood"
                value={opt.value}
                checked={data.accessToFood === opt.value}
                onChange={(e) => updateField("accessToFood", e.target.value)}
                className="sr-only"
              />
              {opt.label}
            </label>
          ))}
        </div>
        {errors.accessToFood && (
          <p className="form-error">{errors.accessToFood}</p>
        )}
      </div>
    </div>
  );
}
