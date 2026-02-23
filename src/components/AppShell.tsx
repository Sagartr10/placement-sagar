import { useState, useEffect } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, ClipboardList, FolderOpen, UserCircle } from 'lucide-react';

export default function AppShell() {
    const [profile, setProfile] = useState({
        firstName: localStorage.getItem('prp_first_name') || 'Jane',
        lastName: localStorage.getItem('prp_last_name') || 'Doe'
    });

    const [isShipped, setIsShipped] = useState(false);

    useEffect(() => {
        const updateState = () => {
            // Update profile
            setProfile({
                firstName: localStorage.getItem('prp_first_name') || 'Jane',
                lastName: localStorage.getItem('prp_last_name') || 'Doe'
            });

            // Update Shipped Status
            const steps = JSON.parse(localStorage.getItem('prp_steps_completion') || '{}');
            const allSteps = Object.values(steps).length === 8 && Object.values(steps).every(Boolean);

            const tests = JSON.parse(localStorage.getItem('prp_test_checklist') || '{}');
            const allTests = Object.values(tests).filter(Boolean).length === 10;

            const links = JSON.parse(localStorage.getItem('prp_final_submission') || '{}');
            const isValidUrl = (u: string) => {
                try { return Boolean(new URL(u)); } catch (e) { return false; }
            };
            const allLinks = isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.deployed);

            setIsShipped(allSteps && allTests && allLinks);
        };

        updateState();
        window.addEventListener('profile-updated', updateState);
        window.addEventListener('prp-state-change', updateState);
        window.addEventListener('storage', updateState);
        return () => {
            window.removeEventListener('profile-updated', updateState);
            window.removeEventListener('prp-state-change', updateState);
            window.removeEventListener('storage', updateState);
        };
    }, []);

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'History', path: '/assessments?view=history', icon: BookOpen },
        { name: 'Job Analyzer', path: '/assessments', icon: ClipboardList },
        { name: 'Resources', path: '/resources', icon: FolderOpen },
        { name: 'Profile', path: '/profile', icon: UserCircle },
    ];

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-[#0B1120] text-gray-300 flex flex-col transition-all duration-300">
                <div className="h-16 flex items-center px-6 border-b border-gray-800/50">
                    <div className="flex items-center gap-2">
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-indigo-200">Placement <span className="text-white">Prep</span></span>
                    </div>
                </div>

                <nav className="p-4 space-y-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-2.5 transition-all duration-200 font-medium text-sm ${isActive
                                        ? 'bg-[#1e293b] text-white border-l-4 border-indigo-500'
                                        : 'text-slate-400 hover:bg-white/5 hover:text-slate-200 border-l-4 border-transparent'
                                    }`
                                }
                            >
                                <Icon className="w-4 h-4 opacity-80" />
                                {item.name}
                            </NavLink>
                        );
                    })}
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="h-16 bg-white flex items-center justify-between px-8 border-b border-gray-100/50">
                    <div className="flex items-center gap-4">
                        {isShipped ? (
                            <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-1.5 rounded-full border border-green-100 shadow-sm animate-in fade-in zoom-in duration-500">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                </span>
                                <span className="text-xs font-bold uppercase tracking-widest">Shipped</span>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 bg-gray-50 text-gray-500 px-4 py-1.5 rounded-full border border-gray-100 shadow-sm">
                                <span className="relative flex h-2 w-2">
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-gray-300"></span>
                                </span>
                                <span className="text-xs font-bold uppercase tracking-widest">In Progress</span>
                            </div>
                        )}
                        <a href="/prp/proof" className="text-[10px] font-bold text-indigo-600 hover:underline hover:text-indigo-700 transition-colors uppercase tracking-tighter">View Proof</a>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-1.5 pr-3 rounded-full transition-colors border border-transparent hover:border-gray-200">
                            <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-700 font-bold text-xs ring-1 ring-indigo-100 uppercase">
                                {profile.firstName[0]}{profile.lastName[0]}
                            </div>
                            <span className="text-sm font-medium text-gray-700">{profile.firstName} {profile.lastName}</span>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-auto p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
