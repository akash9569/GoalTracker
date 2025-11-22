import { useAuth } from '../context/AuthContext';
import { FaMoon, FaSun } from 'react-icons/fa';
import { useEffect, useState } from 'react';

const Header = () => {
    const { user, updateProfile } = useAuth();
    const [isDark, setIsDark] = useState(user?.theme === 'dark');

    useEffect(() => {
        if (user?.theme) {
            setIsDark(user.theme === 'dark');
        }
    }, [user]);

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    const toggleTheme = async () => {
        const newTheme = isDark ? 'light' : 'dark';
        setIsDark(!isDark);
        await updateProfile({ theme: newTheme });
    };

    return (
        <header className="h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-8 fixed top-0 right-0 left-64 z-10">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
                Welcome back, {user?.name}
            </h2>
            <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-300">🔥 {user?.streak || 0} Day Streak</span>
                </div>
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors"
                >
                    {isDark ? <FaSun className="w-5 h-5" /> : <FaMoon className="w-5 h-5" />}
                </button>
                {user?.profilePicture ? (
                    <img src={user.profilePicture} alt="Profile" className="w-8 h-8 rounded-full" />
                ) : (
                    <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-white font-bold">
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
