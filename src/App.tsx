import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard,
    MessageSquare,
    PenTool,
    Upload,
    User,
    BookOpen,
    PieChart,
    LogOut,
    Sparkles,
    Headphones
} from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Chat from './pages/Chat';
import ExamGenerator from './pages/ExamGenerator';
import UploadNotes from './pages/UploadNotes';
import Profile from './pages/Profile';
import Onboarding from './pages/Onboarding';
import StudyPodcast from './pages/StudyPodcast';
import { useState } from 'react';

function App() {
    const [isOnboarded, setIsOnboarded] = useState(false);
    const location = useLocation();

    if (!isOnboarded) {
        return <Onboarding onComplete={() => setIsOnboarded(true)} />;
    }

    return (
        <div className="flex h-screen bg-navy text-white overflow-hidden font-outfit">
            {/* Sidebar - Desktop */}
            <aside className="w-64 bg-navy-dark border-r border-white/5 hidden md:flex flex-col p-6">
                <div className="flex items-center gap-3 mb-10 px-2 transition-transform hover:scale-105 cursor-pointer">
                    <div className="w-10 h-10 bg-electric rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(58,175,255,0.4)]">
                        <Sparkles className="text-white fill-white" size={24} />
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight">Learnly<span className="text-electric text-3xl">.</span></h1>
                </div>

                <nav className="flex-1 space-y-2">
                    <SidebarLink to="/" icon={<LayoutDashboard size={20} />} label="Dashboard" active={location.pathname === '/'} />
                    <SidebarLink to="/chat" icon={<MessageSquare size={20} />} label="AI Tutor" active={location.pathname === '/chat'} />
                    <SidebarLink to="/exams" icon={<PenTool size={20} />} label="Exam Prep" active={location.pathname === '/exams'} />
                    <SidebarLink to="/podcast" icon={<Headphones size={20} />} label="Study Podcast" active={location.pathname === '/podcast'} />
                    <SidebarLink to="/upload" icon={<Upload size={20} />} label="Note Upload" active={location.pathname === '/upload'} />
                    <SidebarLink to="/summaries" icon={<PieChart size={20} />} label="Summaries" active={location.pathname === '/summaries'} />
                </nav>

                <div className="mt-auto space-y-2 pt-6 border-t border-white/5">
                    <SidebarLink to="/profile" icon={<User size={20} />} label="Profile" active={location.pathname === '/profile'} />
                    <button className="flex items-center gap-3 w-full px-4 py-3 text-gray-400 hover:text-red-400 hover:bg-red-400/5 rounded-xl transition-all">
                        <LogOut size={20} />
                        <span className="font-medium">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 relative overflow-y-auto">
                <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 sticky top-0 bg-navy/80 backdrop-blur-md z-30">
                    <div className="md:hidden flex items-center gap-2">
                        <div className="w-8 h-8 bg-electric rounded-lg flex items-center justify-center">
                            <Sparkles className="text-white fill-white" size={18} />
                        </div>
                        <span className="font-bold text-xl uppercase tracking-tighter">Learnly</span>
                    </div>
                    <div className="hidden md:block">
                        <h2 className="text-lg font-medium text-gray-300">Welcome back, <span className="text-white font-bold">Chijioke!</span></h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 bg-navy-light px-3 py-1.5 rounded-full border border-white/5">
                            <span className="w-2 h-2 bg-teal rounded-full animate-pulse shadow-[0_0_8px_#2ED5C9]"></span>
                            <span className="text-xs font-medium text-teal lowercase">AI Engine Online</span>
                        </div>
                        <img
                            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Chijioke"
                            alt="Avatar"
                            className="w-10 h-10 rounded-xl bg-navy-light border border-white/10"
                        />
                    </div>
                </header>

                <section className="p-8 pb-32 md:pb-8">
                    <AnimatePresence mode="wait">
                        <Routes location={location} key={location.pathname}>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/chat" element={<Chat />} />
                            <Route path="/exams" element={<ExamGenerator />} />
                            <Route path="/podcast" element={<StudyPodcast />} />
                            <Route path="/upload" element={<UploadNotes />} />
                            <Route path="/profile" element={<Profile />} />
                        </Routes>
                    </AnimatePresence>
                </section>

                {/* Mobile Navigation */}
                <nav className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] bg-navy-dark/95 border border-white/10 backdrop-blur-xl h-20 rounded-2xl flex items-center justify-around px-6 shadow-2xl z-50">
                    <MobileNavLink to="/" icon={<LayoutDashboard size={24} />} active={location.pathname === '/'} />
                    <MobileNavLink to="/chat" icon={<MessageSquare size={24} />} active={location.pathname === '/chat'} />
                    <div className="relative -top-8 transition-transform active:scale-90">
                        <Link to="/upload" className="w-16 h-16 bg-electric rounded-2xl flex items-center justify-center shadow-[0_10px_20px_rgba(58,175,255,0.4)]">
                            <Upload size={28} className="text-white" />
                        </Link>
                    </div>
                    <MobileNavLink to="/exams" icon={<PenTool size={24} />} active={location.pathname === '/exams'} />
                    <MobileNavLink to="/profile" icon={<User size={24} />} active={location.pathname === '/profile'} />
                </nav>
            </main>
        </div>
    );
}

function SidebarLink({ to, icon, label, active }: { to: string, icon: any, label: string, active: boolean }) {
    return (
        <Link
            to={to}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${active
                ? 'bg-royal text-white shadow-[0_10px_20px_-3px_rgba(109,40,217,0.4)]'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
        >
            <span className={`${active ? 'text-white' : 'group-hover:text-electric transition-colors'}`}>{icon}</span>
            <span className="font-semibold">{label}</span>
            {active && (
                <motion.div
                    layoutId="sidebar-active"
                    className="ml-auto w-1.5 h-1.5 bg-white rounded-full"
                />
            )}
        </Link>
    );
}

function MobileNavLink({ to, icon, active }: { to: string, icon: any, active: boolean }) {
    return (
        <Link
            to={to}
            className={`transition-all duration-300 ${active ? 'text-electric' : 'text-gray-500'}`}
        >
            {icon}
            {active && (
                <motion.div
                    layoutId="mobile-active"
                    className="absolute mt-1 w-1 h-1 bg-electric rounded-full left-1/2 -translate-x-1/2"
                />
            )}
        </Link>
    );
}

export default App;
