const UserProfile = require("../models/UserProfile");
const {generateProfileSummary} = require('../services/profileSummary');
const {generateEmbedding} = require('../services/ai/embeddings');
const saveProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const profileData = req.body
        const summary =  generateProfileSummary(profileData);
        const embedding = await generateEmbedding(summary);
        const profile = await UserProfile.findOneAndUpdate(
            { userId },
            {
                $set: {
                    ...req.body,   // sirf aaye huye fields update honge
                    userId,
                    aiEmbedding: embedding
                }
            },
            {
                new: true,
                upsert: true,
                runValidators: true
            }
        );

        res.status(200).json({
            success: true,
            message: "Profile saved successfully",
            data: profile
        });

    } catch (e) {
        console.error("SAVE PROFILE ERROR:", e);
        res.status(500).json({
            success: false,
            message: "Failed to save profile"
        });
    }
};

const getProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const profile = await UserProfile.findOne({ userId });

        if (!profile) {
            return res.status(404).json({
                success: false,
                message: "Profile not found"
            });
        }

        res.status(200).json({
            success: true,
            data: profile
        });
    } catch (e) {
        console.error(e);
        res.status(500).json({
            success: false,
            message: "Failed to get profile"
        });
    }
};

module.exports = { getProfile, saveProfile };
