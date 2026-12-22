
import { useEffect, useState } from "react";
import API from "../services/api";
import {
    Brain,
    Sparkles,
    Code,
    MessageCircle,
    Briefcase
} from "lucide-react";

function InterviewPreparation() {
    const [resumes, setResumes] = useState([]);
    const [resumeId, setResumeId] = useState("");
    const [jobRole, setJobRole] = useState("");
    const [questions, setQuestions] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchResumes = async () => {
            try {
                const response = await API.get("/resumes/my-resumes");
                setResumes(response.data.resumes);
            } catch (err) {
                setError("Failed to load resumes");
            }
        };

        fetchResumes();
    }, []);

    const handleGenerate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setQuestions(null);

        try {
            const response = await API.post("/interview", {
                resumeId,
                jobRole
            });

            setQuestions(response.data.questions);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to generate interview questions"
            );
        } finally {
            setLoading(false);
        }
    };

    const renderQuestions = (items) => (
        items.map((item, index) => (
            <div className="details-card" key={index}>
                <h4>Q{index + 1}. {item.question}</h4>
                <p><strong>Difficulty:</strong> {item.difficulty}</p>
                <h5>Suggested Answer</h5>
                <p>{item.answer}</p>
            </div>
        ))
    );

    return (
        <div className="interview-page">
            <h1><Brain size={28} /> AI Interview Preparation</h1>

            <p className="page-subtitle">
                Prepare for interviews with AI-generated questions based on your resume.
            </p>

            <form className="matching-form" onSubmit={handleGenerate}>
                <label>Select Resume</label>

                <select
                    value={resumeId}
                    onChange={(e) => setResumeId(e.target.value)}
                    required
                >
                    <option value="">Choose a resume</option>

                    {resumes.map((resume) => (
                        <option key={resume._id} value={resume._id}>
                            {resume.fileName}
                        </option>
                    ))}
                </select>

                <label>Target Job Role</label>

                <input
                    type="text"
                    placeholder="Example: Java Backend Developer"
                    value={jobRole}
                    onChange={(e) => setJobRole(e.target.value)}
                    required
                />

                <button
                    type="submit"
                    className="primary-button"
                    disabled={loading || resumes.length === 0}
                >
                    <Sparkles size={18} />
                    {loading ? "Generating..." : "Generate Interview Questions"}
                </button>

                {resumes.length === 0 && <p>No resumes found. Upload a resume first.</p>}
            </form>

            {error && <p className="error-message">{error}</p>}

            {questions && (
                <section className="interview-results">
                    <h2>Interview Questions: {questions.jobRole}</h2>

                    <h3><Code size={20} /> Technical Questions</h3>
                    {renderQuestions(questions.technicalQuestions)}

                    <h3><MessageCircle size={20} /> HR Questions</h3>
                    {renderQuestions(questions.hrQuestions)}

                    <h3><Briefcase size={20} /> Experience-Based Questions</h3>
                    {renderQuestions(questions.experienceQuestions)}
                </section>
            )}
        </div>
    );
}

export default InterviewPreparation;
