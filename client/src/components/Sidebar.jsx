import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaTasks, FaCalendarAlt, FaUser, FaSignOutAlt, FaArchive } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import clsx from 'clsx';

const Sidebar = () => {
    const { pathname } = useLocation();
    const { logout } = useAuth();

    const links = [
        { name: 'Dashboard', path: '/', icon: FaHome },
        { name: 'Tasks', path: '/tasks', icon: FaTasks },
        { name: 'Calendar', path: '/calendar', icon: FaCalendarAlt },
        { name: 'Archive', path: '/archive', icon: FaArchive },
        { name: 'Profile', path: '/profile', icon: FaUser },
    ];

    return (
        <div className="h-screen w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col fixed left-0 top-0">
            <div className="h-16 flex items-center justify-center border-b border-gray-200 dark:border-gray-700">
                <h1 className="text-2xl font-bold text-primary-600">GoalTracker</h1>
            </div>
            <nav className="flex-1 overflow-y-auto py-4">
                <ul className="space-y-2 px-2">
                    {links.map((link) => (
                        <li key={link.name}>
                            <Link
                                to={link.path}
                                className={clsx(
                                    'flex items-center px-4 py-3 rounded-lg transition-colors',
                                    pathname === link.path
                                        ? 'bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-white'
                                        : 'text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white'
                                )}
                            >
                                <link.icon className="w-5 h-5 mr-3" />
                                <span className="font-medium">{link.name}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <button
                    onClick={logout}
                    className="flex items-center w-full px-4 py-3 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-red-400"
                >
                    <FaSignOutAlt className="w-5 h-5 mr-3" />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
