
import { GoogleGenAI } from "@google/genai";

export const analyzeResumeWithAI = async (resumeText) => {
    try {
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            throw new Error("GEMINI_API_KEY is missing");
        }

        const ai = new GoogleGenAI({
            apiKey
        });

        const prompt = `
You are an expert technical recruiter and resume analyst.

Analyze this resume and provide an objective assessment.

Evaluate:
1. Technical skills
2. Soft skills
3. Professional experience
4. Education
5. Resume strengths
6. Weaknesses
7. Missing or underrepresented skills
8. Improvement suggestions

Use only information found in the resume.
Never invent qualifications or experience.
Give a score between 0 and 100.

Resume:
${resumeText}
`;

        const interaction = await ai.interactions.create({
            model: "gemini-3.5-flash-lite",

            input: prompt,

            store: false,

            response_format: [
                {
                    type: "text",
                    mime_type: "application/json",
                    schema: {
                        type: "object",
                        properties: {
                            overallScore: {
                                type: "integer"
                            },
                            professionalSummary: {
                                type: "string"
                            },
                            technicalSkills: {
                                type: "array",
                                items: { type: "string" }
                            },
                            softSkills: {
                                type: "array",
                                items: { type: "string" }
                            },
                            experienceLevel: {
                                type: "string"
                            },
                            strengths: {
                                type: "array",
                                items: { type: "string" }
                            },
                            weaknesses: {
                                type: "array",
                                items: { type: "string" }
                            },
                            missingSkills: {
                                type: "array",
                                items: { type: "string" }
                            },
                            improvementSuggestions: {
                                type: "array",
                                items: { type: "string" }
                            }
                        },
                        required: [
                            "overallScore",
                            "professionalSummary",
                            "technicalSkills",
                            "softSkills",
                            "experienceLevel",
                            "strengths",
                            "weaknesses",
                            "missingSkills",
                            "improvementSuggestions"
                        ]
                    }
                }
            ]
        });

        const result = interaction.output_text;

        if (!result) {
            throw new Error("Gemini returned an empty response");
        }

        return JSON.parse(result);

    } catch (error) {
        console.error("Gemini AI Error:", error.message);
        throw error;
    }
};
