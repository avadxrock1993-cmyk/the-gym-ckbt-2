
import { GoogleGenAI, Type } from "@google/genai";
import { UserData, ExperienceLevel } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePlan = async (userData: UserData): Promise<string> => {
  const modelId = 'gemini-2.5-flash';

  const isDietOnly = userData.planType === 'dietOnly';

  const isNotBeginner = userData.experienceLevel !== ExperienceLevel.Beginner;
  const splitContext = (!isDietOnly && isNotBeginner) 
    ? `\n    - Current Split: ${userData.currentSplit}\n    - Preferred New Split: ${userData.preferredSplit}`
    : '';

  // Construct routine string from fields
  const dailyRoutineString = `
    - Wake Up: ${userData.routineWakeUp || "Not specified"}
    - Breakfast: ${userData.routineBreakfast || "Not specified"}
    - Lunch: ${userData.routineLunch || "Not specified"}
    - Snacks: ${userData.routineSnack || "Not specified"}
    - Post Workout: ${userData.routinePostWorkout || "Not specified"}
    - Dinner: ${userData.routineDinner || "Not specified"}
  `;

  // Workout preferences string
  const workoutPreferences = isDietOnly 
    ? "No workout plan requested. Return an empty array for workoutPlan." 
    : `
    - Experience Level: ${userData.experienceLevel}
    - Frequency: ${userData.frequency} days per week
    - Session Duration: ${userData.duration} minutes
    - Focus: ${userData.focus}${splitContext}
    `;

  const prompt = `
    Act as a world-class certified Personal Trainer and Nutritionist.
    Create a highly personalized, detailed diet and workout plan based on the following client profile:

    **Client Profile:**
    - Name: ${userData.name}
    - Age: ${userData.age}
    - Gender: ${userData.gender}
    - Weight: ${userData.weight} kg
    - Primary Goal: ${userData.goal}
    
    **Daily Routine Context:**
    ${dailyRoutineString}
    
    **Dietary Preferences:**
    - Type: ${userData.dietPreference}
    
    **Workout Preferences:**
    ${workoutPreferences}

    **Instructions:**
    1. **Language Matching:** DETECT the language style of the user's inputs (e.g. Hindi, Hinglish, English, or mixed). GENERATE the text content of the plan (Executive Summary, Meal Items, Tips) in that SAME language style.
    2. **Tone:** Encouraging, professional, and clear.
    3. **Diet Plan Options:** For **EACH MEAL**, you MUST provide **TWO DISTINCT OPTIONS**. Format it clearly (e.g., "Option 1: [Meal] OR Option 2: [Meal]"). Include portions.
    4. **Structure:**
       - **Executive Summary:** Brief motivating advice in the detected language.
       - **Diet Plan:** structured list of meals with macros. Use the user's routine times as a guide.
       - **Workout Plan:** ${isDietOnly ? "Leave Empty." : `Structured weekly schedule suitable for ${userData.frequency} days. ${isNotBeginner && userData.preferredSplit ? `STRICTLY follow the '${userData.preferredSplit}' split.` : ''}`}
       - **Recovery & Tips:** List of key advice in the detected language.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            executiveSummary: { type: Type.STRING },
            dietPlan: { 
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  time: { type: Type.STRING, description: "e.g., Breakfast, Snack" },
                  meal: { type: Type.STRING, description: "Suggested meal items with 2 options" },
                  macros: { type: Type.STRING, description: "Approx calories/protein" }
                }
              }
            },
            workoutPlan: { 
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.STRING, description: "e.g., Day 1: Legs" },
                  exercises: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        name: { type: Type.STRING },
                        sets: { type: Type.STRING },
                        reps: { type: Type.STRING }
                      }
                    }
                  }
                }
              }
            },
            recoveryAndTips: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
          },
          required: ["executiveSummary", "dietPlan", "workoutPlan", "recoveryAndTips"]
        },
        thinkingConfig: { thinkingBudget: 0 },
      }
    });

    return response.text || "{}";
  } catch (error) {
    console.error("Error generating plan:", error);
    throw new Error("Failed to generate plan");
  }
};
