import { motion } from 'framer-motion';
import {
    User,
    Settings,
    Bell,
    Shield,
    CreditCard,
    ChevronRight,
    LogOut,
    Camera,
    Award,
    Zap
} from 'lucide-react';

const Profile = () => {
    return (
        <div className="max-w-4xl mx-auto space-y-10">
            {/* Profile Header */}
            <div className="glass-card p-10 flex flex-col md:flex-row items-center gap-10 bg-gradient-brand">
                <div className="relative group">
                    <div className="w-32 h-32 rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl">
                        <img
                            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Chijioke"
                            alt="Avatar"
                            className="w-full h-full object-cover bg-navy-light"
                        />
                    </div>
                    <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-white text-navy rounded-xl flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
                        <Camera size={18} />
                    </button>
                </div>

                <div className="flex-1 text-center md:text-left">
                    <h2 className="text-4xl font-bold mb-2">Chijioke Adeyemi</h2>
                    <p className="text-white/80 mb-6 font-medium">University of Lagos • Civil Engineering • 300L</p>
                    <div className="flex flex-wrap justify-center md:justify-start gap-3">
                        <Badge icon={<Award size={14} />} label="Top Reader" />
                        <Badge icon={<Zap size={14} />} label="AI Pro" />
                        <Badge icon={<Shield size={14} />} label="Verified" />
                    </div>
                </div>

                <div className="w-full md:w-px h-px md:h-32 bg-white/10"></div>

                <div className="text-center">
                    <p className="text-xs font-bold text-white/60 uppercase tracking-widest mb-1">Weekly Rank</p>
                    <p className="text-5xl font-extrabold text-white">#04</p>
                    <p className="text-xs font-bold text-teal mt-2">↑ Top 1%</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Settings Groups */}
                <div className="space-y-6">
                    <h3 className="text-xl font-bold pl-2">Account Settings</h3>
                    <div className="glass-card overflow-hidden">
                        <SettingsItem icon={<User size={18} />} label="Personal Information" />
                        <SettingsItem icon={<CreditCard size={18} />} label="Subscription Plan" subLabel="Premium Student" />
                        <SettingsItem icon={<Bell size={18} />} label="Notifications" />
                        <SettingsItem icon={<Shield size={18} />} label="Privacy & Security" border={false} />
                    </div>
                </div>

                <div className="space-y-6">
                    <h3 className="text-xl font-bold pl-2">App Support</h3>
                    <div className="glass-card overflow-hidden">
                        <SettingsItem icon={<Settings size={18} />} label="App Preferences" />
                        <SettingsItem icon={<CreditCard size={18} />} label="Help Center" />
                        <SettingsItem icon={<LogOut size={18} className="text-red-400" />} label="Sign Out" border={false} />
                    </div>

                    <div className="glass-card p-6 border-transparent bg-electric/10 relative overflow-hidden group">
                        <p className="text-sm font-bold text-electric mb-2">PRO TIP</p>
                        <p className="text-sm text-gray-300 relative z-10">Refer 3 friends to get 1 month of Advanced Exam Prep for free!</p>
                        <Zap className="absolute -right-4 -bottom-4 text-electric/10 group-hover:rotate-12 transition-transform" size={100} />
                    </div>
                </div>
            </div>
        </div>
    );
};

const Badge = ({ icon, label }: any) => (
    <div className="flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full border border-white/10 text-xs font-bold">
        {icon} {label}
    </div>
);

const SettingsItem = ({ icon, label, subLabel, border = true }: any) => (
    <button className={`w-full flex items-center gap-4 p-5 hover:bg-white/5 transition-all group ${border ? 'border-b border-white/5' : ''}`}>
        <div className="text-gray-500 group-hover:text-electric transition-colors">{icon}</div>
        <div className="flex-1 text-left">
            <p className="font-bold text-gray-200">{label}</p>
            {subLabel && <p className="text-xs text-electric">{subLabel}</p>}
        </div>
        <ChevronRight size={18} className="text-gray-700 group-hover:text-white transition-colors" />
    </button>
);

export default Profile;
