import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Headphones,
    Play,
    Pause,
    SkipForward,
    SkipBack,
    RotateCcw,
    Sparkles,
    Volume2,
    Mic2,
    ListMusic
} from 'lucide-react';
import { generatePodcastScript } from '../services/ai';

const StudyPodcast = () => {
    const [topic, setTopic] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [podcastData, setPodcastData] = useState<any>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentSegment, setCurrentSegment] = useState(0);

    const handleGenerate = async () => {
        if (!topic.trim()) return;
        setIsLoading(true);
        setPodcastData(null);
        try {
            const data = await generatePodcastScript(topic, "University");
            setPodcastData(data);
            setIsPlaying(true);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        let interval: any;
        if (isPlaying && podcastData) {
            interval = setInterval(() => {
                setCurrentSegment(prev => {
                    if (prev < podcastData.segments.length - 1) return prev + 1;
                    setIsPlaying(false);
                    return prev;
                });
            }, 5000); // Change speaker every 5 seconds for visual effect
        }
        return () => clearInterval(interval);
    }, [isPlaying, podcastData]);

    return (
        <div className="max-w-6xl mx-auto space-y-12">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold mb-2">Study Podcast</h2>
                    <p className="text-gray-400">Turn your notes into a 5-minute conversational audio summary.</p>
                </div>
                <div className="bg-electric/10 px-4 py-2 rounded-xl flex items-center gap-2 text-electric border border-electric/20">
                    <Mic2 size={18} />
                    <span className="text-sm font-bold uppercase tracking-widest">AI Vocals Active</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                {/* Left: Input & Setup */}
                <div className="space-y-8">
                    <section className="glass-card p-10 relative overflow-hidden">
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-electric uppercase tracking-widest">Topic to podcastify</label>
                                <input
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    placeholder="e.g. Civil Engineering Ethics, Photosynthesis..."
                                    className="input-field w-full text-lg py-4"
                                />
                            </div>
                            <button
                                onClick={handleGenerate}
                                disabled={isLoading || !topic.trim()}
                                className="btn-primary w-full py-5 text-lg shadow-[0_15px_30px_rgba(58,175,255,0.3)]"
                            >
                                {isLoading ? <RotateCcw className="animate-spin" /> : <Headphones size={24} />}
                                Generate My Summary Episode
                            </button>
                        </div>
                    </section>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="glass-card p-6 border-transparent bg-white/5">
                            <Volume2 className="text-teal mb-4" />
                            <h4 className="font-bold mb-1">Commuter Mode</h4>
                            <p className="text-xs text-gray-500 italic">Optimized for public transport listening.</p>
                        </div>
                        <div className="glass-card p-6 border-transparent bg-white/5">
                            <ListMusic className="text-electric mb-4" />
                            <h4 className="font-bold mb-1">Exam Playlist</h4>
                            <p className="text-xs text-gray-500 italic">Auto-generates questions at the end.</p>
                        </div>
                    </div>
                </div>

                {/* Right: Player UI */}
                <div className="relative">
                    <AnimatePresence mode="wait">
                        {!podcastData && !isLoading ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="glass-card p-20 flex flex-col items-center justify-center text-center opacity-30"
                            >
                                <Headphones size={80} className="mb-6" />
                                <p className="text-xl">Enter a topic to start your audio session</p>
                            </motion.div>
                        ) : isLoading ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="glass-card p-20 flex flex-col items-center justify-center text-center py-32"
                            >
                                <div className="flex gap-2 mb-8">
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <motion.div
                                            key={i}
                                            animate={{ height: [20, 60, 20] }}
                                            transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.1 }}
                                            className="w-1.5 bg-electric rounded-full"
                                        />
                                    ))}
                                </div>
                                <h3 className="text-2xl font-bold mb-2">Creating "Tunde & Zainab" Show...</h3>
                                <p className="text-gray-500 uppercase tracking-[3px] text-xs">Writing customized script</p>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="glass-card p-8 bg-gradient-brand text-white overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>

                                {/* Visualizer */}
                                <div className="flex justify-between items-center mb-12">
                                    <div className="flex gap-1 h-8 items-center">
                                        {isPlaying && [1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                                            <motion.div
                                                key={i}
                                                animate={{ height: [10, 32, 10] }}
                                                transition={{ repeat: Infinity, duration: 0.5 + Math.random(), delay: i * 0.05 }}
                                                className="w-1 bg-white/40 rounded-full"
                                            />
                                        ))}
                                    </div>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/60 bg-white/10 px-3 py-1 rounded-full">NOW PLAYING</span>
                                </div>

                                {/* Cover Art Box */}
                                <div className="w-full aspect-square bg-navy-dark rounded-3xl mb-8 flex flex-col items-center justify-center shadow-2xl relative group">
                                    <div className={`absolute inset-0 bg-electric/10 blur-3xl transition-opacity ${isPlaying ? 'opacity-100' : 'opacity-0'}`}></div>

                                    <div className="relative z-10 flex flex-col items-center">
                                        <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-xl">
                                            <Sparkles className="text-electric" size={48} />
                                        </div>
                                        <h3 className="text-3xl font-bold mb-2 text-center px-4">{podcastData.title}</h3>
                                        <p className="text-white/60 font-medium">with Tunde & Zainab</p>
                                    </div>

                                    {/* Active Speaker Bubble */}
                                    <motion.div
                                        key={currentSegment}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10"
                                    >
                                        <p className="text-[10px] font-bold uppercase text-teal mb-1 tracking-widest">
                                            {podcastData.segments[currentSegment].speaker} speaking...
                                        </p>
                                        <p className="text-sm font-medium line-clamp-2 italic">
                                            "{podcastData.segments[currentSegment].text}"
                                        </p>
                                    </motion.div>
                                </div>

                                {/* Player Controls */}
                                <div className="space-y-8">
                                    <div className="flex items-center gap-6 justify-center">
                                        <button className="text-white/40 hover:text-white transition-colors"><SkipBack size={32} /></button>
                                        <button
                                            onClick={() => setIsPlaying(!isPlaying)}
                                            className="w-20 h-20 bg-white text-navy rounded-full flex items-center justify-center shadow-2xl transition-transform active:scale-95 hover:scale-110"
                                        >
                                            {isPlaying ? <Pause size={36} fill="currentColor" /> : <Play size={36} fill="currentColor" className="ml-1" />}
                                        </button>
                                        <button className="text-white/40 hover:text-white transition-colors"><SkipForward size={32} /></button>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${(currentSegment / (podcastData.segments.length - 1)) * 100}%` }}
                                                className="h-full bg-white shadow-[0_0_10px_white]"
                                            />
                                        </div>
                                        <div className="flex justify-between text-[10px] font-bold text-white/40 uppercase tracking-widest">
                                            <span>{`0:${currentSegment * 5 < 10 ? '0' : ''}${currentSegment * 5}`}</span>
                                            <span>{podcastData.duration}</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default StudyPodcast;
