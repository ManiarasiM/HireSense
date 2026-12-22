import Resume from "../models/Resume.js";
import Application from "../models/Application.js";

export const getMyProfile = async (req, res) => {
    res.status(200).json({
        success: true,
        message: "Protected profile accessed successfully",
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email
        }
    });
};


export const getDashboardStats = async (req, res) => {
    try {
        const userId = req.user._id;

        const totalResumes = await Resume.countDocuments({
            user: userId
        });

        const totalApplications = await Application.countDocuments({
            user: userId
        });

        const interviews = await Application.countDocuments({
            user: userId,
            applicationStatus: "Interview"
        });

        const selected = await Application.countDocuments({
            user: userId,
            applicationStatus: "Selected"
        });

        return res.status(200).json({
            success: true,
            stats: {
                totalResumes,
                totalApplications,
                interviews,
                selected
            }
        });

    } catch (error) {
        console.error("Dashboard Stats Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard statistics"
        });
    }
};

