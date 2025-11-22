import { FaCheckCircle, FaRegCircle, FaTrash, FaEdit, FaArchive } from 'react-icons/fa';
import clsx from 'clsx';
import { format } from 'date-fns';

const TaskList = ({ tasks, onComplete, onDelete, onArchive, onEdit }) => {
    if (!tasks || tasks.length === 0) {
        return (
            <div className="text-center py-10 text-gray-500 dark:text-gray-400">
                No tasks found.
            </div>
        );
    }

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'High': return 'text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400';
            case 'Medium': return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20 dark:text-yellow-400';
            case 'Low': return 'text-green-600 bg-green-50 dark:bg-green-900/20 dark:text-green-400';
            default: return 'text-gray-600 bg-gray-50';
        }
    };

    return (
        <div className="space-y-4">
            {tasks.map((task) => (
                <div
                    key={task._id}
                    className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between group hover:shadow-md transition-shadow"
                >
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={() => onComplete(task._id)}
                            className={clsx(
                                "transition-colors",
                                task.status === 'Completed' ? "text-green-500" : "text-gray-400 hover:text-primary-600"
                            )}
                        >
                            {task.status === 'Completed' ? (
                                <FaCheckCircle className="w-6 h-6" />
                            ) : (
                                <FaRegCircle className="w-6 h-6" />
                            )}
                        </button>
                        <div>
                            <h4 className={clsx(
                                "font-medium text-gray-900 dark:text-white",
                                task.status === 'Completed' && "line-through text-gray-500 dark:text-gray-500"
                            )}>
                                {task.title}
                            </h4>
                            <div className="flex items-center space-x-2 mt-1 text-xs">
                                <span className={clsx("px-2 py-0.5 rounded-full font-medium", getPriorityColor(task.priority))}>
                                    {task.priority}
                                </span>
                                <span className="text-gray-500 dark:text-gray-400">
                                    {task.type}
                                </span>
                                {task.dueDate && (
                                    <span className="text-gray-500 dark:text-gray-400">
                                        • Due {format(new Date(task.dueDate), 'MMM d, yyyy')}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2">
                        <button
                            onClick={() => onEdit(task)}
                            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-full transition-colors"
                        >
                            <FaEdit className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => onArchive(task._id)}
                            className="p-2 text-gray-400 hover:text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 rounded-full transition-colors"
                        >
                            <FaArchive className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => onDelete(task._id)}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
                        >
                            <FaTrash className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TaskList;
