import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    dueDate: {
        type: Date,
    },
    priority: {
        type: String,
        enum: ['High', 'Medium', 'Low'],
        default: 'Medium',
    },
    type: {
        type: String,
        default: 'Personal',
    },
    status: {
        type: String,
        enum: ['Pending', 'Completed', 'Overdue', 'Archived'],
        default: 'Pending',
    },
}, { timestamps: true });

const Task = mongoose.model('Task', taskSchema);

export default Task;
