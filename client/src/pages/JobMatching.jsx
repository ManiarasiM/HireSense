
import { useEffect, useState } from "react";
import API from "../services/api";
import { Target, Sparkles } from "lucide-react";

function JobMatching() {
    const [resumes, setResumes] = useState([]);
    const [resumeId, setResumeId] = useState("");
    const [jobDescription, setJobDescription] = useState("");
    const [result, setResult] = useState(null);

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

    const handleMatch = async (e) => {
        e.preventDefault();

        setError("");
        setResult(null);
        setLoading(true);

        try {
            const response = await API.post("/job-match/match", {
                resumeId,
                jobDescription
            });

            setResult(response.data.result);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Job matching failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="job-matching-page">

            <h1>
                <Target size={28} />
                Job Description Matching
            </h1>

            <p className="page-subtitle">
                Compare your resume with a job description using AI.
            </p>

            <form className="matching-form" onSubmit={handleMatch}>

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

                <label>Job Description</label>

                <textarea
                    rows="10"
                    placeholder="Paste the job description here..."
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    required
                />

                <button
                    type="submit"
                    className="primary-button"
                    disabled={loading || resumes.length === 0}
                >
                    <Sparkles size={18} />
                    {loading ? "Analyzing..." : "Analyze Job Match"}
                </button>

                {resumes.length === 0 && (
                    <p>No resumes found. Upload a resume first.</p>
                )}

            </form>

            {error && <p className="error-message">{error}</p>}

            {result && (
                <section className="matching-results">

                    <h2>AI Matching Results</h2>

                    <div className="match-score">
                        <h3>{result.matchScore}%</h3>
                        <p>Overall Match Score</p>
                    </div>

                    <div className="details-card">
                        <h3>Overall Feedback</h3>
                        <p>{result.overallFeedback}</p>
                    </div>

                    <div className="details-card">
                        <h3>Matching Skills</h3>
                        {result.matchedSkills.map((skill, index) => (
                            <p key={index}>✓ {skill}</p>
                        ))}
                    </div>

                    <div className="details-card">
                        <h3>Missing Skills</h3>
                        {result.missingSkills.map((skill, index) => (
                            <p key={index}>• {skill}</p>
                        ))}
                    </div>

                    <div className="details-card">
                        <h3>Experience Match</h3>
                        <p>{result.experienceMatch}</p>
                    </div>

                    <div className="details-card">
                        <h3>Skill Gaps</h3>
                        {result.skillGaps.map((gap, index) => (
                            <p key={index}>• {gap}</p>
                        ))}
                    </div>

                    <div className="details-card">
                        <h3>Recommendations</h3>
                        {result.recommendations.map((item, index) => (
                            <p key={index}>• {item}</p>
                        ))}
                    </div>

                </section>
            )}

        </div>
    );
}

export default JobMatching;
