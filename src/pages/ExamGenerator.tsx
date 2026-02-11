import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    PenTool,
    Settings,
    Sparkles,
    CheckCircle2,
    ArrowRight,
    ShieldCheck,
    Zap,
    RotateCcw
} from 'lucide-react';
import { generateExamQuestions } from '../services/ai';

const ExamGenerator = () => {
    const [topic, setTopic] = useState('');
    const [level, setLevel] = useState('University');
    const [numQuestions, setNumQuestions] = useState(5);
    const [questions, setQuestions] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});

    const handleGenerate = async () => {
        if (!topic.trim()) return;
        setIsLoading(true);
        setQuestions([]);
        setShowResults(false);
        setUserAnswers({});

        try {
            const data = await generateExamQuestions(topic, level, numQuestions);
            setQuestions(data.questions);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSelectOption = (qId: number, option: string) => {
        setUserAnswers(prev => ({ ...prev, [qId]: option }));
    };

    const calculateScore = () => {
        let score = 0;
        questions.forEach(q => {
            if (userAnswers[q.id] === q.answer) score++;
        });
        return score;
    };

    return (
        <div className="max-w-5xl mx-auto space-y-10">
            {/* Configuration Section */}
            <section className="glass-card p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-electric/10 rounded-full blur-[80px] -mr-40 -mt-20"></div>

                <div className="flex flex-col md:flex-row gap-8 items-end relative z-10">
                    <div className="flex-1 space-y-2">
                        <label className="text-sm font-bold text-electric uppercase tracking-widest pl-1">What are we studying?</label>
                        <input
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder="e.g. Constitutional Law in Nigeria, Biochemistry..."
                            className="input-field w-full text-lg py-4"
                        />
                    </div>

                    <div className="w-full md:w-48 space-y-2">
                        <label className="text-sm font-bold text-gray-500 uppercase tracking-widest pl-1">Level</label>
                        <select
                            value={level}
                            onChange={(e) => setLevel(e.target.value)}
                            className="input-field w-full"
                        >
                            <option value="Secondary (WAEC)">Secondary (WAEC)</option>
                            <option value="Secondary (JAMB)">Secondary (JAMB)</option>
                            <option value="University">University</option>
                            <option value="Postgraduate">Postgraduate</option>
                        </select>
                    </div>

                    <button
                        onClick={handleGenerate}
                        disabled={isLoading || !topic.trim()}
                        className="btn-primary py-4 px-10 h-[58px]"
                    >
                        {isLoading ? <RotateCcw className="animate-spin" /> : <Sparkles />}
                        Generate Exam
                    </button>
                </div>
            </section>

            {/* Questions Section */}
            <AnimatePresence mode="wait">
                {isLoading ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center py-20 space-y-6"
                    >
                        <div className="relative">
                            <div className="w-20 h-20 border-4 border-electric/20 border-t-electric rounded-full animate-spin"></div>
                            <PenTool size={32} className="absolute inset-0 m-auto text-electric" />
                        </div>
                        <p className="text-lg font-medium text-gray-400">AI is curating high-probability questions...</p>
                    </motion.div>
                ) : questions.length > 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-8 pb-20"
                    >
                        <div className="flex items-center justify-between">
                            <h3 className="text-2xl font-bold flex items-center gap-3">
                                <PenTool className="text-electric" /> Practice Quiz: {topic}
                            </h3>
                            {showResults ? (
                                <div className="flex items-center gap-4">
                                    <div className="text-right">
                                        <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Your Score</p>
                                        <p className="text-2xl font-bold text-teal">{calculateScore()} / {questions.length}</p>
                                    </div>
                                    <button onClick={handleGenerate} className="btn-secondary py-2 px-4 text-xs">Retake</button>
                                </div>
                            ) : (
                                <button
                                    onClick={() => setShowResults(true)}
                                    className="btn-primary py-3 px-8 text-sm"
                                >
                                    Submit Answers
                                    <ArrowRight size={16} />
                                </button>
                            )}
                        </div>

                        <div className="space-y-6">
                            {questions.map((q, qIndex) => (
                                <div key={q.id} className={`glass-card p-8 border-l-4 transition-colors ${showResults
                                        ? userAnswers[q.id] === q.answer
                                            ? 'border-teal'
                                            : 'border-red-400'
                                        : 'border-white/5'
                                    }`}>
                                    <h4 className="text-lg font-bold mb-6 text-gray-200">
                                        <span className="text-electric mr-3 font-mono">Q{qIndex + 1}.</span> {q.question}
                                    </h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {q.options.map((opt: string) => (
                                            <button
                                                key={opt}
                                                disabled={showResults}
                                                onClick={() => handleSelectOption(q.id, opt)}
                                                className={`p-4 rounded-xl text-left transition-all border flex items-center justify-between ${userAnswers[q.id] === opt
                                                        ? showResults
                                                            ? opt === q.answer
                                                                ? 'bg-teal/10 border-teal text-teal'
                                                                : 'bg-red-400/10 border-red-400 text-red-400'
                                                            : 'bg-electric/10 border-electric text-electric shadow-[0_0_15px_rgba(58,175,255,0.2)]'
                                                        : showResults && opt === q.answer
                                                            ? 'bg-teal/10 border-teal text-teal'
                                                            : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                                                    }`}
                                            >
                                                <span className="font-medium">{opt}</span>
                                                {userAnswers[q.id] === opt && !showResults && <div className="w-2 h-2 bg-electric rounded-full shadow-[0_0_8px_#3AAFFF]"></div>}
                                                {showResults && opt === q.answer && <ShieldCheck size={18} />}
                                            </button>
                                        ))}
                                    </div>
                                    {showResults && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            className="mt-6 p-4 bg-white/5 rounded-xl border border-white/5"
                                        >
                                            <p className="text-xs font-bold text-gray-500 uppercase mb-2 tracking-widest">Explanation</p>
                                            <p className="text-sm text-gray-400">{q.explanation}</p>
                                        </motion.div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="glass-card p-20 flex flex-col items-center justify-center text-center space-y-6 opacity-50"
                    >
                        <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center">
                            <Zap size={40} className="text-gray-500" />
                        </div>
                        <div>
                            <h4 className="text-xl font-bold">No exam generated yet</h4>
                            <p className="text-gray-500">Configure the subject and level above to start your practice session.</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ExamGenerator;
