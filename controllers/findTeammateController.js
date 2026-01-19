const UserProfile = require("../models/UserProfile");
const cosineSimilarity = require("../utils/cosineSimilarity");

const findTeammates = async (req, res) => {
    try {
        const userId = req.user.id;

        const me = await UserProfile.findOne({ userId });
        if (!me || !me.aiEmbedding?.length) {
            return res.status(400).json({
                success: false,
                message: "Profile embedding not found"
            });
        }

        const users = await UserProfile.find({
            userId: { $ne: userId },
            aiEmbedding: { $exists: true, $ne: [] }
        });

        const matches = users.map(user => {
            const similarity = cosineSimilarity(
                me.aiEmbedding,
                user.aiEmbedding
            );

            return {
                userId: user.userId,
                name: user.basicInfo.name,
                role: user.preferences.role,
                skills: user.skills,
                experience: user.experience.years,
                matchScore: Math.round(similarity * 100)
            };
        });

        matches.sort((a, b) => b.matchScore - a.matchScore);

        res.json({
            success: true,
            data: matches.slice(0, 10)
        });

    } catch (err) {
        console.error("FIND TEAMMATES ERROR:", err);
        res.status(500).json({
            success: false,
            message: "Failed to find teammates"
        });
    }
};

module.exports = { findTeammates };
