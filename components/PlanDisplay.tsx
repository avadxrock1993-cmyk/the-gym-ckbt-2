import React, { useState, useEffect } from 'react';
import { Download, RefreshCw, ArrowLeft, Utensils, Dumbbell, Sparkles, Share2, Clock, Flame, Trophy, Calendar, Info } from 'lucide-react';
import { Logo } from './Logo';

interface PlanDisplayProps {
  plan: string;
  onReset: () => void;
}

interface DietItem {
  time: string;
  meal: string;
  macros: string;
}

interface ExerciseItem {
  name: string;
  sets: string;
  reps: string;
}

interface WorkoutDay {
  day: string;
  exercises: ExerciseItem[];
}

interface ParsedPlan {
  executiveSummary: string;
  dietPlan: DietItem[];
  workoutPlan: WorkoutDay[];
  recoveryAndTips: string[];
}

export const PlanDisplay: React.FC<PlanDisplayProps> = ({ plan, onReset }) => {
  const [activeTab, setActiveTab] = useState<'diet' | 'workout' | 'recovery'>('diet');
  
  let parsedPlan: ParsedPlan;
  try {
    parsedPlan = JSON.parse(plan);
  } catch (e) {
    console.error("Failed to parse plan JSON", e);
    return (
      <div className="max-w-2xl mx-auto mt-10 p-8 bg-red-50 rounded-xl border border-red-100 text-center">
        <h3 className="text-red-800 font-bold mb-2">Error Loading Plan</h3>
        <p className="text-red-600 mb-4">We couldn't format the plan correctly. Please try generating it again.</p>
        <button onClick={onReset} className="text-sm font-medium text-red-700 underline">Try Again</button>
      </div>
    );
  }

  const hasWorkout = parsedPlan.workoutPlan && parsedPlan.workoutPlan.length > 0;

  useEffect(() => {
      if (!hasWorkout && activeTab === 'workout') {
          setActiveTab('diet');
      }
  }, [hasWorkout, activeTab]);

  const handlePrint = () => {
    window.print();
  };

  const handleShareWhatsApp = () => {
    const text = `Check out my new AI-generated fitness plan from THE GYM CKBT! 💪 Goal: Get Fit.`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  // Helper to highlight "Option 1" and "Option 2" text
  const formatMealText = (text: string) => {
    const parts = text.split(/(Option \d+:|OR)/g);
    return parts.map((part, i) => {
      if (part.trim().match(/^Option \d+:$/)) {
        return <span key={i} className="font-bold text-indigo-700 block mt-1 first:mt-0">{part}</span>;
      }
      if (part.trim() === 'OR') {
        return <span key={i} className="text-xs font-bold text-slate-400 block my-1 uppercase tracking-wider">— OR —</span>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-in fade-in slide-in-from-bottom-4 duration-700 print:animate-none print:max-w-none print:px-0 print:py-0 font-sans">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 print:overflow-visible print:shadow-none print:border-none print:rounded-none print:w-full">
        
        {/* Header Actions - Hidden on Print */}
        <div className="bg-slate-900 p-4 flex flex-col sm:flex-row gap-4 justify-between items-center text-white sticky top-0 z-30 shadow-md print:hidden">
          <button 
            onClick={onReset}
            className="flex items-center gap-2 hover:bg-slate-800 px-4 py-2 rounded-xl transition-colors text-sm font-medium w-full sm:w-auto justify-center"
          >
            <ArrowLeft className="w-4 h-4" /> <span className="inline">New Plan</span>
          </button>
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-400" />
            <h2 className="text-lg font-bold">Your Custom Plan</h2>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <button 
              onClick={handleShareWhatsApp}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-2 rounded-xl transition-colors text-sm font-medium shadow-sm"
            >
              <Share2 className="w-4 h-4" /> <span className="inline">WhatsApp</span>
            </button>
            <button 
              onClick={handlePrint}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl transition-colors text-sm font-medium shadow-sm"
            >
              <Download className="w-4 h-4" /> <span className="inline">PDF</span>
            </button>
          </div>
        </div>

        {/* Printable Header - Visible only when printing */}
        <div className="hidden print:flex flex-col items-center text-center pt-8 pb-6 border-b-2 border-slate-800 mb-6 break-inside-avoid">
             <div className="mb-4">
                <Logo className="w-24 h-24" />
             </div>
             <h1 className="text-5xl font-black text-slate-900 tracking-tight uppercase mb-2">THE GYM CKBT</h1>
             <div className="text-slate-700 font-medium text-lg leading-snug">
                <p>Behind Sarkari Hospital, Main Road CKBT</p>
                <p>Mobile: 7000142415</p>
             </div>
             <div className="mt-4 inline-block bg-slate-900 text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                Personalized Fitness Plan
             </div>
        </div>

        {/* Executive Summary Card */}
        <div className="p-6 sm:p-8 bg-gradient-to-br from-teal-50 via-white to-indigo-50 border-b border-slate-100 print:bg-slate-50 print:break-inside-avoid print:border-b-0 print:pb-0">
             <div className="max-w-4xl mx-auto">
                <h3 className="text-lg font-semibold text-teal-800 mb-3 flex items-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    Coach's Note
                </h3>
                <div className="bg-white/80 backdrop-blur-sm p-5 rounded-2xl border border-teal-100 shadow-sm text-slate-700 leading-relaxed italic text-lg text-center sm:text-left print:bg-white print:border print:border-slate-300 print:shadow-none">
                    "{parsedPlan.executiveSummary}"
                </div>
             </div>
        </div>

        {/* Tabs Navigation - Hidden on Print */}
        <div className="flex border-b border-slate-200 sticky top-[72px] sm:top-[68px] z-20 bg-white/95 backdrop-blur-sm print:hidden shadow-sm overflow-x-auto">
            <button
                onClick={() => setActiveTab('diet')}
                className={`flex-1 min-w-[100px] py-4 sm:py-5 text-center font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all relative ${
                    activeTab === 'diet' ? 'text-indigo-600 bg-indigo-50/50' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                }`}
            >
                <Utensils className={`w-4 h-4 ${activeTab === 'diet' ? 'stroke-[2.5px]' : ''}`} />
                Diet
                {activeTab === 'diet' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600"></div>}
            </button>
            
            {hasWorkout && (
                <button
                    onClick={() => setActiveTab('workout')}
                    className={`flex-1 min-w-[100px] py-4 sm:py-5 text-center font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all relative ${
                        activeTab === 'workout' ? 'text-orange-600 bg-orange-50/50' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                    }`}
                >
                    <Dumbbell className={`w-4 h-4 ${activeTab === 'workout' ? 'stroke-[2.5px]' : ''}`} />
                    Workout
                    {activeTab === 'workout' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-600"></div>}
                </button>
            )}

            <button
                onClick={() => setActiveTab('recovery')}
                className={`flex-1 min-w-[100px] py-4 sm:py-5 text-center font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all relative ${
                    activeTab === 'recovery' ? 'text-teal-600 bg-teal-50/50' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                }`}
            >
                <Flame className={`w-4 h-4 ${activeTab === 'recovery' ? 'stroke-[2.5px]' : ''}`} />
                Recovery
                {activeTab === 'recovery' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-600"></div>}
            </button>
        </div>

        {/* Main Content Area */}
        <div className="p-4 sm:p-8 bg-slate-50/50 min-h-[50vh] print:p-4 print:bg-white print:min-h-0">
          
          {/* Diet Section */}
          <div className={`${activeTab === 'diet' ? 'block' : 'hidden'} print:block print:mb-8 animate-in fade-in slide-in-from-right-4 duration-300 print:animate-none`}>
             <div className="flex items-center gap-3 mb-6 pb-2 border-b border-slate-200 print:break-inside-avoid">
                <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600 print:hidden">
                    <Utensils className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800">Nutrition Strategy</h2>
             </div>
             
             <div className="overflow-hidden bg-white rounded-2xl shadow-sm border border-slate-200 print:shadow-none print:border-slate-300 print:overflow-visible">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[600px] print:min-w-full">
                        <thead className="bg-slate-50 border-b border-slate-200 print:bg-slate-100">
                            <tr>
                                <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider w-[20%]">Time / Meal</th>
                                <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider w-[55%]">Suggestions</th>
                                <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider w-[25%] text-right">Macros</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {parsedPlan.dietPlan && Array.isArray(parsedPlan.dietPlan) ? (
                                parsedPlan.dietPlan.map((item, idx) => (
                                    <tr key={idx} className="group hover:bg-indigo-50/30 transition-colors print:break-inside-avoid">
                                        <td className="p-5 align-top">
                                            <div className="flex items-center gap-2 font-bold text-slate-800">
                                                <Clock className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                                                {item.time}
                                            </div>
                                        </td>
                                        <td className="p-5 align-top text-slate-600 leading-relaxed whitespace-pre-wrap">
                                            {formatMealText(item.meal)}
                                        </td>
                                        <td className="p-5 align-top text-right">
                                            <span className="inline-block bg-indigo-50 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full border border-indigo-100 print:border-slate-300 print:bg-slate-50">
                                                {item.macros}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan={3} className="p-6 text-center text-slate-500 italic">No diet plan generated.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
             </div>
          </div>

          {/* Workout Section */}
          {hasWorkout && (
              <div className={`${activeTab === 'workout' ? 'block' : 'hidden'} print:block print:mb-8 print:mt-8 animate-in fade-in slide-in-from-right-4 duration-300 print:animate-none`}>
                 <div className="flex items-center gap-3 mb-6 pb-2 border-b border-slate-200 print:break-before-page">
                    <div className="p-2 bg-orange-100 rounded-lg text-orange-600 print:hidden">
                        <Dumbbell className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800">Weekly Training Schedule</h2>
                 </div>

                 {/* Grid Layout for Cards */}
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 print:grid-cols-2 print:gap-4">
                     {parsedPlan.workoutPlan && Array.isArray(parsedPlan.workoutPlan) ? (
                         parsedPlan.workoutPlan.map((dayPlan, idx) => (
                             <div key={idx} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow break-inside-avoid print:break-inside-avoid print:border-slate-300 print:shadow-none print:overflow-visible">
                                 {/* Card Header */}
                                 <div className="bg-gradient-to-r from-orange-50 to-white p-4 border-b border-orange-100 flex justify-between items-center print:bg-slate-100 print:border-b-slate-200">
                                     <div className="flex items-center gap-2">
                                         <Calendar className="w-4 h-4 text-orange-500 print:text-slate-800" />
                                         <h3 className="font-bold text-slate-800 text-lg">{dayPlan.day}</h3>
                                     </div>
                                 </div>
                                 {/* Exercises Table */}
                                 <div className="overflow-x-auto">
                                     <table className="w-full text-left text-sm min-w-[300px] print:min-w-full">
                                         <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider print:bg-white">
                                             <tr>
                                                 <th className="p-3 pl-4 font-semibold">Exercise</th>
                                                 <th className="p-3 font-semibold w-16 text-center">Sets</th>
                                                 <th className="p-3 font-semibold w-16 text-center">Reps</th>
                                             </tr>
                                         </thead>
                                         <tbody className="divide-y divide-slate-100">
                                             {dayPlan.exercises.map((ex, exIdx) => (
                                                 <tr key={exIdx} className="hover:bg-slate-50">
                                                     <td className="p-3 pl-4 text-slate-700 font-medium">{ex.name}</td>
                                                     <td className="p-3 text-slate-600 text-center font-mono bg-slate-50/50 print:bg-white">{ex.sets}</td>
                                                     <td className="p-3 text-slate-600 text-center font-mono">{ex.reps}</td>
                                                 </tr>
                                             ))}
                                         </tbody>
                                     </table>
                                 </div>
                             </div>
                         ))
                     ) : (
                         <div className="col-span-full p-8 text-center text-slate-500 italic bg-white rounded-xl border border-slate-200">No workout details available.</div>
                     )}
                 </div>
              </div>
          )}

          {/* Recovery Section */}
          <div className={`${activeTab === 'recovery' ? 'block' : 'hidden'} print:block print:mt-8 animate-in fade-in slide-in-from-right-4 duration-300 print:animate-none`}>
             <div className="flex items-center gap-3 mb-6 pb-2 border-b border-slate-200 print:break-inside-avoid">
                <div className="p-2 bg-teal-100 rounded-lg text-teal-600 print:hidden">
                    <Flame className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800">Recovery & Lifestyle</h2>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print:grid-cols-2">
                {parsedPlan.recoveryAndTips && Array.isArray(parsedPlan.recoveryAndTips) ? (
                    parsedPlan.recoveryAndTips.map((tip, idx) => (
                        <div key={idx} className="flex gap-4 items-start p-5 bg-white border border-slate-100 rounded-xl shadow-sm hover:border-teal-200 hover:shadow-md transition-all break-inside-avoid print:shadow-none print:border-slate-300">
                            <div className="min-w-[24px] h-[24px] rounded-full bg-teal-100 flex items-center justify-center text-teal-600 text-xs font-bold mt-0.5 print:bg-slate-200 print:text-slate-800">
                                {idx + 1}
                            </div>
                            <span className="text-slate-700 leading-relaxed font-medium">{tip}</span>
                        </div>
                    ))
                ) : (
                    <p className="text-slate-500 italic p-4">No recovery tips generated.</p>
                )}
             </div>
          </div>

        </div>

        {/* Footer - Hidden on Print */}
        <div className="bg-slate-50 p-6 border-t border-slate-200 text-center print:hidden">
            <p className="text-slate-500 text-xs max-w-2xl mx-auto mb-6 leading-relaxed">
                Disclaimer: This AI-generated plan is for informational purposes only. Always consult a healthcare professional before starting any new diet or exercise program.
            </p>
            
            <div className="flex flex-col items-center justify-center gap-3">
                 <button 
                    onClick={handlePrint}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                    <Download className="w-4 h-4" /> Download PDF Plan
                </button>
                <div className="flex items-start gap-2 text-xs text-slate-500 max-w-xs text-left bg-indigo-50 p-2 rounded-lg border border-indigo-100">
                    <Info className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" />
                    <p>Note: If download doesn't start, select <strong>"Save as PDF"</strong> in the Destination menu of the print window.</p>
                </div>

                <button 
                    onClick={onReset}
                    className="mt-4 w-full sm:w-auto inline-flex items-center justify-center gap-2 text-indigo-600 hover:text-indigo-800 font-bold text-sm bg-indigo-50 hover:bg-indigo-100 px-6 py-3 rounded-xl transition-colors"
                >
                    <RefreshCw className="w-4 h-4" /> Generate New Plan
                </button>
            </div>
        </div>

        {/* Print Only Footer */}
        <div className="hidden print:block text-center p-6 text-slate-500 text-xs border-t border-slate-200 mt-8 break-inside-avoid">
            <p className="font-semibold">THE GYM CKBT - Behind Sarkari Hospital, Main Road CKBT - 7000142415</p>
            <p className="mt-1 opacity-75">Disclaimer: Consult a healthcare professional before starting any exercise program.</p>
        </div>
      </div>
    </div>
  );
};
