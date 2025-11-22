import { useState, useEffect } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import StatsCard from '../components/StatsCard';
import TaskList from '../components/TaskList';
import TaskModal from '../components/TaskModal';
import ConfirmationModal from '../components/ConfirmationModal';
import { FaTasks, FaCheckCircle, FaExclamationCircle, FaClock } from 'react-icons/fa';

const Dashboard = () => {
    const { refreshUser } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentTask, setCurrentTask] = useState(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [taskToDelete, setTaskToDelete] = useState(null);

    const fetchTasks = async () => {
        try {
            const { data } = await API.get('/tasks');
            setTasks(data);
        } catch (error) {
            console.error('Failed to fetch tasks:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleComplete = async (id) => {
        // Optimistic update
        setTasks(prevTasks =>
            prevTasks.map(task =>
                task._id === id
                    ? { ...task, status: task.status === 'Completed' ? 'Pending' : 'Completed' }
                    : task
            )
        );

        try {
            await API.patch(`/tasks/${id}/complete`);
            // No need to fetchTasks immediately if optimistic update is correct,
            // but fetching ensures sync with server side logic (like streaks)
            fetchTasks();
            refreshUser(); // Update streak
        } catch (error) {
            console.error('Failed to complete task:', error);
            // Revert on error
            fetchTasks();
        }
    };

    const confirmDelete = (id) => {
        setTaskToDelete(id);
        setIsDeleteModalOpen(true);
    };

    const handleDelete = async () => {
        if (!taskToDelete) return;
        try {
            await API.delete(`/tasks/${taskToDelete}`);
            fetchTasks();
        } catch (error) {
            console.error('Failed to delete task:', error);
        }
    };

    const handleArchive = async (id) => {
        try {
            await API.patch(`/tasks/${id}/archive`);
            fetchTasks();
        } catch (error) {
            console.error('Failed to archive task:', error);
        }
    };

    const handleEdit = (task) => {
        setCurrentTask(task);
        setIsModalOpen(true);
    };

    const handleSaveTask = async (taskData) => {
        try {
            if (taskData._id) {
                await API.put(`/tasks/${taskData._id}`, taskData);
            } else {
                await API.post('/tasks', taskData);
            }
            fetchTasks();
            setIsModalOpen(false);
            setCurrentTask(null);
        } catch (error) {
            console.error('Failed to save task:', error);
        }
    };

    const stats = {
        total: tasks.length,
        completed: tasks.filter(t => t.status === 'Completed').length,
        pending: tasks.filter(t => t.status === 'Pending').length,
        overdue: tasks.filter(t => {
            if (t.status === 'Completed' || !t.dueDate) return false;
            return new Date(t.dueDate) < new Date() && t.status !== 'Completed';
        }).length
    };

    const todaysTasks = tasks.filter(t => {
        if (!t.dueDate) return false;
        const today = new Date();
        const taskDate = new Date(t.dueDate);
        return taskDate.getDate() === today.getDate() &&
            taskDate.getMonth() === today.getMonth() &&
            taskDate.getFullYear() === today.getFullYear();
    });

    if (loading) return <div>Loading...</div>;

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Dashboard</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatsCard title="Total Tasks" value={stats.total} icon={FaTasks} color="bg-blue-500" />
                    <StatsCard title="Completed" value={stats.completed} icon={FaCheckCircle} color="bg-green-500" />
                    <StatsCard title="Pending" value={stats.pending} icon={FaClock} color="bg-yellow-500" />
                    <StatsCard title="Overdue" value={stats.overdue} icon={FaExclamationCircle} color="bg-red-500" />
                </div>
            </div>

            <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Today's Tasks</h3>
                <TaskList
                    tasks={todaysTasks}
                    onComplete={handleComplete}
                    onDelete={confirmDelete}
                    onArchive={handleArchive}
                    onEdit={handleEdit}
                />
            </div>

            <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">All Tasks</h3>
                <TaskList
                    tasks={tasks}
                    onComplete={handleComplete}
                    onDelete={confirmDelete}
                    onArchive={handleArchive}
                    onEdit={handleEdit}
                />
            </div>


            <TaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveTask}
                task={currentTask}
            />

            <ConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleDelete}
                title="Delete Task"
                message="Are you sure you want to delete this task? This action cannot be undone."
            />
        </div >
    );
};

export default Dashboard;
