import { useState, useEffect } from 'react';
import API from '../services/api';
import TaskList from '../components/TaskList';

const Archive = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchArchivedTasks = async () => {
        try {
            const { data } = await API.get('/tasks/archived');
            setTasks(data);
        } catch (error) {
            console.error('Failed to fetch archived tasks:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchArchivedTasks();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to permanently delete this task?')) {
            try {
                await API.delete(`/tasks/${id}`);
                fetchArchivedTasks();
            } catch (error) {
                console.error('Failed to delete task:', error);
            }
        }
    };

    // We can reuse TaskList but disable some actions or handle them differently
    // For archive, we might want to "Unarchive" instead of "Archive" again.
    // But for now, I'll just allow delete.
    // Ideally I should add an "Unarchive" endpoint and button.

    const handleUnarchive = async (id) => {
        // Need to implement unarchive in backend or just update status to Pending
        try {
            // Reusing updateTask endpoint
            await API.put(`/tasks/${id}`, { status: 'Pending' });
            fetchArchivedTasks();
        } catch (error) {
            console.error('Failed to unarchive task:', error);
        }
    }

    if (loading) return <div>Loading...</div>;

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Archived Tasks</h2>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700">
                <p className="text-gray-500 dark:text-gray-400">These tasks are archived. You can restore them or permanently delete them.</p>
            </div>

            {/* Custom list or reuse TaskList with modified handlers */}
            <TaskList
                tasks={tasks}
                onComplete={() => { }} // Disable complete
                onDelete={handleDelete}
                onArchive={handleUnarchive} // Use archive button as unarchive for now, or add a new prop
                onEdit={() => { }} // Disable edit
            />
        </div>
    );
};

export default Archive;
