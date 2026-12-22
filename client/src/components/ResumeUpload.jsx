
import { useState } from "react";
import { Upload, FileText, LoaderCircle } from "lucide-react";
import API from "../services/api";

function ResumeUpload({ onUploadSuccess }) {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleUpload = async (e) => {
        e.preventDefault();

        if (!file) {
            setError("Please select a PDF resume");
            return;
        }

        const formData = new FormData();
        formData.append("resume", file);

        setLoading(true);
        setError("");
        setSuccess("");

        try {
            const response = await API.post(
                "/resumes/upload",
                formData
            );

            setSuccess("Resume analyzed successfully!");
            setFile(null);

            if (onUploadSuccess) {
                onUploadSuccess(response.data.resume);
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Resume upload failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="resume-upload">
            <form onSubmit={handleUpload}>
                <label htmlFor="resume-file" className="file-label">
                    <Upload size={32} />

                    <span>
                        {file ? file.name : "Choose your PDF resume"}
                    </span>

                    <small>PDF only · Maximum size 5 MB</small>
                </label>

                <input
                    id="resume-file"
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={(e) => {
                        setFile(e.target.files[0] || null);
                        setError("");
                        setSuccess("");
                    }}
                />

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {success && (
                    <p className="success-message">{success}</p>
                )}

                <button
                    type="submit"
                    className="primary-button"
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <LoaderCircle size={18} />
                            Analyzing Resume...
                        </>
                    ) : (
                        <>
                            <FileText size={18} />
                            Upload & Analyze
                        </>
                    )}
                </button>
            </form>
        </div>
    );
}

export default ResumeUpload;
