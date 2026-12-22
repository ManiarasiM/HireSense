
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, FileText, Sparkles } from "lucide-react";
import API from "../services/api";

function ResumeDetails() {
    const { id } = useParams();

    const [resume, setResume] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchResume = async () => {
            try {
                const response = await API.get("/resumes/my-resumes");

                const selectedResume = response.data.resumes.find(
                    (item) => item._id === id
                );

                if (!selectedResume) {
                    setError("Resume not found");
                } else {
                    setResume(selectedResume);
                }

            } catch (err) {
                setError("Failed to load resume details");
            } finally {
                setLoading(false);
            }
        };

        fetchResume();
    }, [id]);

    if (loading) return <p>Loading resume analysis...</p>;
    if (error) return <p className="error-message">{error}</p>;

    return (
        <div className="resume-details-page">

            <Link to="/my-resumes" className="back-link">
                <ArrowLeft size={18} />
                Back to My Resumes
            </Link>

            <header className="details-header">
                <div>
                    <h1>{resume.fileName}</h1>
                    <p>AI Resume Analysis Report</p>
                </div>

                <div className="score-circle">
                    <Sparkles size={20} />
                    <h2>{resume.overallScore}/100</h2>
                    <span>Resume Score</span>
                </div>
            </header>

            <section className="details-card">
                <h2>Professional Summary</h2>
                <p>{resume.professionalSummary}</p>
            </section>

            <section className="details-card">
                <h2>Technical Skills</h2>
                <div className="skills-list">
                    {resume.technicalSkills.map((skill, index) => (
                        <span key={index}>{skill}</span>
                    ))}
                </div>
            </section>

            <section className="details-card">
                <h2>Soft Skills</h2>
                <div className="skills-list">
                    {resume.softSkills.map((skill, index) => (
                        <span key={index}>{skill}</span>
                    ))}
                </div>
            </section>

            <section className="details-grid">

                <div className="details-card">
                    <h2>Strengths</h2>
                    {resume.strengths.map((item, index) => (
                        <p className="detail-item" key={index}>
                            ✓ {item}
                        </p>
                    ))}
                </div>

                <div className="details-card">
                    <h2>Weaknesses</h2>
                    {resume.weaknesses.map((item, index) => (
                        <p className="detail-item" key={index}>
                            • {item}
                        </p>
                    ))}
                </div>

                <div className="details-card">
                    <h2>Missing Skills</h2>
                    {resume.missingSkills.map((item, index) => (
                        <p className="detail-item" key={index}>
                            • {item}
                        </p>
                    ))}
                </div>

                <div className="details-card">
                    <h2>Improvement Suggestions</h2>
                    {resume.improvementSuggestions.map((item, index) => (
                        <p className="detail-item" key={index}>
                            • {item}
                        </p>
                    ))}
                </div>

            </section>

            <section className="details-card">
                <h2>Experience Level</h2>
                <p>{resume.experienceLevel}</p>
            </section>

        </div>
    );
}

export default ResumeDetails;
