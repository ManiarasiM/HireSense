
import { GoogleGenAI } from "@google/genai";

export const generateSkillRoadmap = async (missingSkills, currentSkills) => {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
        throw new Error("GEMINI_API_KEY is missing");
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
You are an expert technical career mentor.

Create a practical learning roadmap for a software developer.

Current skills:
${currentSkills.join(", ")}

Missing skills:
${missingSkills.join(", ")}

Create a beginner-friendly roadmap that helps the candidate learn
the missing skills.

Include:
1. Learning phase
2. Skills to learn
3. Practical tasks or projects
4. Estimated duration
5. Expected outcome

Use realistic durations.
Do not assume the candidate already knows missing skills.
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
                        totalDuration: { type: "string" },
                        roadmap: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    phase: { type: "string" },
                                    skills: {
                                        type: "array",
                                        items: { type: "string" }
                                    },
                                    tasks: {
                                        type: "array",
                                        items: { type: "string" }
                                    },
                                    duration: { type: "string" },
                                    outcome: { type: "string" }
                                },
                                required: [
                                    "phase",
                                    "skills",
                                    "tasks",
                                    "duration",
                                    "outcome"
                                ]
                            }
                        }
                    },
                    required: ["totalDuration", "roadmap"]
                }
            }
        ]
    });

    const result = interaction.output_text;

    if (!result) {
        throw new Error("Gemini returned an empty response");
    }

    return JSON.parse(result);
};
