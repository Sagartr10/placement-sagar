import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { UserCircle, Mail, Briefcase, Lock, CheckCircle2, Bell, ShieldCheck, Smartphone, Eye, EyeOff } from 'lucide-react';

export default function Profile() {
    const [firstName, setFirstName] = useState(localStorage.getItem('prp_first_name') || 'Jane');
    const [lastName, setLastName] = useState(localStorage.getItem('prp_last_name') || 'Doe');
    const [email, setEmail] = useState(localStorage.getItem('prp_email') || 'jane.doe@example.com');
    const [role, setRole] = useState(localStorage.getItem('prp_role') || 'Frontend Engineer');
    const [activeTab, setActiveTab] = useState('personal');
    const [saved, setSaved] = useState(false);
    const [showPass, setShowPass] = useState(false);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();

        if (activeTab === 'personal') {
            localStorage.setItem('prp_first_name', firstName);
            localStorage.setItem('prp_last_name', lastName);
            localStorage.setItem('prp_email', email);
            localStorage.setItem('prp_role', role);
            window.dispatchEvent(new Event('profile-updated'));
        }

        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    const tabs = [
        { id: 'personal', label: 'Personal Info', icon: UserCircle },
        { id: 'security', label: 'Security', icon: Lock },
        { id: 'notifications', label: 'Notifications', icon: Bell },
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-8 pt-4 pb-12">
            <div>
                <h1 className="text-2xl font-bold text-[#0B1120]">User Profile</h1>
                <p className="mt-1 text-sm text-gray-400">Manage your account settings and personal details.</p>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Navigation */}
                <div className="w-full md:w-64 space-y-1">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-bold ${isActive
                                        ? 'bg-indigo-50 text-indigo-700 shadow-sm shadow-indigo-100/50'
                                        : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600' : 'text-gray-400'}`} />
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* Main Content */}
                <div className="flex-1 space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <Card className="border-gray-100 shadow-sm rounded-xl overflow-hidden">
                        <CardHeader className="border-b border-gray-100 bg-gray-50/50 pb-4">
                            <CardTitle className="text-lg text-gray-900 capitalize">
                                {activeTab === 'personal' ? 'Personal Information' : activeTab}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-6">
                            <form onSubmit={handleSave} className="space-y-6">
                                {activeTab === 'personal' && (
                                    <>
                                        <div className="flex items-center gap-6 mb-8">
                                            <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-2xl ring-4 ring-white shadow-sm uppercase">
                                                {firstName[0]}{lastName[0]}
                                            </div>
                                            <button type="button" className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                                                Change Avatar
                                            </button>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-semibold text-gray-700">First Name</label>
                                                <input
                                                    type="text"
                                                    value={firstName}
                                                    onChange={(e) => setFirstName(e.target.value)}
                                                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-semibold text-gray-700">Last Name</label>
                                                <input
                                                    type="text"
                                                    value={lastName}
                                                    onChange={(e) => setLastName(e.target.value)}
                                                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                                <Mail className="w-4 h-4 text-gray-400" /> Email Address
                                            </label>
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                                <Briefcase className="w-4 h-4 text-gray-400" /> Target Role
                                            </label>
                                            <select
                                                value={role}
                                                onChange={(e) => setRole(e.target.value)}
                                                className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm appearance-none bg-white"
                                            >
                                                <option>Frontend Engineer</option>
                                                <option>Backend Engineer</option>
                                                <option>Fullstack Engineer</option>
                                                <option>Data Scientist</option>
                                                <option>Product Manager</option>
                                            </select>
                                        </div>
                                    </>
                                )}

                                {activeTab === 'security' && (
                                    <div className="space-y-8">
                                        <div className="space-y-4">
                                            <h3 className="text-sm font-bold text-gray-900 border-l-4 border-indigo-500 pl-3">Change Password</h3>
                                            <div className="space-y-4">
                                                <div className="space-y-2">
                                                    <label className="text-sm font-semibold text-gray-700">Old Password</label>
                                                    <input type="password" placeholder="••••••••" className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm" />
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    <div className="space-y-2">
                                                        <label className="text-sm font-semibold text-gray-700">New Password</label>
                                                        <input type={showPass ? "text" : "password"} placeholder="••••••••" className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm" />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-sm font-semibold text-gray-700">Confirm Password</label>
                                                        <input type={showPass ? "text" : "password"} placeholder="••••••••" className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm" />
                                                    </div>
                                                </div>
                                                <button type="button" onClick={() => setShowPass(!showPass)} className="text-xs font-bold text-indigo-600 flex items-center gap-1 hover:text-indigo-700">
                                                    {showPass ? <><EyeOff className="w-3 h-3" /> Hide Passwords</> : <><Eye className="w-3 h-3" /> Show Passwords</>}
                                                </button>
                                            </div>
                                        </div>

                                        <div className="pt-8 border-t border-gray-100">
                                            <h3 className="text-sm font-bold text-gray-900 border-l-4 border-indigo-500 pl-3 mb-4">Security Settings</h3>
                                            <div className="bg-indigo-50/30 rounded-2xl p-4 border border-indigo-100/50 flex items-center justify-between">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                                                        <ShieldCheck className="w-5 h-5" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-gray-900">Two-Factor Authentication</p>
                                                        <p className="text-xs text-gray-500">Secure your account with 2FA.</p>
                                                    </div>
                                                </div>
                                                <div className="relative inline-flex items-center cursor-pointer">
                                                    <input type="checkbox" className="sr-only peer" />
                                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'notifications' && (
                                    <div className="space-y-8">
                                        <div className="space-y-6">
                                            <h3 className="text-sm font-bold text-gray-900 border-l-4 border-indigo-500 pl-3">Email Notifications</h3>
                                            <div className="space-y-4">
                                                {[
                                                    { title: 'Job Alerts', desc: 'New jobs matching your profile.' },
                                                    { title: 'Platform Updates', desc: 'New features and improvements.' },
                                                    { title: 'Tips & Resources', desc: 'Preparation guides and formulas.' }
                                                ].map((item, idx) => (
                                                    <div key={idx} className="flex items-center justify-between p-2 hover:bg-gray-50/50 rounded-xl transition-colors">
                                                        <div>
                                                            <p className="text-sm font-bold text-gray-800">{item.title}</p>
                                                            <p className="text-xs text-gray-500">{item.desc}</p>
                                                        </div>
                                                        <div className="relative inline-flex items-center cursor-pointer">
                                                            <input type="checkbox" defaultChecked={idx !== 2} className="sr-only peer" />
                                                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="pt-8 border-t border-gray-100">
                                            <h3 className="text-sm font-bold text-gray-900 border-l-4 border-indigo-500 pl-3 mb-6">Mobile Push</h3>
                                            <div className="bg-slate-900 rounded-2xl p-6 text-white overflow-hidden relative group">
                                                <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                                                <div className="flex items-start gap-4 relative z-10">
                                                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white backdrop-blur-md">
                                                        <Smartphone className="w-6 h-6" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className="font-bold text-lg mb-1">Push Notifications</p>
                                                        <p className="text-gray-400 text-sm mb-4">Stay updated on the go. Get instant alerts for mock tests.</p>
                                                        <button type="button" className="text-xs font-bold bg-white text-gray-900 px-4 py-2 rounded-lg hover:bg-indigo-50 transition-colors">
                                                            Enable Push
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="pt-6 border-t border-gray-100 flex justify-end">
                                    <button type="submit" className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-sm shadow-indigo-200 transition-all flex items-center gap-2">
                                        {saved ? <><CheckCircle2 className="w-4 h-4" /> Saved!</> : 'Save Changes'}
                                    </button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
