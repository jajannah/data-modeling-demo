const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Task = require("../models/Task");


router.post("/create", async (req, res) => {
    try {

        const user = new User({
            name: "John Doe",
            email: "john@example.com"
        });

        const savedUser = await user.save();

        const task = new Task({
            title: "Finish MongoDB Lab",
            description: "Practice Mongoose schemas",
            userId: savedUser._id
        });

        const savedTask = await task.save();

        res.json({
            message: "User and Task Created",
            user: savedUser,
            task: savedTask
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});


router.get("/users", async (req, res) => {
    try {

        const users = await User.find();

        res.json(users);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});


router.get("/tasks", async (req, res) => {
    try {

        const tasks = await Task.find();

        res.json(tasks);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

router.get("/tasks-populated", async (req, res) => {
    try {

        const tasks = await Task.find().populate("userId");

        res.json(tasks);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

module.exports = router;