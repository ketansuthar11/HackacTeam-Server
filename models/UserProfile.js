const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    expertise: {
        type: String,
        enum: ["Beginner", "Intermediate", "Expert"],
        required: true
    }
}, { _id: false })


const UserProfileSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    basicInfo: {
        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            lowercase: true,
        },
        mobile: {
            type: String,
            required: true
        },
        college: {
            type: String,
            required: true
        },
        location: {
            type: String,
            required: true
        }
    },
    experience: {
        years: {
            type: Number,
            enum: [0, 2, 3],   // 0–1, 1–3, 3+
            required: true
        },
        pastHackathons: {
            type: String,
            default: ""
        },
        githubLink: {
            type: String,
            default: ""
        }
    },
    preferences: {
        role: {
            type: String,
            required: true
        },
        teamSize: {
            type: Number,
            enum: [2, 4, 6],   // 2–3, 4–5, 6+
            required: true
        },
        mode: {
            type: String,
            enum: ["online", "offline", "both"],
            required: true
        },
    },
    skills: {
        type: [SkillSchema],
        default: []
    }
    ,
    aiEmbedding: {
        type: [Number],   // 384 numbers
        default: []
    }
}, { timestamps: true })

module.exports = mongoose.model('UserProfile',UserProfileSchema)