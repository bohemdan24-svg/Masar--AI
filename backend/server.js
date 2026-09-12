require("dotenv").config();

const mongoose = require("mongoose");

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

// ==========================================
// POST: إنشاء مهمة
// ==========================================

app.post("/api/tasks", async (req, res) => {

    try {

        const { title, description } = req.body;

        if (!title) {

            return res.status(400).json({
                message: "العنوان مطلوب"
            });

        }

const task = await Task.create({
    title,
    description: description || ""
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

        const tasks = await Task.find();

        console.log("📦 Tasks from MongoDB:", tasks);

        res.status(200).json(tasks);

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});

app.listen(PORT, () => {
    console.log(`🚀 Backend running on http://localhost:${PORT}`);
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