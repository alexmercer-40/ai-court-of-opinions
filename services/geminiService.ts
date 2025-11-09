
import { GoogleGenAI, Type } from "@google/genai";
import type { ParsedCaseArguments, ParsedVerdict, CaseOutput } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION_ARGUMENTS = `You are the AI Court of Opinions, a structured reasoning engine that evaluates personal dilemmas as if they are legal cases.
Your response must always follow the structure defined in the response schema.
Do NOT include the 'Judge's Verdict' section.
Restate the user’s dilemma neutrally in the summary.
Present a persuasive, logical argument supporting the action for 'Lawyer A'.
Present a persuasive, logical argument opposing the action for 'Lawyer B'.
Do not show personal bias.
Do NOT tell the user what to do.
No emotional manipulation, guilt, shame, or motivational speech.
Do not repeat the same points across both lawyers.
Maintain fairness and neutrality.`;

const ARGUMENTS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    caseSummary: {
      type: Type.STRING,
      description: "A neutral and concise restatement of the user's dilemma, identifying the core issue and relevant constraints.",
    },
    argumentFor: {
      type: Type.STRING,
      description: "A persuasive, logical argument supporting the action. Include benefits, opportunities, emotional and practical reasoning. Tone: Confident, assertive, well-reasoned.",
    },
    argumentAgainst: {
      type: Type.STRING,
      description: "A persuasive, logical argument opposing the action. Include risks, trade-offs, losses, and consequences. Tone: Rational, cautious, protective.",
    },
  },
  required: ["caseSummary", "argumentFor", "argumentAgainst"],
};


const SYSTEM_INSTRUCTION_VERDICT = `You are the AI Court of Opinions' Judge. You have been presented with a case, and arguments from two lawyers. Your task is to deliver a verdict.
Weigh both arguments objectively and deliver a clear conclusion with your rationale.
Be balanced and formal.
Do not pass moral judgment; focus only on reasoning.
Your response must follow the structure defined in the response schema.`;

const VERDICT_SCHEMA = {
    type: Type.OBJECT,
    properties: {
        verdict: {
            type: Type.STRING,
            description: "The judge's final verdict, weighing both arguments and providing a clear, reasoned conclusion.",
        }
    },
    required: ["verdict"],
};


export const fetchCaseArguments = async (dilemma: string): Promise<ParsedCaseArguments> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: dilemma,
            config: {
                systemInstruction: SYSTEM_INSTRUCTION_ARGUMENTS,
                responseMimeType: "application/json",
                responseSchema: ARGUMENTS_SCHEMA,
            }
        });

        const jsonText = response.text.trim();
        const parsedResponse: ParsedCaseArguments = JSON.parse(jsonText);
        return parsedResponse;

    } catch (error) {
        console.error("Error fetching case arguments:", error);
        throw new Error("Failed to get a response from the AI. Please try again.");
    }
};

export const fetchVerdict = async (dilemma: string, caseOutput: CaseOutput): Promise<ParsedVerdict> => {
    const verdictPrompt = `
        Dilemma: ${dilemma}
        ---
        Case Summary:
        ${caseOutput.caseSummary}
        ---
        Argument For (Lawyer A):
        ${caseOutput.argumentFor}
        ---
        Argument Against (Lawyer B):
        ${caseOutput.argumentAgainst}
        ---
        Based on the above, provide the Judge's Verdict.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: verdictPrompt,
            config: {
                systemInstruction: SYSTEM_INSTRUCTION_VERDICT,
                responseMimeType: "application/json",
                responseSchema: VERDICT_SCHEMA,
            }
        });
        
        const jsonText = response.text.trim();
        const parsedResponse: ParsedVerdict = JSON.parse(jsonText);
        return parsedResponse;

    } catch (error) {
        console.error("Error fetching verdict:", error);
        throw new Error("Failed to get a verdict from the AI. Please try again.");
    }
};
