import Task from '../models/Task.js';
import User from '../models/User.js';

export const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ user: req.user._id, status: { $ne: 'Archived' } });
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createTask = async (req, res) => {
    const { title, description, dueDate, priority, type } = req.body;

    try {
        const task = new Task({
            user: req.user._id,
            title,
            description,
            dueDate,
            priority,
            type,
        });

        const createdTask = await task.save();
        res.status(201).json(createdTask);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateTask = async (req, res) => {
    const { title, description, dueDate, priority, type, status } = req.body;

    try {
        const task = await Task.findById(req.params.id);

        if (task && task.user.toString() === req.user._id.toString()) {
            task.title = title || task.title;
            task.description = description || task.description;
            task.dueDate = dueDate || task.dueDate;
            task.priority = priority || task.priority;
            task.type = type || task.type;
            task.status = status || task.status;

            const updatedTask = await task.save();
            res.json(updatedTask);
        } else {
            res.status(404).json({ message: 'Task not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (task && task.user.toString() === req.user._id.toString()) {
            await task.deleteOne();
            res.json({ message: 'Task removed' });
        } else {
            res.status(404).json({ message: 'Task not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const toggleTaskCompletion = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (task && task.user.toString() === req.user._id.toString()) {
            task.status = task.status === 'Completed' ? 'Pending' : 'Completed';
            const updatedTask = await task.save();

            // Update Streak Logic
            if (updatedTask.status === 'Completed') {
                const user = await User.findById(req.user._id);
                const today = new Date();
                today.setHours(0, 0, 0, 0);

                const lastCompleted = user.lastCompletedDate ? new Date(user.lastCompletedDate) : null;
                if (lastCompleted) lastCompleted.setHours(0, 0, 0, 0);

                if (!lastCompleted || lastCompleted.getTime() < today.getTime()) {
                    // Check if consecutive day
                    const yesterday = new Date(today);
                    yesterday.setDate(yesterday.getDate() - 1);

                    if (lastCompleted && lastCompleted.getTime() === yesterday.getTime()) {
                        user.streak += 1;
                    } else if (!lastCompleted || lastCompleted.getTime() < yesterday.getTime()) {
                        user.streak = 1;
                    }
                    // If same day, do nothing to streak

                    user.lastCompletedDate = new Date();
                    await user.save();
                }
            } else {
                // Task marked as Pending (Uncompleted)
                const user = await User.findById(req.user._id);
                const today = new Date();
                today.setHours(0, 0, 0, 0);

                // Check if there are any OTHER completed tasks for today
                const completedToday = await Task.countDocuments({
                    user: req.user._id,
                    status: 'Completed',
                    updatedAt: { $gte: today }
                });

                if (completedToday === 0) {
                    // No other tasks completed today, so we should revert the streak
                    const lastCompleted = user.lastCompletedDate ? new Date(user.lastCompletedDate) : null;
                    if (lastCompleted) lastCompleted.setHours(0, 0, 0, 0);

                    // Only revert if the last completion was indeed today
                    if (lastCompleted && lastCompleted.getTime() === today.getTime()) {
                        user.streak = Math.max(0, user.streak - 1);

                        // Revert lastCompletedDate to the previous completed task
                        const previousTask = await Task.findOne({
                            user: req.user._id,
                            status: 'Completed',
                            _id: { $ne: task._id }
                        }).sort({ updatedAt: -1 });

                        user.lastCompletedDate = previousTask ? previousTask.updatedAt : null;
                        await user.save();
                    }
                }
            }

            res.json(updatedTask);
        } else {
            res.status(404).json({ message: 'Task not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const archiveTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (task && task.user.toString() === req.user._id.toString()) {
            task.status = 'Archived';
            const updatedTask = await task.save();
            res.json(updatedTask);
        } else {
            res.status(404).json({ message: 'Task not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const getArchivedTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ user: req.user._id, status: 'Archived' });
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
