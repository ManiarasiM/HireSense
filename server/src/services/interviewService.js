
import { GoogleGenAI } from "@google/genai";

export const generateInterviewQuestions = async (
    resumeText,
    jobRole
) => {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
        throw new Error("GEMINI_API_KEY is missing");
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
You are an experienced technical interviewer and career coach.

Generate interview preparation questions based on the candidate's resume
and target job role.

TARGET JOB ROLE:
${jobRole}

CANDIDATE RESUME:
${resumeText}

Generate:
1. Five technical questions based on the candidate's skills.
2. Three HR questions.
3. Two experience-based questions.
4. A suggested answer for each question.
5. Difficulty level: Beginner, Intermediate, or Advanced.

Rules:
- Use the candidate's actual resume experience.
- Do not invent projects, skills, or qualifications.
- Keep answers clear and suitable for interview preparation.
- Make questions relevant to the target job role.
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
                        jobRole: { type: "string" },
                        technicalQuestions: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    question: { type: "string" },
                                    answer: { type: "string" },
                                    difficulty: { type: "string" }
                                },
                                required: ["question", "answer", "difficulty"]
                            }
                        },
                        hrQuestions: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    question: { type: "string" },
                                    answer: { type: "string" },
                                    difficulty: { type: "string" }
                                },
                                required: ["question", "answer", "difficulty"]
                            }
                        },
                        experienceQuestions: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    question: { type: "string" },
                                    answer: { type: "string" },
                                    difficulty: { type: "string" }
                                },
                                required: ["question", "answer", "difficulty"]
                            }
                        }
                    },
                    required: [
                        "jobRole",
                        "technicalQuestions",
                        "hrQuestions",
                        "experienceQuestions"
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
};
