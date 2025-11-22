import { useState, useEffect } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import TaskList from '../components/TaskList';
import TaskModal from '../components/TaskModal';
import ConfirmationModal from '../components/ConfirmationModal';
import { FaPlus, FaFilter, FaSearch } from 'react-icons/fa';

const Tasks = () => {
    const { refreshUser } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [filteredTasks, setFilteredTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentTask, setCurrentTask] = useState(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [taskToDelete, setTaskToDelete] = useState(null);

    // Filters
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [priorityFilter, setPriorityFilter] = useState('All');
    const [typeFilter, setTypeFilter] = useState('All');

    const fetchTasks = async () => {
        try {
            const { data } = await API.get('/tasks');
            setTasks(data);
            setFilteredTasks(data);
        } catch (error) {
            console.error('Failed to fetch tasks:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    useEffect(() => {
        let result = tasks;

        if (search) {
            result = result.filter(t => t.title.toLowerCase().includes(search.toLowerCase()));
        }
        if (statusFilter !== 'All') {
            result = result.filter(t => t.status === statusFilter);
        }
        if (priorityFilter !== 'All') {
            result = result.filter(t => t.priority === priorityFilter);
        }
        if (typeFilter !== 'All') {
            result = result.filter(t => t.type === typeFilter);
        }

        setFilteredTasks(result);
    }, [tasks, search, statusFilter, priorityFilter, typeFilter]);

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

    const handleComplete = async (id) => {
        // Optimistic update
        const updateTaskStatus = (taskList) =>
            taskList.map(task =>
                task._id === id
                    ? { ...task, status: task.status === 'Completed' ? 'Pending' : 'Completed' }
                    : task
            );

        setTasks(prev => updateTaskStatus(prev));
        setFilteredTasks(prev => updateTaskStatus(prev));

        try {
            await API.patch(`/tasks/${id}/complete`);
            fetchTasks();
            refreshUser(); // Update streak
        } catch (error) {
            console.error('Failed to complete task:', error);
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

    const openModal = (task = null) => {
        setCurrentTask(task);
        setIsModalOpen(true);
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Tasks</h2>
                <button
                    onClick={() => openModal()}
                    className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                    <FaPlus className="w-4 h-4 mr-2" />
                    Add Task
                </button>
            </div>

            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 space-y-4">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <FaSearch className="absolute left-3 top-3 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-4 overflow-x-auto pb-2 md:pb-0">
                        <select
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="All">All Status</option>
                            <option value="Pending">Pending</option>
                            <option value="Completed">Completed</option>
                            <option value="Overdue">Overdue</option>
                        </select>
                        <select
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            value={priorityFilter}
                            onChange={(e) => setPriorityFilter(e.target.value)}
                        >
                            <option value="All">All Priority</option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                        <select
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                        >
                            <option value="All">All Types</option>
                            <option value="Personal">Personal</option>
                            <option value="Work">Work</option>
                            <option value="Study">Study</option>
                            <option value="Health">Health</option>
                        </select>
                    </div>
                </div>
            </div>

            <TaskList
                tasks={filteredTasks}
                onComplete={handleComplete}
                onDelete={confirmDelete}
                onArchive={handleArchive}
                onEdit={openModal}
            />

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
        </div>
    );
};

export default Tasks;
