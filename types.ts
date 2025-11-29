
export enum Gender {
  Male = 'Male',
  Female = 'Female',
  Other = 'Other'
}

export enum DietPreference {
  Veg = 'Vegetarian',
  NonVeg = 'Non-Vegetarian',
  Both = 'Both',
  Vegan = 'Vegan',
  Keto = 'Keto'
}

export enum ExperienceLevel {
  Beginner = 'Beginner',
  Intermediate = 'Intermediate',
  Advanced = 'Advanced'
}

export enum WorkoutFocus {
  Strength = 'Strength',
  Cardio = 'Cardio',
  Both = 'Both (Hybrid)'
}

export enum WorkoutSplit {
  SingleMuscle = 'Single Muscle Group',
  DoubleMuscle = 'Double Muscle Group',
  PPL = 'Push Pull Legs',
  UpperLower = 'Upper / Lower',
  FullBody = 'Full Body',
  Other = 'Other'
}

export enum GoalType {
  WeightGain = 'Weight Gain',
  WeightLoss = 'Weight Loss',
  MuscleGain = 'Muscle Gain',
  FatLoss = 'Fat Loss',
  Maintain = 'Maintain Weight & Fitness'
}

export type PlanType = 'full' | 'dietOnly';

export interface UserData {
  // Plan Configuration
  planType: PlanType;

  // Personal & Diet
  name: string;
  age: number | '';
  gender: Gender;
  weight: number | '';
  goal: GoalType | ''; 
  
  // Detailed Routine
  routineWakeUp: string;
  routineBreakfast: string;
  routineLunch: string;
  routineSnack: string;
  routinePostWorkout: string;
  routineDinner: string;
  
  dietPreference: DietPreference;
  
  // Workout
  experienceLevel: ExperienceLevel;
  frequency: number; // times per week
  duration: number; // minutes per session
  focus: WorkoutFocus;
  currentSplit: WorkoutSplit | '';
  preferredSplit: WorkoutSplit | '';
}

export const INITIAL_USER_DATA: UserData = {
  planType: 'full',
  name: '',
  age: '',
  gender: Gender.Male,
  weight: '',
  goal: '', 
  
  routineWakeUp: '',
  routineBreakfast: '',
  routineLunch: '',
  routineSnack: '',
  routinePostWorkout: '',
  routineDinner: '',

  dietPreference: DietPreference.Both,
  experienceLevel: ExperienceLevel.Beginner,
  frequency: 3,
  duration: 45,
  focus: WorkoutFocus.Both,
  currentSplit: '',
  preferredSplit: ''
};

export type Step = 'intro' | 'personal' | 'diet' | 'workout' | 'generating' | 'result';
