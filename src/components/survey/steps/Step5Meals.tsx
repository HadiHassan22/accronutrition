import { type StepProps } from "../types";

const beverageOptions = [
  "Coffee",
  "Tea",
  "Sodas",
  "Juices",
  "Alcohol",
  "Energy drinks",
  "Other",
];

export default function Step5Meals({ data, updateField, errors }: StepProps) {
  const toggleBeverage = (item: string) => {
    const updated = data.beverages.includes(item)
      ? data.beverages.filter((b) => b !== item)
      : [...data.beverages, item];
    updateField("beverages", updated);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Meals, Snacks &amp; Hydration
        </h2>
        <p className="text-gray-500 mt-1">
          Tell us about your daily eating and drinking habits.
        </p>
      </div>

      {/* Meals per day */}
      <div>
        <label className="form-label">
          Preferred number of meals/day <span className="form-required">*</span>
        </label>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mt-2">
          {["1", "2", "3", "4", "5", "Flexible"].map((val) => (
            <label
              key={val}
              className={`option-card ${
                data.mealsPerDay === val.toLowerCase()
                  ? "option-card-selected"
                  : "option-card-default"
              }`}
            >
              <input
                type="radio"
                name="mealsPerDay"
                value={val.toLowerCase()}
                checked={data.mealsPerDay === val.toLowerCase()}
                onChange={(e) => updateField("mealsPerDay", e.target.value)}
                className="sr-only"
              />
              {val}
            </label>
          ))}
        </div>
        {errors.mealsPerDay && (
          <p className="form-error">{errors.mealsPerDay}</p>
        )}
      </div>

      {/* Snacks per day */}
      <div>
        <label className="form-label">
          Preferred number of snacks/day{" "}
          <span className="form-required">*</span>
        </label>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mt-2">
          {["1", "2", "3", "4", "5", "Flexible"].map((val) => (
            <label
              key={val}
              className={`option-card ${
                data.snacksPerDay === val.toLowerCase()
                  ? "option-card-selected"
                  : "option-card-default"
              }`}
            >
              <input
                type="radio"
                name="snacksPerDay"
                value={val.toLowerCase()}
                checked={data.snacksPerDay === val.toLowerCase()}
                onChange={(e) => updateField("snacksPerDay", e.target.value)}
                className="sr-only"
              />
              {val}
            </label>
          ))}
        </div>
        {errors.snacksPerDay && (
          <p className="form-error">{errors.snacksPerDay}</p>
        )}
      </div>

      {/* Daily water */}
      <div>
        <label className="form-label">
          Daily water intake <span className="form-required">*</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2">
          {[
            { value: "<1l", label: "< 1L" },
            { value: "1-2l", label: "1–2L" },
            { value: "2-3l", label: "2–3L" },
            { value: "3l+", label: "3L+" },
          ].map((opt) => (
            <label
              key={opt.value}
              className={`option-card ${
                data.dailyWater === opt.value
                  ? "option-card-selected"
                  : "option-card-default"
              }`}
            >
              <input
                type="radio"
                name="dailyWater"
                value={opt.value}
                checked={data.dailyWater === opt.value}
                onChange={(e) => updateField("dailyWater", e.target.value)}
                className="sr-only"
              />
              {opt.label}
            </label>
          ))}
        </div>
        {errors.dailyWater && <p className="form-error">{errors.dailyWater}</p>}
      </div>

      {/* Beverages */}
      <div>
        <label className="form-label">Beverages</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
          {beverageOptions.map((item) => {
            const isSelected = data.beverages.includes(item);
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
                  onChange={() => toggleBeverage(item)}
                  className="sr-only"
                />
                {item}
              </label>
            );
          })}
        </div>
      </div>

      {data.beverages.includes("Other") && (
        <div>
          <label className="form-label">Other beverages</label>
          <input
            type="text"
            value={data.beveragesOther}
            onChange={(e) => updateField("beveragesOther", e.target.value)}
            placeholder="Please specify..."
            className="form-input"
          />
        </div>
      )}
    </div>
  );
}
