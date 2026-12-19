const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },

    password: {
        type: String,
        required: true
    },

    // 🔐 حقول استعادة كلمة المرور
    passwordResetToken: {
        type: String,
        default: undefined
    },

    passwordResetExpires: {
        type: Date,
        default: undefined
    },

    completedSteps: {
        type: [Number],
        default: []
    },

progressByCareer: {
    type: mongoose.Schema.Types.Mixed,
    default: () => ({
        web: [],
        ai: [],
        business: []
    })
},

achievements: {
    type: [String],
    default: []
},

xp: {
    type: Number,
    default: 0
},

// إنجازات مستقلة لكل مسار
achievementsByCareer: {
    type: mongoose.Schema.Types.Mixed,
    default: () => ({
        web: [],
        ai: [],
        business: []
    })
},

// نقاط XP مستقلة لكل مسار
xpByCareer: {
    type: mongoose.Schema.Types.Mixed,
    default: () => ({
        web: 0,
        ai: 0,
        business: 0
    })
},
        aiMentorProgress: {
        masteredTopics: {
            type: [String],
            default: []
        },
        practiceTopics: {
            type: [String],
            default: []
        },
        difficultyLevel: {
            type: Number,
            default: 1,
            min: 1,
            max: 5
        },
        correctAnswers: {
            type: Number,
            default: 0
        },
        totalAttempts: {
            type: Number,
            default: 0
        }

    },
    // مشاريع المستخدم وتقارير مراجعتها
projects: {
    type: [
        {
            projectId: {
                type: String,
                required: true
            },
            projectTitle: {
                type: String,
                required: true
            },
            career: {
                type: String,
                default: "web"
            },
            code: {
                type: String,
                required: true
            },
            review: {
                type: String,
                default: ""
            },
            score: {
                type: Number,
                default: 0
            },
            submittedAt: {
                type: Date,
                default: Date.now
            }
        }
    ],
    default: []
},
    favoriteProjects: {
        type: [
            {
                projectId: {
                    type: String,
                    required: true
                },
                career: {
                    type: String,
                    required: true
                },
                addedAt: {
                    type: Date,
                    default: Date.now
                }
            }
        ],
        default: []
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("User", userSchema);