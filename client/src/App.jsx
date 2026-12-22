
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import MyResumes from "./pages/MyResumes";
import ResumeDetails from "./pages/ResumeDetails";
import JobMatching from "./pages/JobMatching";
import SkillRoadmap from "./pages/SkillRoadmap";
import InterviewPreparation from "./pages/InterviewPreparation";
import Applications from "./pages/Applications";

import { useAuth } from "./context/AuthContext";

function App() {
    const { isAuthenticated } = useAuth();

    return (
        <Routes>
            <Route
                path="/"
                element={
                    <Navigate
                        to={isAuthenticated ? "/dashboard" : "/login"}
                    />
                }
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                path="/dashboard"
                element={
                    isAuthenticated
                        ? <Dashboard />
                        : <Navigate to="/login" />
                }
            />

            <Route
                path="/my-resumes"
                element={
                    isAuthenticated
                        ? <MyResumes />
                        : <Navigate to="/login" />
                }
            />

            <Route
                path="/resume/:id"
                element={
                    isAuthenticated
                        ? <ResumeDetails />
                        : <Navigate to="/login" />
                }
            />

            <Route
                path="/job-matching"
                element={
                    isAuthenticated
                        ? <JobMatching />
                        : <Navigate to="/login" />
                }
            />

            <Route
                path="/skill-roadmap"
                element={
                    isAuthenticated
                        ? <SkillRoadmap />
                        : <Navigate to="/login" />
                }
            />

            <Route
                path="/interview-preparation"
                element={
                    isAuthenticated
                        ? <InterviewPreparation />
                        : <Navigate to="/login" />
                }
            />

            <Route
                path="/applications"
                element={
                    isAuthenticated
                        ? <Applications />
                        : <Navigate to="/login" />
                }
            />
        </Routes>
    );
}

export default App;
