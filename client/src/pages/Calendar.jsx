import { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import API from '../services/api';
import TaskList from '../components/TaskList';
import TaskModal from '../components/TaskModal';
import { format } from 'date-fns';

const CalendarPage = () => {
    const [date, setDate] = useState(new Date());
    const [tasks, setTasks] = useState([]);
    const [selectedDateTasks, setSelectedDateTasks] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentTask, setCurrentTask] = useState(null);

    const fetchTasks = async () => {
        try {
            const { data } = await API.get('/tasks');
            setTasks(data);
        } catch (error) {
            console.error('Failed to fetch tasks:', error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    useEffect(() => {
        const filtered = tasks.filter(task => {
            if (!task.dueDate) return false;
            const taskDate = new Date(task.dueDate);
            return taskDate.getDate() === date.getDate() &&
                taskDate.getMonth() === date.getMonth() &&
                taskDate.getFullYear() === date.getFullYear();
        });
        setSelectedDateTasks(filtered);
    }, [date, tasks]);

    const tileContent = ({ date, view }) => {
        if (view === 'month') {
            const hasTasks = tasks.some(task => {
                if (!task.dueDate) return false;
                const taskDate = new Date(task.dueDate);
                return taskDate.getDate() === date.getDate() &&
                    taskDate.getMonth() === date.getMonth() &&
                    taskDate.getFullYear() === date.getFullYear();
            });

            if (hasTasks) {
                return <div className="h-1 w-1 bg-primary-500 rounded-full mx-auto mt-1"></div>;
            }
        }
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

    const handleComplete = async (id) => {
        try {
            await API.patch(`/tasks/${id}/complete`);
            fetchTasks();
        } catch (error) {
            console.error('Failed to complete task:', error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                await API.delete(`/tasks/${id}`);
                fetchTasks();
            } catch (error) {
                console.error('Failed to delete task:', error);
            }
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

    return (
        <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Calendar</h2>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 calendar-wrapper">
                    <Calendar
                        onChange={setDate}
                        value={date}
                        tileContent={tileContent}
                        className="w-full border-none dark:bg-gray-800 dark:text-white"
                    />
                </div>
                <style>{`
          .react-calendar { 
            width: 100%; 
            background: transparent;
            font-family: inherit;
          }
          .react-calendar__tile:enabled:hover,
          .react-calendar__tile:enabled:focus {
            background-color: #e0f2fe;
            color: #0284c7;
            border-radius: 8px;
          }
          .react-calendar__tile--active {
            background: #0ea5e9 !important;
            color: white !important;
            border-radius: 8px;
          }
          .react-calendar__tile--now {
            background: #fef9c3;
            border-radius: 8px;
          }
          .dark .react-calendar__tile:enabled:hover,
          .dark .react-calendar__tile:enabled:focus {
            background-color: #1e293b;
            color: #38bdf8;
          }
          .dark .react-calendar__tile--now {
            background: #854d0e;
            color: white;
          }
          .dark .react-calendar__navigation button {
            color: white;
          }
          .dark .react-calendar__navigation button:enabled:hover,
          .dark .react-calendar__navigation button:enabled:focus {
            background-color: #1e293b;
          }
        `}</style>
            </div>

            <div className="flex-1">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        Tasks for {format(date, 'MMM d, yyyy')}
                    </h3>
                    <button
                        onClick={() => openModal({ dueDate: date.toISOString().split('T')[0] })}
                        className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                    >
                        + Add Task
                    </button>
                </div>

                <TaskList
                    tasks={selectedDateTasks}
                    onComplete={handleComplete}
                    onDelete={handleDelete}
                    onArchive={handleArchive}
                    onEdit={openModal}
                />
            </div>

            <TaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveTask}
                task={currentTask}
            />
        </div>
    );
};

export default CalendarPage;
