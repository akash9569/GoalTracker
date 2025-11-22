import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { FaUser, FaEnvelope, FaLock, FaCamera, FaBriefcase, FaMapMarkerAlt, FaGlobe, FaGithub, FaLinkedin, FaTwitter, FaEdit, FaSave, FaTimes } from 'react-icons/fa';

const Profile = () => {
    const { user, updateProfile } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        bio: '',
        jobTitle: '',
        location: '',
        website: '',
        socialLinks: { github: '', linkedin: '', twitter: '' },
        profilePicture: '',
        password: '',
        confirmPassword: ''
    });

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (user) {
            setFormData(prev => ({
                ...prev,
                name: user.name || '',
                email: user.email || '',
                bio: user.bio || '',
                jobTitle: user.jobTitle || '',
                location: user.location || '',
                website: user.website || '',
                socialLinks: {
                    github: user.socialLinks?.github || '',
                    linkedin: user.socialLinks?.linkedin || '',
                    twitter: user.socialLinks?.twitter || ''
                },
                profilePicture: user.profilePicture || ''
            }));
        }
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            setFormData(prev => ({
                ...prev,
                [parent]: { ...prev[parent], [child]: value }
            }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        setLoading(true);

        if (formData.password && formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            setLoading(false);
            return;
        }

        try {
            await updateProfile({
                name: formData.name,
                email: formData.email,
                bio: formData.bio,
                jobTitle: formData.jobTitle,
                location: formData.location,
                website: formData.website,
                socialLinks: formData.socialLinks,
                profilePicture: formData.profilePicture,
                password: formData.password || undefined,
            });
            setMessage('Profile updated successfully');
            setFormData(prev => ({ ...prev, password: '', confirmPassword: '' }));
            setIsEditing(false);
        } catch (err) {
            setError(err.response?.data?.message || 'Update failed');
        } finally {
            setLoading(false);
        }
    };

    const handleExport = async () => {
        try {
            const { data } = await API.get('/data/export');
            const jsonString = `data:text/json;chatset=utf-8,${encodeURIComponent(
                JSON.stringify(data)
            )}`;
            const link = document.createElement("a");
            link.href = jsonString;
            link.download = "tasks_export.json";
            link.click();
        } catch (error) {
            console.error("Export failed", error);
            setError("Export failed");
        }
    }

    const handleImport = async (e) => {
        const fileReader = new FileReader();
        fileReader.readAsText(e.target.files[0], "UTF-8");
        fileReader.onload = async (e) => {
            try {
                const tasks = JSON.parse(e.target.result);
                await API.post('/data/import', tasks);
                setMessage("Tasks imported successfully!");
            } catch (error) {
                console.error("Import failed", error);
                setError("Import failed. Invalid JSON.");
            }
        };
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Profile Header Card */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                {/* Cover Image Pattern */}
                <div className="h-32 bg-gradient-to-r from-primary-500 to-purple-600 relative">
                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '20px 20px' }}></div>
                    {!isEditing && (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg backdrop-blur-sm transition-all flex items-center text-sm font-medium"
                        >
                            <FaEdit className="mr-2" /> Edit Profile
                        </button>
                    )}
                </div>

                <div className="px-8 pb-8 relative">
                    {/* Profile Picture */}
                    <div className="relative -mt-16 mb-6 inline-block">
                        <div className="w-32 h-32 rounded-full ring-4 ring-white dark:ring-gray-800 overflow-hidden bg-white dark:bg-gray-700 flex items-center justify-center shadow-lg">
                            {formData.profilePicture ? (
                                <img src={formData.profilePicture} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                <span className="text-4xl font-bold text-primary-500">{formData.name?.charAt(0).toUpperCase()}</span>
                            )}
                        </div>
                        {isEditing && (
                            <div className="absolute bottom-2 right-2 bg-primary-500 text-white p-2 rounded-full shadow-lg cursor-pointer hover:bg-primary-600 transition-colors">
                                <FaCamera className="w-4 h-4" />
                            </div>
                        )}
                    </div>

                    {/* Profile Info */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{formData.name}</h1>
                            <div className="flex flex-wrap gap-4 text-gray-600 dark:text-gray-400 text-sm">
                                {formData.jobTitle && (
                                    <span className="flex items-center"><FaBriefcase className="mr-2" />{formData.jobTitle}</span>
                                )}
                                {formData.location && (
                                    <span className="flex items-center"><FaMapMarkerAlt className="mr-2" />{formData.location}</span>
                                )}
                                {formData.website && (
                                    <a href={formData.website} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-primary-500 transition-colors">
                                        <FaGlobe className="mr-2" />Website
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex gap-3">
                            {formData.socialLinks.github && (
                                <a href={formData.socialLinks.github} target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                                    <FaGithub className="w-5 h-5" />
                                </a>
                            )}
                            {formData.socialLinks.linkedin && (
                                <a href={formData.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors">
                                    <FaLinkedin className="w-5 h-5" />
                                </a>
                            )}
                            {formData.socialLinks.twitter && (
                                <a href={formData.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="p-2 bg-sky-50 dark:bg-sky-900/30 rounded-lg text-sky-500 dark:text-sky-400 hover:bg-sky-100 dark:hover:bg-sky-900/50 transition-colors">
                                    <FaTwitter className="w-5 h-5" />
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Bio */}
                    {formData.bio && (
                        <div className="mt-6 text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl">
                            {formData.bio}
                        </div>
                    )}
                </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center">
                    <div className="p-3 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-lg mr-4">
                        <span className="text-2xl">🔥</span>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Current Streak</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{user?.streak || 0} Days</p>
                    </div>
                </div>
                {/* Add more stats here if available in user object */}
            </div>

            {/* Edit Form */}
            {isEditing && (
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 animate-fade-in">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">Edit Profile</h3>
                        <button onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-gray-500">
                            <FaTimes />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {message && <div className="p-4 bg-green-50 text-green-700 rounded-lg">{message}</div>}
                        {error && <div className="p-4 bg-red-50 text-red-700 rounded-lg">{error}</div>}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Job Title</label>
                                <input
                                    type="text"
                                    name="jobTitle"
                                    value={formData.jobTitle}
                                    onChange={handleChange}
                                    placeholder="e.g. Senior Developer"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Location</label>
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="e.g. San Francisco, CA"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Bio</label>
                            <textarea
                                name="bio"
                                value={formData.bio}
                                onChange={handleChange}
                                rows="3"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Website</label>
                            <input
                                type="url"
                                name="website"
                                value={formData.website}
                                onChange={handleChange}
                                placeholder="https://yourwebsite.com"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">GitHub URL</label>
                                <input
                                    type="url"
                                    name="socialLinks.github"
                                    value={formData.socialLinks.github}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">LinkedIn URL</label>
                                <input
                                    type="url"
                                    name="socialLinks.linkedin"
                                    value={formData.socialLinks.linkedin}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Twitter URL</label>
                                <input
                                    type="url"
                                    name="socialLinks.twitter"
                                    value={formData.socialLinks.twitter}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Profile Picture URL</label>
                            <input
                                type="text"
                                name="profilePicture"
                                value={formData.profilePicture}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            />
                        </div>

                        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                            <h4 className="text-md font-medium text-gray-900 dark:text-white mb-4">Change Password</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">New Password</label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Confirm Password</label>
                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end gap-4">
                            <button
                                type="button"
                                onClick={() => setIsEditing(false)}
                                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center"
                            >
                                {loading ? 'Saving...' : <><FaSave className="mr-2" /> Save Changes</>}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Data Management */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Data Management</h3>
                <div className="flex flex-wrap gap-4">
                    <button onClick={handleExport} className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors">
                        Export Data (JSON)
                    </button>
                    <label className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700 cursor-pointer transition-colors">
                        Import Data (JSON)
                        <input type="file" className="hidden" accept=".json" onChange={handleImport} />
                    </label>
                </div>
            </div>
        </div>
    );
};

export default Profile;
