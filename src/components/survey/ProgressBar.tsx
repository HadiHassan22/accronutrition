interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export default function ProgressBar({
  currentStep,
  totalSteps,
}: ProgressBarProps) {
  const isReview = currentStep >= totalSteps;
  const percentage = isReview
    ? 100
    : Math.round(((currentStep + 1) / totalSteps) * 100);
  const stepLabel = isReview
    ? "Review"
    : `Step ${currentStep + 1} / ${totalSteps}`;

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-stone-500">{stepLabel}</span>
        <span className="text-sm font-semibold text-sage-600">
          {percentage}%
        </span>
      </div>
      <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-sage-400 to-sage-600 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
