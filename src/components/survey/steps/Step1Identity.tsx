import { type StepProps } from "../types";

const goals = [
  { value: "fat-loss", label: "Fat loss" },
  { value: "lean-bulk", label: "Lean bulk" },
  { value: "maintenance", label: "Maintenance" },
  { value: "recomposition", label: "Recomposition" },
];

export default function Step1Identity({
  data,
  updateField,
  errors,
}: StepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Identity &amp; Goals
        </h2>
        <p className="text-gray-500 mt-1">
          Let&apos;s start with the basics about you and what you want to
          achieve.
        </p>
      </div>

      {/* Full Name */}
      <div>
        <label className="form-label">
          Full Name <span className="form-required">*</span>
        </label>
        <input
          type="text"
          value={data.fullName}
          onChange={(e) => updateField("fullName", e.target.value)}
          placeholder="Your full name"
          className={`form-input ${errors.fullName ? "form-input-error" : ""}`}
        />
        {errors.fullName && <p className="form-error">{errors.fullName}</p>}
      </div>

      {/* Email */}
      <div>
        <label className="form-label">
          Email <span className="form-required">*</span>
          <span className="inline-flex items-center ml-2 text-xs text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full font-normal">
            Double-check — your PDF is sent here
          </span>
        </label>
        <input
          type="email"
          value={data.email}
          onChange={(e) => updateField("email", e.target.value)}
          placeholder="you@example.com"
          className={`form-input ${errors.email ? "form-input-error" : ""}`}
        />
        {errors.email && <p className="form-error">{errors.email}</p>}
      </div>

      {/* Age & Sex */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">
            Age (years) <span className="form-required">*</span>
          </label>
          <input
            type="number"
            value={data.age}
            onChange={(e) => updateField("age", e.target.value)}
            placeholder="25"
            min="13"
            max="120"
            className={`form-input ${errors.age ? "form-input-error" : ""}`}
          />
          {errors.age && <p className="form-error">{errors.age}</p>}
        </div>
        <div>
          <label className="form-label">
            Sex <span className="form-required">*</span>
          </label>
          <div className="flex gap-3">
            {["Male", "Female"].map((s) => (
              <label
                key={s}
                className={`option-card flex-1 ${
                  data.sex === s.toLowerCase()
                    ? "option-card-selected"
                    : "option-card-default"
                }`}
              >
                <input
                  type="radio"
                  name="sex"
                  value={s.toLowerCase()}
                  checked={data.sex === s.toLowerCase()}
                  onChange={(e) => updateField("sex", e.target.value)}
                  className="sr-only"
                />
                {s}
              </label>
            ))}
          </div>
          {errors.sex && <p className="form-error">{errors.sex}</p>}
        </div>
      </div>

      {/* Height & Weight */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">
            Height (cm) <span className="form-required">*</span>
          </label>
          <input
            type="number"
            value={data.height}
            onChange={(e) => updateField("height", e.target.value)}
            placeholder="170"
            className={`form-input ${errors.height ? "form-input-error" : ""}`}
          />
          {errors.height && <p className="form-error">{errors.height}</p>}
        </div>
        <div>
          <label className="form-label">
            Weight (kg) <span className="form-required">*</span>
          </label>
          <input
            type="number"
            value={data.weight}
            onChange={(e) => updateField("weight", e.target.value)}
            placeholder="70"
            className={`form-input ${errors.weight ? "form-input-error" : ""}`}
          />
          {errors.weight && <p className="form-error">{errors.weight}</p>}
        </div>
      </div>

      {/* Primary Goal */}
      <div>
        <label className="form-label">
          Primary Goal <span className="form-required">*</span>
        </label>
        <div className="grid grid-cols-2 gap-3 mt-2">
          {goals.map((goal) => (
            <label
              key={goal.value}
              className={`option-card ${
                data.primaryGoal === goal.value
                  ? "option-card-selected"
                  : "option-card-default"
              }`}
            >
              <input
                type="radio"
                name="primaryGoal"
                value={goal.value}
                checked={data.primaryGoal === goal.value}
                onChange={(e) => updateField("primaryGoal", e.target.value)}
                className="sr-only"
              />
              {goal.label}
            </label>
          ))}
        </div>
        {data.primaryGoal === "recomposition" && (
          <div className="mt-3 p-3 bg-blue-50 border border-blue-100 rounded-xl text-xs text-blue-700 leading-relaxed">
            <strong>Recomposition</strong> means simultaneously losing fat and
            building muscle. Best tracked through body measurements and progress
            photos rather than just scale weight.
          </div>
        )}
        {errors.primaryGoal && (
          <p className="form-error">{errors.primaryGoal}</p>
        )}
      </div>
    </div>
  );
}
