require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

console.log(
    "🤖 Gemini API Key:",
    process.env.GEMINI_API_KEY ? "✅ موجود" : "❌ غير موجود"
);
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});
const mongoose = require("mongoose");
const User = require("./models/User");
const bcrypt = require("bcryptjs");
const express = require("express");
const cors = require("cors");
const Task = mongoose.model("Task", {
    title: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    completed: {
        type: Boolean,
        default: false
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});
const app = express();

const PORT = 3000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("✅ MongoDB Connected");
    })
    .catch((error) => {
        console.error("❌ MongoDB Connection Error:", error.message);
    });

app.use(express.json());
app.use(cors());
app.use((req, res, next) => {
    console.log("📥 REQUEST:", req.method, req.originalUrl);
    next();
});
// ==========================================
// POST: تسجيل مستخدم جديد
// ==========================================

app.post("/api/auth/register", async (req, res) => {

    try {

        const { name, email, password } = req.body;

        if (!name || !email || !password) {

            return res.status(400).json({
                message: "الاسم والبريد الإلكتروني وكلمة المرور مطلوبة"
            });

        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({
                message: "البريد الإلكتروني مستخدم بالفعل"
            });

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            message: "تم إنشاء الحساب بنجاح",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
    
        res.status(400).json({
            message: error.message
        });

    }

});
// ==========================================
// POST: تسجيل الدخول
// ==========================================

app.post("/api/auth/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {

            return res.status(400).json({
                message: "البريد الإلكتروني وكلمة المرور مطلوبة"
            });

        }

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(401).json({
                message: "البريد الإلكتروني أو كلمة المرور غير صحيحة"
            });

        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {

            return res.status(401).json({
                message: "البريد الإلكتروني أو كلمة المرور غير صحيحة"
            });

        }

        res.status(200).json({
            message: "تم تسجيل الدخول بنجاح",
user: {
    id: user._id,
    name: user.name,
    email: user.email,
    completedSteps: user.completedSteps,
    achievements: user.achievements,
    xp: user.xp
}
        });

} catch (error) {

    console.error("❌ LOGIN ERROR:", error);

    res.status(500).json({
        message: error.message
    });

}
});
// ==========================================
// PUT: حفظ تقدم المستخدم
// ==========================================

app.put("/api/auth/progress/:id", async (req, res) => {

    try {

        const { completedSteps, achievements, xp } = req.body;

        const user = await User.findById(req.params.id);

        if (!user) {

            return res.status(404).json({
                message: "المستخدم غير موجود"
            });

        }

        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            {
                completedSteps: completedSteps || [],
                achievements: achievements || [],
                xp: xp || 0
            },
            {
                new: true,
                runValidators: true
            }
        );

        res.status(200).json({
            message: "تم حفظ التقدم بنجاح",
            user: {
                id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                completedSteps: updatedUser.completedSteps,
                achievements: updatedUser.achievements,
                xp: updatedUser.xp
            }
        });

    } catch (error) {

        console.error("❌ SAVE PROGRESS ERROR:", error);

        res.status(500).json({
            message: error.message
        });

    }
});
// ==========================================
// POST: إنشاء مهمة
// ==========================================

app.post("/api/tasks", async (req, res) => {

    try {

const { title, description, userId } = req.body;

console.log("👤 User ID received:", userId);
        if (!title) {

            return res.status(400).json({
                message: "العنوان مطلوب"
            });

        }

const task = await Task.create({
    title,
    description: description || "",
    userId
});
        res.status(201).json({
            message: "تم إنشاء المهمة بنجاح",
            task
        });

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});
// ==========================================
// GET: جلب المهام
// ==========================================
app.get("/api/tasks", async (req, res) => {

    try {

const { userId } = req.query;

const tasks = await Task.find({ userId });
        console.log("📦 Tasks from MongoDB:", tasks);

        res.status(200).json(tasks);

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});
console.log("📋 ROUTES:", app.router.stack.filter(layer => layer.route).map(layer => `${Object.keys(layer.route.methods).join(",").toUpperCase()} ${layer.route.path}`));
app.post("/api/auth/reset-password", async (req, res) => {

    try {

        const { email, newPassword } = req.body;

        if (!email || !newPassword) {
            return res.status(400).json({
                message: "الإيميل وكلمة المرور الجديدة مطلوبة"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "المستخدم غير موجود"
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;

        await user.save();

        res.status(200).json({
            message: "تم تغيير كلمة المرور بنجاح"
        });

    } catch (error) {

        console.error("❌ RESET PASSWORD ERROR:", error);

        res.status(500).json({
            message: error.message
        });

    }

});
app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Backend running on http://0.0.0.0:${PORT}`);
});
// ==========================================
// 🤖 AI MENTOR
// ==========================================

app.post("/api/ai/mentor", async (req, res) => {

    try {

const { message, history = [] } = req.body;
const safeHistory = Array.isArray(history) ? history : [];

        if (!message || !message.trim()) {

            return res.status(400).json({
                message: "من فضلك اكتب سؤالك"
            });

        }


const contents = [
    ...safeHistory
        .filter(
            (item) =>
                item &&
                ["user", "assistant"].includes(item.role) &&
                typeof item.text === "string"
        )
        .map((item) => ({
            role: item.role === "assistant" ? "model" : "user",
            parts: [{ text: item.text }]
        })),
    {
        role: "user",
        parts: [{ text: message }]
    }
];

const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents,
    config: {
        systemInstruction:
            "أنت Masar AI Mentor، مساعد تعليمي عربي. " +
            "ساعد المتعلم في فهم البرمجة وتطوير الويب بطريقة بسيطة وعملية. " +
            "اشرح خطوة بخطوة، ولا تفترض أن المتعلم خبير."
    }
});
        res.status(200).json({
            reply: response.text
        });

    } catch (error) {

        console.error("❌ Gemini Error:", error);

        res.status(500).json({
            message: "حدث خطأ أثناء التواصل مع AI Mentor"
        });

    }

});
// ==========================================
// PUT: تعديل مهمة
// ==========================================

app.put("/api/tasks/:id", async (req, res) => {

    try {

        const { title, description, completed } = req.body;

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            {
                title,
                description,
                completed
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {

            return res.status(404).json({
                message: "المهمة غير موجودة"
            });

        }

        res.status(200).json({
            message: "تم تعديل المهمة بنجاح",
            task
        });

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});

// ==========================================
// DELETE: حذف مهمة
// ==========================================

app.delete("/api/tasks/:id", async (req, res) => {

    try {

        const task = await Task.findByIdAndDelete(
            req.params.id
        );

        if (!task) {

            return res.status(404).json({
                message: "المهمة غير موجودة"
            });

        }

        res.status(200).json({
            message: "تم حذف المهمة بنجاح",
            task
        });

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});