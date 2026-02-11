import { motion } from 'framer-motion';
import {
    Plus,
    ArrowRight,
    Clock,
    Target,
    TrendingUp,
    Award,
    BookOpen,
    BrainCircuit,
    Zap,
    PenTool,
    Headphones
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="max-w-7xl mx-auto space-y-10"
        >
            {/* Hero Stats Section */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                    icon={<Clock className="text-electric" size={24} />}
                    label="Study Hours"
                    value="42.5"
                    change="+12% this week"
                    positive={true}
                />
                <StatCard
                    icon={<Target className="text-teal" size={24} />}
                    label="Exam Readiness"
                    value="78%"
                    change="Jumped 5% today"
                    positive={true}
                />
                <StatCard
                    icon={<Award className="text-yellow-400" size={24} />}
                    label="Course Progress"
                    value="12/15"
                    change="3 modules left"
                    positive={true}
                />
            </section>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Featured Actions */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="flex items-center justify-between">
                        <h3 className="text-2xl font-bold flex items-center gap-3">
                            <BrainCircuit className="text-electric" />
                            Your AI Lab
                        </h3>
                        <button className="text-sm text-electric hover:underline font-semibold flex items-center gap-1">
                            View all tools <ArrowRight size={14} />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ToolCard
                            title="Concept Explainer"
                            description="Break down complex African curriculum topics into simple terms."
                            icon={<BookOpen size={28} />}
                            color="bg-electric"
                            to="/chat?mode=explain"
                        />
                        <ToolCard
                            title="Exam Engine"
                            description="Generate likely exam questions from your lecture notes instantly."
                            icon={<PenTool size={28} />}
                            color="bg-teal"
                            to="/exams"
                        />
                        <ToolCard
                            title="Study Podcast"
                            description="Convert notes into conversational audio for your commute."
                            icon={<Headphones size={28} />}
                            color="bg-yellow-500"
                            to="/podcast"
                        />
                    </div>

                    <div className="glass-card p-8 bg-gradient-brand overflow-hidden relative group">
                        <div className="relative z-10 w-2/3">
                            <h4 className="text-2xl font-bold mb-3">Struggling with Jamb?</h4>
                            <p className="text-white/80 mb-6">Our AI has analyzed past questions from the last 10 years to focus your study on what matters.</p>
                            <Link to="/exams" className="btn-secondary w-fit text-sm">Analyze Past Papers</Link>
                        </div>
                        <Zap size={200} className="absolute -right-10 -bottom-10 text-white/10 rotate-12 group-hover:scale-120 transition-transform duration-500" />
                    </div>
                </div>

                {/* Right Column - Schedule & Activity */}
                <div className="space-y-8">
                    <h3 className="text-2xl font-bold flex items-center gap-3">
                        <Clock className="text-teal" />
                        Study Schedule
                    </h3>

                    <div className="space-y-4">
                        <ScheduleItem
                            time="09:00 AM"
                            subject="Economics"
                            topic="Nigerian Market Dynamics"
                            status="Completed"
                        />
                        <ScheduleItem
                            time="11:30 AM"
                            subject="Biology"
                            topic="Photosynthesis"
                            status="In Progress"
                            active={true}
                        />
                        <ScheduleItem
                            time="02:00 PM"
                            subject="Mathematics"
                            topic="Differential Equations"
                            status="Upcoming"
                        />
                    </div>

                    <button className="btn-secondary w-full border-dashed border-white/20 hover:border-electric/50 text-gray-400">
                        <Plus size={20} />
                        Add New Goal
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

const StatCard = ({ icon, label, value, change, positive }: any) => (
    <motion.div
        whileHover={{ scale: 1.02 }}
        className="glass-card p-6 flex flex-col"
    >
        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-4">
            {icon}
        </div>
        <span className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">{label}</span>
        <div className="flex items-baseline gap-3">
            <h4 className="text-3xl font-bold underline decoration-electric/30 decoration-2 underline-offset-8">{value}</h4>
            <span className={`text-xs font-bold ${positive ? 'text-teal' : 'text-red-400'}`}>
                {change}
            </span>
        </div>
    </motion.div>
);

const ToolCard = ({ title, description, icon, color, to }: any) => (
    <Link to={to} className="group">
        <div className="glass-card p-6 h-full border-transparent hover:border-electric/30">
            <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center mb-5 shadow-lg shadow-black/20 group-hover:scale-110 transition-transform`}>
                {icon}
            </div>
            <h4 className="text-xl font-bold mb-2">{title}</h4>
            <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
        </div>
    </Link>
);

const ScheduleItem = ({ time, subject, topic, status, active }: any) => (
    <div className={`glass-card p-5 relative overflow-hidden ${active ? 'border-electric shadow-[0_0_15px_rgba(58,175,255,0.2)]' : ''}`}>
        {active && <div className="absolute top-0 left-0 w-1 h-full bg-electric"></div>}
        <div className="flex justify-between items-start mb-2">
            <span className={`text-xs font-bold ${active ? 'text-electric' : 'text-gray-500'}`}>{time}</span>
            <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${active ? 'bg-electric text-white' : 'bg-white/5 text-gray-400'}`}>
                {status}
            </span>
        </div>
        <h5 className="font-bold text-lg mb-0.5">{subject}</h5>
        <p className="text-gray-400 text-sm">{topic}</p>
    </div>
);

export default Dashboard;
