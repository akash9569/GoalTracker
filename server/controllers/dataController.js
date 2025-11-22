import Task from '../models/Task.js';

export const exportData = async (req, res) => {
    try {
        const tasks = await Task.find({ user: req.user._id });
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const importData = async (req, res) => {
    const tasks = req.body;

    if (!Array.isArray(tasks)) {
        return res.status(400).json({ message: 'Invalid data format. Expected an array of tasks.' });
    }

    try {
        const tasksToInsert = tasks.map(task => ({
            ...task,
            user: req.user._id,
            _id: undefined, // Let MongoDB generate new IDs
            createdAt: undefined,
            updatedAt: undefined,
            __v: undefined
        }));

        await Task.insertMany(tasksToInsert);
        res.status(201).json({ message: 'Data imported successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
