import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Zap, Target, BookOpen } from 'lucide-react';

const Onboarding = ({ onComplete }: { onComplete: () => void }) => {
    return (
        <div className="min-h-screen bg-navy flex items-center justify-center p-6 relative overflow-hidden">
            {/* Abstract Background Effects */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-electric/20 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-teal/20 rounded-full blur-[120px]"></div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl w-full glass-card p-12 relative z-10 flex flex-col items-center text-center"
            >
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-24 h-24 bg-gradient-brand rounded-3xl flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(58,175,255,0.4)]"
                >
                    <Sparkles className="text-white fill-white" size={48} />
                </motion.div>

                <h1 className="text-5xl font-bold mb-6 tracking-tight">
                    Accelerate your <span className="text-electric">Learning</span> journey.
                </h1>
                <p className="text-xl text-gray-400 mb-12 max-w-2xl leading-relaxed">
                    The ultimate AI study assistant designed for the African student.
                    Break down complex topics, generate exam questions, and master your curriculum with localized AI insights.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-12">
                    <Feature icon={<Zap className="text-electric" />} title="Fast AI" desc="Instant explanations for any topic." />
                    <Feature icon={<Target className="text-teal" />} title="Exam Focused" desc="JAMB & WAEC patterns analyzed." />
                    <Feature icon={<BookOpen className="text-yellow-400" />} title="Localized" desc="Examples built for your region." />
                </div>

                <button
                    onClick={onComplete}
                    className="btn-primary py-5 px-12 text-xl shadow-[0_15px_30px_rgba(58,175,255,0.3)] group"
                >
                    Get Started For Free
                    <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                </button>
            </motion.div>
        </div>
    );
};

function Feature({ icon, title, desc }: any) {
    return (
        <div className="space-y-3">
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mx-auto mb-2 border border-white/5">
                {icon}
            </div>
            <h3 className="font-bold text-lg">{title}</h3>
            <p className="text-sm text-gray-500">{desc}</p>
        </div>
    );
}

export default Onboarding;
