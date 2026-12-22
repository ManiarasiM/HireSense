
import { useEffect, useState } from "react";
import { FileText, Trash2, RefreshCw } from "lucide-react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function MyResumes() {
    const [resumes, setResumes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();
    
    const fetchResumes = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/resumes/my-resumes");
            setResumes(response.data.resumes);

        } catch (err) {
            setError("Failed to load resumes");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchResumes();
    }, []);

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this resume?"
        );

        if (!confirmed) return;

        try {
            await API.delete(`/resumes/${id}`);

            setResumes((previous) =>
                previous.filter((resume) => resume._id !== id)
            );

        } catch (err) {
            setError("Failed to delete resume");
        }
    };

    return (
        <div className="resumes-page">
            <div className="resumes-header">
                <div>
                    <h1>My Resumes</h1>
                    <p>View and manage your analyzed resumes.</p>
                </div>

                <button onClick={fetchResumes} className="refresh-button">
                    <RefreshCw size={18} />
                    Refresh
                </button>
            </div>

            {loading && <p>Loading resumes...</p>}

            {error && <p className="error-message">{error}</p>}

            {!loading && !error && resumes.length === 0 && (
                <p>No resumes found. Upload your first resume!</p>
            )}

            <div className="resume-list">
                {resumes.map((resume) => (
                    <div
                        className="resume-item"
                        key={resume._id}
                        onClick={() => navigate(`/resume/${resume._id}`)}
                        style={{ cursor: "pointer" }}
                    >
                        <FileText size={32} />

                        <div className="resume-info">
                            <h3>{resume.fileName}</h3>

                            <p>
                                Analyzed on:{" "}
                                {new Date(resume.createdAt).toLocaleDateString()}
                            </p>
                        </div>

                        <div className="resume-score">
                            <strong>{resume.overallScore}/100</strong>
                            <span>AI Score</span>
                        </div>

                        <button
                            className="delete-button"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(resume._id);
                            }}
                            title="Delete resume"
                        >
                            <Trash2 size={20} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default MyResumes;
