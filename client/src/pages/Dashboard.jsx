import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

import {
    LayoutDashboard,
    FileText,
    Target,
    Briefcase,
    LogOut,
    Sparkles,
    BookOpen,
    Brain
} from "lucide-react";

import ResumeUpload from "../components/ResumeUpload";
import { Link } from "react-router-dom";

function Dashboard() {

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const [resumeCount, setResumeCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [stats, setStats] = useState({
    totalResumes: 0,
    totalApplications: 0,
    interviews: 0,
    selected: 0
    });

    // const handleUploadSuccess = () => {
    // setResumeCount((previousCount) => previousCount + 1);
    // };
    const handleUploadSuccess = () => {
        setStats((previous) => ({
            ...previous,
            totalResumes: previous.totalResumes + 1
        }));
    };
    useEffect(() => {
        const fetchResumes = async () => {
            try {
                const response = await API.get("/resumes/my-resumes");
                console.log("Resume API Response:", response.data);

                const statsResponse = await API.get("/users/dashboard-stats");
                setStats(statsResponse.data.stats);

                setResumeCount(response.data.count);
            } catch (err) {
              console.log("Resume API Error:", err.response?.data || err.message);

              setError(
                err.response?.data?.message ||
                "Failed to load resume history"
              );
            } finally {
                setLoading(false);
            }
        };

        fetchResumes();
    }, []);

    return (
        <div className="dashboard-container">

            {/* Sidebar */}
            <aside className="sidebar">
                <h2 className="brand">
                    <Sparkles size={24} />
                    HireSense AI
                </h2>

                <nav>
                    <a className="nav-item active">
                        <LayoutDashboard size={20} />
                        Dashboard
                    </a>

                    <Link to="/my-resumes" className="nav-item">
                        <FileText size={20} />
                        My Resumes
                    </Link>

                    <Link to="/job-matching" className="nav-item">
                        <Target size={20} />
                        Job Matching
                    </Link>

                    <Link to="/skill-roadmap" className="nav-item">
                        <BookOpen size={20} />
                        Skill Roadmap
                    </Link>

                    <Link to="/interview-preparation" className="nav-item">
                        <Brain size={20} />
                        Interview Preparation
                    </Link>

                    <Link to="/applications" className="nav-item">
                        <Briefcase size={20} />
                        Applications
                    </Link>
                </nav>

                <button className="logout-button" onClick={handleLogout}>
                    <LogOut size={20} />
                    Logout
                </button>
            </aside>

            {/* Main Content */}
            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <h1>Dashboard</h1>
                        <p>Welcome back, {user?.name || "User"}!</p>
                    </div>
                </header>

                <section className="welcome-card">
                    <div>
                        <h2>Build a stronger career with AI</h2>
                        <p>
                            Analyze your resume, identify skill gaps,
                            and find better job opportunities.
                        </p>
                    </div>

                    <Sparkles size={55} />
                </section>
                {error && <p className="error-message">{error}</p>}

                {/* Summary Cards */}
                <section className="stats-grid">
                    <div className="stat-card">
                        <FileText size={25} />
                        <h3>{loading ? "..." : stats.totalResumes}</h3>
                        <p>Resumes Analyzed</p>
                    </div>

                    <div className="stat-card">
                        <Target size={25} />
                        <h3>{loading ? "..." : stats.totalApplications}</h3>
                        <p>Applications Tracked</p>
                    </div>

                    <div className="stat-card">
                        <Briefcase size={25} />
                        <h3>{loading ? "..." : stats.interviews}</h3>
                        <p>Interviews</p>
                    </div>

                    <div className="stat-card">
                        <Sparkles size={25} />
                        <h3>{loading ? "..." : stats.selected}</h3>
                        <p>Selected</p>
                    </div>
                </section>

                {/* Resume Upload Placeholder */}
                <section className="dashboard-section">
                    <h2>Get Started</h2>

                    <div className="upload-card">
                        <FileText size={40} />

                        <h3>Analyze Your Resume</h3>

                        <p>
                            Upload your resume and let AI evaluate
                            your skills, experience, and strengths.
                        </p>

                        <ResumeUpload onUploadSuccess={handleUploadSuccess} />
                    </div>
                </section>

            </main>
        </div>
    );
}

export default Dashboard;