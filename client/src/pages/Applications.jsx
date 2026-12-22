
import { useEffect, useState } from "react";
import API from "../services/api";
import { Briefcase, Plus, Trash2 } from "lucide-react";

function Applications() {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);

    const [formData, setFormData] = useState({
        companyName: "",
        jobRole: "",
        jobLocation: "",
        applicationStatus: "Applied",
        applicationDate: new Date().toISOString().split("T")[0],
        jobLink: "",
        notes: ""
    });

    const fetchApplications = async () => {
        try {
            const response = await API.get("/applications");
            setApplications(response.data.applications);
        } catch (err) {
            setError("Failed to load applications");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await API.post("/applications", formData);

            setFormData({
                companyName: "",
                jobRole: "",
                jobLocation: "",
                applicationStatus: "Applied",
                applicationDate: new Date().toISOString().split("T")[0],
                jobLink: "",
                notes: ""
            });

            setShowForm(false);
            await fetchApplications();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to add application"
            );
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this application?")) return;

        try {
            await API.delete(`/applications/${id}`);
            setApplications((previous) =>
                previous.filter((item) => item._id !== id)
            );
        } catch (err) {
            setError("Failed to delete application");
        }
    };

    return (
        <div className="applications-page">
            <div className="applications-header">
                <div>
                    <h1><Briefcase size={28} /> Job Applications</h1>
                    <p className="page-subtitle">
                        Track and manage your job applications.
                    </p>
                </div>

                <button
                    className="primary-button"
                    onClick={() => setShowForm(!showForm)}
                >
                    <Plus size={18} />
                    Add Application
                </button>
            </div>

            {error && <p className="error-message">{error}</p>}

            {showForm && (
                <form className="application-form" onSubmit={handleSubmit}>
                    <h2>Add New Application</h2>

                    <input name="companyName" placeholder="Company Name"
                        value={formData.companyName} onChange={handleChange} required />

                    <input name="jobRole" placeholder="Job Role"
                        value={formData.jobRole} onChange={handleChange} required />

                    <input name="jobLocation" placeholder="Job Location"
                        value={formData.jobLocation} onChange={handleChange} />

                    <select name="applicationStatus"
                        value={formData.applicationStatus} onChange={handleChange}>
                        <option>Applied</option>
                        <option>Interview</option>
                        <option>Selected</option>
                        <option>Rejected</option>
                    </select>

                    <input type="date" name="applicationDate"
                        value={formData.applicationDate} onChange={handleChange} />

                    <input name="jobLink" placeholder="Job URL"
                        value={formData.jobLink} onChange={handleChange} />

                    <textarea name="notes" placeholder="Notes"
                        value={formData.notes} onChange={handleChange} />

                    <button className="primary-button" type="submit">
                        Save Application
                    </button>
                </form>
            )}

            {loading ? (
                <p>Loading applications...</p>
            ) : applications.length === 0 ? (
                <p>No applications found. Add your first job application.</p>
            ) : (
                <div className="applications-list">
                    {applications.map((application) => (
                        <div className="application-card" key={application._id}>
                            <div>
                                <h3>{application.jobRole}</h3>
                                <p>{application.companyName}</p>
                                <p>{application.jobLocation}</p>
                                <p>Applied: {new Date(application.applicationDate).toLocaleDateString()}</p>
                                <span className="application-status">
                                    {application.applicationStatus}
                                </span>
                                {application.notes && <p>{application.notes}</p>}
                            </div>

                            <button
                                className="delete-button"
                                onClick={() => handleDelete(application._id)}
                                title="Delete application"
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Applications;
