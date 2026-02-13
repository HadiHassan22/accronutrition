export interface SurveyData {
  // Step 1: Identity & Goals
  fullName: string
  email: string
  age: string
  sex: string
  height: string
  weight: string
  primaryGoal: string

  // Step 2: Secondary Focuses
  secondaryFocuses: string[]
  otherFocus: string

  // Step 3: Allergies & Digestion
  hasAllergies: string
  allergies: string[]
  allergiesOther: string
  hasDigestiveSymptoms: string
  digestiveSymptoms: string[]
  digestiveSymptomsOther: string

  // Step 4: Diet Style, Exclusions, Protein
  dietStyle: string
  hasDislikes: string
  dislikes: string[]
  dislikesOther: string
  openToCuisines: string
  openToWhey: string

  // Step 5: Meals, Snacks, Hydration & Beverages
  mealsPerDay: string
  snacksPerDay: string
  dailyWater: string
  beverages: string[]
  beveragesOther: string

  // Step 6: Constraints & Kitchen
  biggestStruggle: string[]
  cookingEffort: string
  timeToCook: string
  budgetSensitivity: string
  accessToFood: string

  // Step 7: Lifestyle Activity & Sleep
  dailyActivity: string
  sleepDuration: string
  stepsPerDay: string

  // Step 8: Training
  trainingStatus: string
  trainingTypes: string[]
  trainingOther: string
  trainingFrequency: string
  trainingIntensity: string
}

export interface StepProps {
  data: SurveyData
  updateField: <K extends keyof SurveyData>(field: K, value: SurveyData[K]) => void
  errors: Record<string, string>
}

export const initialSurveyData: SurveyData = {
  fullName: '',
  email: '',
  age: '',
  sex: '',
  height: '',
  weight: '',
  primaryGoal: '',
  secondaryFocuses: [],
  otherFocus: '',
  hasAllergies: '',
  allergies: [],
  allergiesOther: '',
  hasDigestiveSymptoms: '',
  digestiveSymptoms: [],
  digestiveSymptomsOther: '',
  dietStyle: '',
  hasDislikes: '',
  dislikes: [],
  dislikesOther: '',
  openToCuisines: '',
  openToWhey: '',
  mealsPerDay: '',
  snacksPerDay: '',
  dailyWater: '',
  beverages: [],
  beveragesOther: '',
  biggestStruggle: [],
  cookingEffort: '',
  timeToCook: '',
  budgetSensitivity: '',
  accessToFood: '',
  dailyActivity: '',
  sleepDuration: '',
  stepsPerDay: '',
  trainingStatus: '',
  trainingTypes: [],
  trainingOther: '',
  trainingFrequency: '',
  trainingIntensity: '',
}

export function validateStep(
  step: number,
  data: SurveyData
): Record<string, string> {
  const errors: Record<string, string> = {}

  switch (step) {
    case 0: // Step 1: Identity & Goals
      if (!data.fullName.trim()) errors.fullName = 'Full name is required'
      if (!data.email.trim()) errors.email = 'Email is required'
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
        errors.email = 'Please enter a valid email address'
      if (!data.age.trim()) errors.age = 'Age is required'
      else if (
        isNaN(Number(data.age)) ||
        Number(data.age) < 13 ||
        Number(data.age) > 120
      )
        errors.age = 'Please enter a valid age (13–120)'
      if (!data.sex) errors.sex = 'Please select your sex'
      if (!data.height.trim()) errors.height = 'Height is required'
      else if (isNaN(Number(data.height)) || Number(data.height) < 50)
        errors.height = 'Please enter a valid height in cm'
      if (!data.weight.trim()) errors.weight = 'Weight is required'
      else if (isNaN(Number(data.weight)) || Number(data.weight) < 20)
        errors.weight = 'Please enter a valid weight in kg'
      if (!data.primaryGoal) errors.primaryGoal = 'Please select a primary goal'
      break

    case 1: // Step 2: Secondary Focuses
      if (
        data.secondaryFocuses.includes('Other') &&
        !data.otherFocus.trim()
      ) {
        errors.otherFocus = 'Please specify your other focus'
      }
      break

    case 2: // Step 3: Allergies & Digestion
      if (!data.hasAllergies)
        errors.hasAllergies = 'Please select yes or no'
      if (data.hasAllergies === 'yes' && data.allergies.length === 0)
        errors.allergies = 'Please select at least one allergy'
      if (
        data.hasAllergies === 'yes' &&
        data.allergies.includes('Other') &&
        !data.allergiesOther.trim()
      )
        errors.allergiesOther = 'Please specify other allergies'
      if (!data.hasDigestiveSymptoms)
        errors.hasDigestiveSymptoms = 'Please select yes or no'
      if (
        data.hasDigestiveSymptoms === 'yes' &&
        data.digestiveSymptoms.length === 0
      )
        errors.digestiveSymptoms = 'Please select at least one symptom'
      if (
        data.hasDigestiveSymptoms === 'yes' &&
        data.digestiveSymptoms.includes('Other') &&
        !data.digestiveSymptomsOther.trim()
      )
        errors.digestiveSymptomsOther = 'Please specify other symptoms'
      break

    case 3: // Step 4: Diet Style
      if (!data.dietStyle) errors.dietStyle = 'Please select a diet style'
      if (!data.hasDislikes) errors.hasDislikes = 'Please select yes or no'
      if (data.hasDislikes === 'yes' && data.dislikes.length === 0)
        errors.dislikes = 'Please select at least one item'
      if (
        data.hasDislikes === 'yes' &&
        data.dislikes.includes('Other') &&
        !data.dislikesOther.trim()
      )
        errors.dislikesOther = 'Please specify other dislikes'
      if (!data.openToCuisines)
        errors.openToCuisines = 'Please select an option'
      if (!data.openToWhey) errors.openToWhey = 'Please select yes or no'
      break

    case 4: // Step 5: Meals & Hydration
      if (!data.mealsPerDay)
        errors.mealsPerDay = 'Please select the number of meals'
      if (!data.snacksPerDay)
        errors.snacksPerDay = 'Please select the number of snacks'
      if (!data.dailyWater) errors.dailyWater = 'Please select water intake'
      break

    case 5: // Step 6: Constraints & Kitchen
      if (!data.cookingEffort)
        errors.cookingEffort = 'Please select cooking effort'
      if (!data.timeToCook) errors.timeToCook = 'Please select time to cook'
      if (!data.budgetSensitivity)
        errors.budgetSensitivity = 'Please select budget sensitivity'
      if (!data.accessToFood)
        errors.accessToFood = 'Please select food access'
      break

    case 6: // Step 7: Lifestyle & Sleep
      if (!data.dailyActivity)
        errors.dailyActivity = 'Please select daily activity level'
      if (!data.sleepDuration)
        errors.sleepDuration = 'Please select sleep duration'
      if (!data.stepsPerDay) errors.stepsPerDay = 'Please select steps/day'
      break

    case 7: // Step 8: Training
      if (!data.trainingStatus)
        errors.trainingStatus = 'Please select training status'
      if (data.trainingStatus && data.trainingStatus !== 'not-training') {
        if (data.trainingTypes.length === 0)
          errors.trainingTypes = 'Please select at least one training type'
        if (
          data.trainingTypes.includes('Other') &&
          !data.trainingOther.trim()
        )
          errors.trainingOther = 'Please specify other training'
        if (!data.trainingFrequency)
          errors.trainingFrequency = 'Please select training frequency'
        if (!data.trainingIntensity)
          errors.trainingIntensity = 'Please select training intensity'
      }
      break
  }

  return errors
}
