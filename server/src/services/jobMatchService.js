
import { GoogleGenAI } from "@google/genai";

export const matchResumeWithJob = async (resumeText, jobDescription) => {
    try {
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            throw new Error("GEMINI_API_KEY is missing");
        }

        const ai = new GoogleGenAI({ apiKey });

        const prompt = `
You are an expert technical recruiter and job matching assistant.

Compare the candidate's resume with the job description.

Evaluate:
1. Overall match percentage (0 to 100)
2. Matching technical skills
3. Missing technical skills
4. Matching experience
5. Skill gaps
6. Recommendations to improve the candidate's suitability

Important rules:
- Use only information found in the resume and job description.
- Do not invent candidate qualifications.
- Missing skills must be based on job requirements not demonstrated in the resume.
- Give honest and realistic feedback.
- Return valid JSON matching the requested schema.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}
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
                            matchScore: {
                                type: "integer"
                            },
                            matchedSkills: {
                                type: "array",
                                items: { type: "string" }
                            },
                            missingSkills: {
                                type: "array",
                                items: { type: "string" }
                            },
                            experienceMatch: {
                                type: "string"
                            },
                            skillGaps: {
                                type: "array",
                                items: { type: "string" }
                            },
                            recommendations: {
                                type: "array",
                                items: { type: "string" }
                            },
                            overallFeedback: {
                                type: "string"
                            }
                        },
                        required: [
                            "matchScore",
                            "matchedSkills",
                            "missingSkills",
                            "experienceMatch",
                            "skillGaps",
                            "recommendations",
                            "overallFeedback"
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
        console.error("Job Matching AI Error:", error.message);
        throw error;
    }
};
