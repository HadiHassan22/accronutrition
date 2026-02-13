import { type StepProps } from "../types";

const allergyOptions = [
  "Gluten",
  "Milk",
  "Other dairy",
  "Nuts",
  "Beans",
  "Other",
];
const digestiveOptions = [
  "Bloating",
  "Constipation",
  "Diarrhea",
  "Acid reflux",
  "IBS",
  "Other",
];

export default function Step3Allergies({
  data,
  updateField,
  errors,
}: StepProps) {
  const toggleAllergy = (item: string) => {
    const updated = data.allergies.includes(item)
      ? data.allergies.filter((a) => a !== item)
      : [...data.allergies, item];
    updateField("allergies", updated);
  };

  const toggleSymptom = (item: string) => {
    const updated = data.digestiveSymptoms.includes(item)
      ? data.digestiveSymptoms.filter((s) => s !== item)
      : [...data.digestiveSymptoms, item];
    updateField("digestiveSymptoms", updated);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Allergies &amp; Digestion
        </h2>
        <p className="text-gray-500 mt-1">
          Help us keep your plan safe and comfortable for you.
        </p>
      </div>

      {/* Food allergies */}
      <div>
        <label className="form-label">
          Any food allergies? <span className="form-required">*</span>
        </label>
        <div className="flex gap-3 mt-2">
          {["yes", "no"].map((val) => (
            <label
              key={val}
              className={`option-card flex-1 ${
                data.hasAllergies === val
                  ? "option-card-selected"
                  : "option-card-default"
              }`}
            >
              <input
                type="radio"
                name="hasAllergies"
                value={val}
                checked={data.hasAllergies === val}
                onChange={(e) => updateField("hasAllergies", e.target.value)}
                className="sr-only"
              />
              {val === "yes" ? "Yes" : "No"}
            </label>
          ))}
        </div>
        {errors.hasAllergies && (
          <p className="form-error">{errors.hasAllergies}</p>
        )}
      </div>

      {data.hasAllergies === "yes" && (
        <>
          <div>
            <label className="form-label">
              Allergies <span className="form-required">*</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
              {allergyOptions.map((item) => {
                const isSelected = data.allergies.includes(item);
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
                      onChange={() => toggleAllergy(item)}
                      className="sr-only"
                    />
                    {item}
                  </label>
                );
              })}
            </div>
            {errors.allergies && (
              <p className="form-error">{errors.allergies}</p>
            )}
          </div>

          {data.allergies.includes("Other") && (
            <div>
              <label className="form-label">
                Other allergies <span className="form-required">*</span>
              </label>
              <input
                type="text"
                value={data.allergiesOther}
                onChange={(e) => updateField("allergiesOther", e.target.value)}
                placeholder="Please specify..."
                className={`form-input ${
                  errors.allergiesOther ? "form-input-error" : ""
                }`}
              />
              {errors.allergiesOther && (
                <p className="form-error">{errors.allergiesOther}</p>
              )}
            </div>
          )}
        </>
      )}

      {/* Digestive symptoms */}
      <div>
        <label className="form-label">
          Any digestive symptoms? <span className="form-required">*</span>
        </label>
        <div className="flex gap-3 mt-2">
          {["yes", "no"].map((val) => (
            <label
              key={val}
              className={`option-card flex-1 ${
                data.hasDigestiveSymptoms === val
                  ? "option-card-selected"
                  : "option-card-default"
              }`}
            >
              <input
                type="radio"
                name="hasDigestiveSymptoms"
                value={val}
                checked={data.hasDigestiveSymptoms === val}
                onChange={(e) =>
                  updateField("hasDigestiveSymptoms", e.target.value)
                }
                className="sr-only"
              />
              {val === "yes" ? "Yes" : "No"}
            </label>
          ))}
        </div>
        {errors.hasDigestiveSymptoms && (
          <p className="form-error">{errors.hasDigestiveSymptoms}</p>
        )}
      </div>

      {data.hasDigestiveSymptoms === "yes" && (
        <>
          <div>
            <label className="form-label">
              Symptoms <span className="form-required">*</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
              {digestiveOptions.map((item) => {
                const isSelected = data.digestiveSymptoms.includes(item);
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
                      onChange={() => toggleSymptom(item)}
                      className="sr-only"
                    />
                    {item}
                  </label>
                );
              })}
            </div>
            {errors.digestiveSymptoms && (
              <p className="form-error">{errors.digestiveSymptoms}</p>
            )}
          </div>

          {data.digestiveSymptoms.includes("Other") && (
            <div>
              <label className="form-label">
                Other symptoms <span className="form-required">*</span>
              </label>
              <input
                type="text"
                value={data.digestiveSymptomsOther}
                onChange={(e) =>
                  updateField("digestiveSymptomsOther", e.target.value)
                }
                placeholder="Please specify..."
                className={`form-input ${
                  errors.digestiveSymptomsOther ? "form-input-error" : ""
                }`}
              />
              {errors.digestiveSymptomsOther && (
                <p className="form-error">{errors.digestiveSymptomsOther}</p>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
