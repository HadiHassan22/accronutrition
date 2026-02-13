import { type StepProps } from "../types";

const dislikeOptions = [
  "Milk",
  "Other dairy",
  "Plant-based milk",
  "Poultry",
  "Red meat",
  "Fish",
  "Seafood",
  "Beans",
  "Legumes",
  "Eggs",
  "Nuts",
  "Fruits",
  "Other",
];

export default function Step4DietStyle({
  data,
  updateField,
  errors,
}: StepProps) {
  const toggleDislike = (item: string) => {
    const updated = data.dislikes.includes(item)
      ? data.dislikes.filter((d) => d !== item)
      : [...data.dislikes, item];
    updateField("dislikes", updated);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Diet Style &amp; Preferences
        </h2>
        <p className="text-gray-500 mt-1">
          Tell us how you eat so we can build a plan that works with your
          lifestyle.
        </p>
      </div>

      {/* Diet Style */}
      <div>
        <label className="form-label">
          Diet style <span className="form-required">*</span>
        </label>
        <div className="grid grid-cols-3 gap-3 mt-2">
          {["Omnivore", "Vegetarian", "Vegan"].map((style) => (
            <label
              key={style}
              className={`option-card ${
                data.dietStyle === style.toLowerCase()
                  ? "option-card-selected"
                  : "option-card-default"
              }`}
            >
              <input
                type="radio"
                name="dietStyle"
                value={style.toLowerCase()}
                checked={data.dietStyle === style.toLowerCase()}
                onChange={(e) => updateField("dietStyle", e.target.value)}
                className="sr-only"
              />
              {style}
            </label>
          ))}
        </div>
        {errors.dietStyle && <p className="form-error">{errors.dietStyle}</p>}
      </div>

      {/* Foods to exclude */}
      <div>
        <label className="form-label">
          Foods to exclude (dislikes)? <span className="form-required">*</span>
        </label>
        <div className="flex gap-3 mt-2">
          {["yes", "no"].map((val) => (
            <label
              key={val}
              className={`option-card flex-1 ${
                data.hasDislikes === val
                  ? "option-card-selected"
                  : "option-card-default"
              }`}
            >
              <input
                type="radio"
                name="hasDislikes"
                value={val}
                checked={data.hasDislikes === val}
                onChange={(e) => updateField("hasDislikes", e.target.value)}
                className="sr-only"
              />
              {val === "yes" ? "Yes" : "No"}
            </label>
          ))}
        </div>
        {errors.hasDislikes && (
          <p className="form-error">{errors.hasDislikes}</p>
        )}
      </div>

      {data.hasDislikes === "yes" && (
        <>
          <div>
            <label className="form-label">
              Dislikes <span className="form-required">*</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
              {dislikeOptions.map((item) => {
                const isSelected = data.dislikes.includes(item);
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
                      onChange={() => toggleDislike(item)}
                      className="sr-only"
                    />
                    {item}
                  </label>
                );
              })}
            </div>
            {errors.dislikes && <p className="form-error">{errors.dislikes}</p>}
          </div>

          {data.dislikes.includes("Other") && (
            <div>
              <label className="form-label">
                Other dislikes <span className="form-required">*</span>
              </label>
              <input
                type="text"
                value={data.dislikesOther}
                onChange={(e) => updateField("dislikesOther", e.target.value)}
                placeholder="Please specify..."
                className={`form-input ${
                  errors.dislikesOther ? "form-input-error" : ""
                }`}
              />
              {errors.dislikesOther && (
                <p className="form-error">{errors.dislikesOther}</p>
              )}
            </div>
          )}
        </>
      )}

      {/* Open to cuisines */}
      <div>
        <label className="form-label">
          Open to adding easy recipes from different cuisines?{" "}
          <span className="form-required">*</span>
        </label>
        <div className="grid grid-cols-3 gap-3 mt-2">
          {[
            { value: "yes", label: "Yes" },
            { value: "occasionally", label: "Occasionally" },
            { value: "no", label: "No" },
          ].map((opt) => (
            <label
              key={opt.value}
              className={`option-card ${
                data.openToCuisines === opt.value
                  ? "option-card-selected"
                  : "option-card-default"
              }`}
            >
              <input
                type="radio"
                name="openToCuisines"
                value={opt.value}
                checked={data.openToCuisines === opt.value}
                onChange={(e) => updateField("openToCuisines", e.target.value)}
                className="sr-only"
              />
              {opt.label}
            </label>
          ))}
        </div>
        {errors.openToCuisines && (
          <p className="form-error">{errors.openToCuisines}</p>
        )}
      </div>

      {/* Whey protein */}
      <div>
        <label className="form-label">
          Open to including whey protein?{" "}
          <span className="form-required">*</span>
        </label>
        <div className="flex gap-3 mt-2">
          {["yes", "no"].map((val) => (
            <label
              key={val}
              className={`option-card flex-1 ${
                data.openToWhey === val
                  ? "option-card-selected"
                  : "option-card-default"
              }`}
            >
              <input
                type="radio"
                name="openToWhey"
                value={val}
                checked={data.openToWhey === val}
                onChange={(e) => updateField("openToWhey", e.target.value)}
                className="sr-only"
              />
              {val === "yes" ? "Yes" : "No"}
            </label>
          ))}
        </div>
        {errors.openToWhey && <p className="form-error">{errors.openToWhey}</p>}
      </div>
    </div>
  );
}
