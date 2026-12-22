
import { useEffect, useState } from "react";
import API from "../services/api";
import { BookOpen, Sparkles, Clock, Target } from "lucide-react";

function SkillRoadmap() {
    const [resumes, setResumes] = useState([]);
    const [resumeId, setResumeId] = useState("");
    const [roadmap, setRoadmap] = useState(null);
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
        setRoadmap(null);

        try {
            const response = await API.post("/skill-roadmap", {
                resumeId
            });

            setRoadmap(response.data.roadmap);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to generate roadmap"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="roadmap-page">
            <h1><BookOpen size={28} /> AI Skill Roadmap</h1>

            <p className="page-subtitle">
                Generate a personalized learning roadmap based on your resume.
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

                <button
                    type="submit"
                    className="primary-button"
                    disabled={loading || resumes.length === 0}
                >
                    <Sparkles size={18} />
                    {loading ? "Generating..." : "Generate Roadmap"}
                </button>
            </form>

            {error && <p className="error-message">{error}</p>}

            {roadmap && (
                <section className="roadmap-results">
                    <h2>Your Learning Roadmap</h2>

                    <p className="roadmap-duration">
                        <Clock size={18} />
                        Total Duration: {roadmap.totalDuration}
                    </p>

                    {roadmap.roadmap.map((phase, index) => (
                        <div className="details-card" key={index}>
                            <h3>
                                <Target size={20} />
                                {phase.phase}
                            </h3>

                            <p><strong>Duration:</strong> {phase.duration}</p>

                            <h4>Skills to Learn</h4>
                            {phase.skills.map((skill, i) => (
                                <p key={i}>• {skill}</p>
                            ))}

                            <h4>Practical Tasks</h4>
                            {phase.tasks.map((task, i) => (
                                <p key={i}>• {task}</p>
                            ))}

                            <h4>Expected Outcome</h4>
                            <p>{phase.outcome}</p>
                        </div>
                    ))}
                </section>
            )}
        </div>
    );
}

export default SkillRoadmap;
