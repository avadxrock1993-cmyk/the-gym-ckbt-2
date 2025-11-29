
import React, { useState } from 'react';
import { UserData, Gender, DietPreference, ExperienceLevel, WorkoutFocus, WorkoutSplit, GoalType } from '../types';
import { ChevronRight, ChevronLeft, Activity, User, Utensils, Dumbbell, Clock, CheckCircle2 } from 'lucide-react';

interface StepWizardProps {
  userData: UserData;
  setUserData: React.Dispatch<React.SetStateAction<UserData>>;
  onSubmit: () => void;
}

export const StepWizard: React.FC<StepWizardProps> = ({ userData, setUserData, onSubmit }) => {
  const [currentStep, setCurrentStep] = useState(1);
  
  // Dynamic total steps based on plan type
  const totalSteps = userData.planType === 'dietOnly' ? 2 : 3;

  const handleNext = () => {
    if (currentStep < totalSteps) setCurrentStep(c => c + 1);
    else onSubmit();
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(c => c - 1);
  };

  const updateField = (field: keyof UserData, value: any) => {
    setUserData(prev => ({ ...prev, [field]: value }));
  };

  // Step 1: Name, Age, Weight required.
  const isStep1Valid = userData.name && userData.age && userData.weight;
  
  // Step 2: Goal required.
  const isStep2Valid = userData.goal !== ''; 
  
  // Step 3: Check splits if not beginner (only relevant if full plan)
  const isStep3Valid = (() => {
      if (userData.experienceLevel === ExperienceLevel.Beginner) return true;
      return userData.currentSplit !== '' && userData.preferredSplit !== '';
  })();

  const canProceed = () => {
    if (currentStep === 1) return isStep1Valid;
    if (currentStep === 2) return isStep2Valid;
    if (currentStep === 3) return isStep3Valid;
    return false;
  };

  const steps = userData.planType === 'dietOnly' 
    ? ['Personal & Routine', 'Goal & Diet']
    : ['Personal & Routine', 'Goal & Diet', 'Workout'];

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          {steps.map((label, idx) => (
            <span 
                key={label} 
                className={`text-sm font-semibold transition-colors duration-300 ${idx + 1 <= currentStep ? 'text-teal-600' : 'text-slate-300'}`}
            >
                {label}
            </span>
          ))}
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-teal-500 transition-all duration-500 ease-out"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden relative min-h-[400px]">
        {/* Step 1: Personal Details & Routine */}
        <div className={`p-8 transition-opacity duration-300 ${currentStep === 1 ? 'block' : 'hidden'}`}>
            <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-teal-50 rounded-lg text-teal-600">
                    <User className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800">About You</h2>
            </div>
            
            <div className="space-y-4">
                 {/* Plan Type Selector */}
                 <div className="mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <label className="block text-sm font-bold text-slate-700 mb-3">What do you want to generate?</label>
                    <div className="flex gap-3">
                        <button
                            onClick={() => updateField('planType', 'full')}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 px-2 rounded-lg border text-sm font-medium transition-all ${
                                userData.planType === 'full' 
                                ? 'bg-white border-teal-500 text-teal-700 ring-2 ring-teal-500 shadow-sm' 
                                : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                            }`}
                        >
                            <Dumbbell className="w-4 h-4" /> Diet + Workout
                        </button>
                        <button
                            onClick={() => updateField('planType', 'dietOnly')}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 px-2 rounded-lg border text-sm font-medium transition-all ${
                                userData.planType === 'dietOnly' 
                                ? 'bg-white border-teal-500 text-teal-700 ring-2 ring-teal-500 shadow-sm' 
                                : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                            }`}
                        >
                            <Utensils className="w-4 h-4" /> Diet Only
                        </button>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                    <input 
                        type="text" 
                        value={userData.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                        placeholder="e.g. Rahul Kumar"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Age</label>
                        <input 
                            type="number" 
                            value={userData.age}
                            onChange={(e) => updateField('age', Number(e.target.value))}
                            className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none placeholder:text-slate-400"
                            placeholder="Years"
                        />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Weight (kg)</label>
                        <input 
                            type="number" 
                            value={userData.weight}
                            onChange={(e) => updateField('weight', Number(e.target.value))}
                            className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none placeholder:text-slate-400"
                            placeholder="kg"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Gender</label>
                    <div className="flex gap-4">
                        {[Gender.Male, Gender.Female].map((g) => (
                            <button
                                key={g}
                                onClick={() => updateField('gender', g)}
                                className={`flex-1 py-3 px-4 rounded-lg border font-medium transition-all ${
                                    userData.gender === g 
                                    ? 'bg-teal-50 border-teal-500 text-teal-700' 
                                    : 'bg-white border-slate-200 text-slate-600 hover:border-teal-200'
                                }`}
                            >
                                {g}
                            </button>
                        ))}
                    </div>
                </div>
                
                {/* Detailed Routine Section */}
                <div className="mt-6 pt-4 border-t border-slate-100">
                     <div className="flex items-center gap-2 mb-3 text-slate-700">
                        <Clock className="w-4 h-4 text-teal-600" />
                        <span className="font-semibold text-sm">Daily Routine (Optional)</span>
                     </div>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input 
                            type="text" 
                            value={userData.routineWakeUp}
                            onChange={(e) => updateField('routineWakeUp', e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-900 text-sm focus:ring-2 focus:ring-teal-500 outline-none placeholder:text-slate-400"
                            placeholder="Wake up time (e.g. 7 AM)"
                        />
                         <input 
                            type="text" 
                            value={userData.routineBreakfast}
                            onChange={(e) => updateField('routineBreakfast', e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-900 text-sm focus:ring-2 focus:ring-teal-500 outline-none placeholder:text-slate-400"
                            placeholder="Breakfast (e.g. 9 AM Poha)"
                        />
                         <input 
                            type="text" 
                            value={userData.routineLunch}
                            onChange={(e) => updateField('routineLunch', e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-900 text-sm focus:ring-2 focus:ring-teal-500 outline-none placeholder:text-slate-400"
                            placeholder="Lunch"
                        />
                         <input 
                            type="text" 
                            value={userData.routineSnack}
                            onChange={(e) => updateField('routineSnack', e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-900 text-sm focus:ring-2 focus:ring-teal-500 outline-none placeholder:text-slate-400"
                            placeholder="Evening Snacks"
                        />
                         <input 
                            type="text" 
                            value={userData.routinePostWorkout}
                            onChange={(e) => updateField('routinePostWorkout', e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-900 text-sm focus:ring-2 focus:ring-teal-500 outline-none placeholder:text-slate-400"
                            placeholder="Post Workout Meal"
                        />
                         <input 
                            type="text" 
                            value={userData.routineDinner}
                            onChange={(e) => updateField('routineDinner', e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-900 text-sm focus:ring-2 focus:ring-teal-500 outline-none placeholder:text-slate-400"
                            placeholder="Dinner"
                        />
                     </div>
                </div>
            </div>
        </div>

        {/* Step 2: Goal & Diet */}
        <div className={`p-8 transition-opacity duration-300 ${currentStep === 2 ? 'block' : 'hidden'}`}>
             <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-indigo-50 rounded-lg text-indigo-600">
                    <Utensils className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800">Goal & Diet</h2>
            </div>

            <div className="space-y-6">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Primary Goal</label>
                    <select
                        value={userData.goal}
                        onChange={(e) => updateField('goal', e.target.value as GoalType)}
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                    >
                        <option value="" disabled>Select your goal</option>
                        {Object.values(GoalType).map(g => (
                            <option key={g} value={g}>{g}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Diet Preference</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {Object.values(DietPreference).map((pref) => (
                            <button
                                key={pref}
                                onClick={() => updateField('dietPreference', pref)}
                                className={`py-3 px-4 rounded-lg border text-left font-medium transition-all ${
                                    userData.dietPreference === pref 
                                    ? 'bg-indigo-50 border-indigo-500 text-indigo-700 ring-1 ring-indigo-500' 
                                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                }`}
                            >
                                {pref}
                            </button>
                        ))}
                    </div>
                </div>

                {userData.planType === 'dietOnly' && (
                     <div className="mt-4 p-4 bg-teal-50 border border-teal-100 rounded-xl flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-teal-600 mt-0.5" />
                        <div className="text-sm text-teal-800">
                            <strong>Diet Only Mode:</strong> We will skip the workout setup and generate your meal plan immediately.
                        </div>
                     </div>
                )}
            </div>
        </div>

        {/* Step 3: Workout (Only if full plan) */}
        {userData.planType === 'full' && (
        <div className={`p-8 transition-opacity duration-300 ${currentStep === 3 ? 'block' : 'hidden'}`}>
            <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-orange-50 rounded-lg text-orange-600">
                    <Dumbbell className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800">Workout Plan</h2>
            </div>

            <div className="space-y-6">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Experience Level</label>
                     <div className="grid grid-cols-3 gap-3">
                        {Object.values(ExperienceLevel).map((level) => (
                            <button
                                key={level}
                                onClick={() => updateField('experienceLevel', level)}
                                className={`py-2 px-2 text-sm rounded-lg border font-medium transition-all ${
                                    userData.experienceLevel === level 
                                    ? 'bg-orange-50 border-orange-500 text-orange-700 ring-1 ring-orange-500' 
                                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                }`}
                            >
                                {level}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Additional questions for Non-Beginners */}
                {userData.experienceLevel !== ExperienceLevel.Beginner && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-300 bg-orange-50/50 p-4 rounded-xl border border-orange-100">
                        <div>
                             <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Current Split</label>
                             <select
                                value={userData.currentSplit}
                                onChange={(e) => updateField('currentSplit', e.target.value as WorkoutSplit)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-900 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                             >
                                <option value="" disabled>Select Current Split</option>
                                {Object.values(WorkoutSplit).map(split => (
                                    <option key={split} value={split}>{split}</option>
                                ))}
                             </select>
                        </div>
                        <div>
                             <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Preferred Split</label>
                             <select
                                value={userData.preferredSplit}
                                onChange={(e) => updateField('preferredSplit', e.target.value as WorkoutSplit)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-900 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                             >
                                <option value="" disabled>Select New Split</option>
                                {Object.values(WorkoutSplit).map(split => (
                                    <option key={split} value={split}>{split}</option>
                                ))}
                             </select>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Frequency (days/week)</label>
                         <select 
                            value={userData.frequency}
                            onChange={(e) => updateField('frequency', Number(e.target.value))}
                            className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                         >
                            {[1,2,3,4,5,6,7].map(num => (
                                <option key={num} value={num}>{num} days</option>
                            ))}
                         </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Duration (mins)</label>
                         <select 
                            value={userData.duration}
                            onChange={(e) => updateField('duration', Number(e.target.value))}
                            className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                         >
                            {[15, 30, 45, 60, 90, 120].map(num => (
                                <option key={num} value={num}>{num} mins</option>
                            ))}
                         </select>
                    </div>
                </div>

                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Workout Focus</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {Object.values(WorkoutFocus).map((f) => (
                            <button
                                key={f}
                                onClick={() => updateField('focus', f)}
                                className={`py-3 px-2 text-sm rounded-lg border font-medium transition-all ${
                                    userData.focus === f 
                                    ? 'bg-orange-50 border-orange-500 text-orange-700 ring-1 ring-orange-500' 
                                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
        )}
        
      {/* Navigation Buttons */}
      <div className="mt-6 flex justify-between">
        <button
            onClick={handleBack}
            disabled={currentStep === 1}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors ${
                currentStep === 1 
                ? 'opacity-0 pointer-events-none' 
                : 'text-slate-600 hover:bg-slate-100'
            }`}
        >
            <ChevronLeft className="w-5 h-5" /> Back
        </button>

        <button
            onClick={handleNext}
            disabled={!canProceed()}
            className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold shadow-md transition-all transform active:scale-95 ${
                canProceed()
                ? 'bg-teal-600 text-white hover:bg-teal-700 hover:shadow-lg' 
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
        >
            {currentStep === totalSteps ? (userData.planType === 'dietOnly' ? 'Generate Diet Plan' : 'Generate Plan') : 'Next'} 
            {currentStep !== totalSteps && <ChevronRight className="w-5 h-5" />}
            {currentStep === totalSteps && <Activity className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
};
