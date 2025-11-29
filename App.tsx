import React, { useState } from 'react';
import { INITIAL_USER_DATA, UserData, Step } from './types';
import { StepWizard } from './components/StepWizard';
import { PlanDisplay } from './components/PlanDisplay';
import { generatePlan } from './services/geminiService';
import { Loader2, Heart, Activity, Dumbbell } from 'lucide-react';
import { Logo } from './components/Logo';

const App: React.FC = () => {
  const [userData, setUserData] = useState<UserData>(INITIAL_USER_DATA);
  const [appState, setAppState] = useState<Step>('intro');
  const [generatedPlan, setGeneratedPlan] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleStart = () => {
    setAppState('personal');
  };

  const handleFormSubmit = async () => {
    setAppState('generating');
    setError(null);
    try {
      const plan = await generatePlan(userData);
      setGeneratedPlan(plan);
      setAppState('result');
    } catch (err) {
      setError("We encountered an issue creating your plan. Please check your connection and try again.");
      setAppState('personal'); // Go back to form but keep data
    }
  };

  const handleReset = () => {
    setUserData(INITIAL_USER_DATA);
    setAppState('intro');
    setGeneratedPlan('');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-100 py-4 sticky top-0 z-50 print:hidden">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-teal-600">
                <div className="p-1">
                    <Logo className="w-8 h-8" />
                </div>
                <span className="text-xl font-bold tracking-tight text-slate-900">THE GYM <span className="text-teal-600">CKBT</span></span>
            </div>
            <div className="text-sm font-medium text-slate-500 hidden sm:block">
                AI Powered Personal Trainer
            </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow flex flex-col">
        {appState === 'intro' && (
          <div className="flex-grow flex flex-col items-center justify-center p-4 text-center animate-in fade-in zoom-in duration-500">
            <div className="bg-white p-4 rounded-full shadow-lg mb-8 ring-4 ring-teal-50">
                 <Logo className="w-20 h-20" />
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Your Perfect Body<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-indigo-600">Starts Here.</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-xl mb-10 leading-relaxed">
              Get a completely personalized diet and workout plan tailored to your lifestyle, goals, and preferences in seconds using advanced AI.
            </p>
            <button 
                onClick={handleStart}
                className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-teal-600 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-600 hover:bg-teal-700 hover:shadow-xl transform hover:-translate-y-1"
            >
                Create My Plan Now
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
            </button>
            
            <div className="mt-12 grid grid-cols-3 gap-8 text-center text-slate-400">
                <div>
                    <span className="block text-2xl font-bold text-slate-800">100%</span>
                    <span className="text-sm">Personalized</span>
                </div>
                 <div>
                    <span className="block text-2xl font-bold text-slate-800">24/7</span>
                    <span className="text-sm">Availability</span>
                </div>
                 <div>
                    <span className="block text-2xl font-bold text-slate-800">Free</span>
                    <span className="text-sm">To Use</span>
                </div>
            </div>
          </div>
        )}

        {(appState === 'personal' || appState === 'diet' || appState === 'workout') && (
           <div className="flex-grow flex flex-col justify-center">
             <StepWizard 
                userData={userData} 
                setUserData={setUserData} 
                onSubmit={handleFormSubmit} 
             />
             {error && (
                <div className="max-w-2xl mx-auto mt-4 p-4 bg-red-50 text-red-600 rounded-lg text-center">
                    {error}
                </div>
             )}
           </div>
        )}

        {appState === 'generating' && (
          <div className="flex-grow flex flex-col items-center justify-center p-8 text-center">
            <div className="relative">
                <div className="absolute inset-0 bg-teal-200 rounded-full animate-ping opacity-20"></div>
                <Loader2 className="w-16 h-16 text-teal-600 animate-spin relative z-10" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-2">Crafting your plan...</h2>
            <p className="text-slate-500 max-w-md animate-pulse">
              Analyzing your profile: {userData.age}yo {userData.gender}, {userData.weight}kg...<br/>
              Designing {userData.dietPreference} meals...<br/>
              Structuring {userData.focus} workouts...
            </p>
          </div>
        )}

        {appState === 'result' && (
          <PlanDisplay plan={generatedPlan} onReset={handleReset} />
        )}
      </main>

      <footer className="bg-white py-6 text-center text-slate-400 text-sm border-t border-slate-100 print:hidden">
        <p>&copy; {new Date().getFullYear()} THE GYM CKBT. Built with Gemini 2.5 Flash.</p>
      </footer>
    </div>
  );
};

export default App;
