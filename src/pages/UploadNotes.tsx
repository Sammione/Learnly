import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Upload,
    File,
    Trash2,
    CheckCircle2,
    X,
    FileText,
    Clock,
    ExternalLink
} from 'lucide-react';

const UploadNotes = () => {
    const [files, setFiles] = useState<any[]>([
        { id: 1, name: 'Economics_Lecture_1.pdf', size: '2.4 MB', status: 'Analysis Complete', date: '2 hours ago' },
        { id: 2, name: 'Cell_Biology_Notes.docx', size: '1.1 MB', status: 'Extracting Concepts', date: 'Just now' }
    ]);
    const [isDragging, setIsDragging] = useState(false);

    const removeFile = (id: number) => {
        setFiles(files.filter(f => f.id !== id));
    };

    return (
        <div className="max-w-5xl mx-auto space-y-12">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold mb-2">My Library</h2>
                    <p className="text-gray-400">Upload your lecture materials and let Learnly AI analyze them for you.</p>
                </div>
                <div className="flex gap-4">
                    <div className="glass-card px-4 py-2 flex items-center gap-2 text-sm">
                        <span className="text-gray-500 font-medium">Storage:</span>
                        <span className="font-bold text-electric">45% Used</span>
                    </div>
                </div>
            </div>

            {/* Upload Area */}
            <motion.div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                className={`glass-card p-16 border-2 border-dashed transition-all flex flex-col items-center justify-center text-center group cursor-pointer ${isDragging ? 'border-electric bg-electric/5' : 'border-white/10 hover:border-electric/40'
                    }`}
            >
                <div className="w-20 h-20 bg-electric/10 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-xl shadow-electric/10">
                    <Upload className="text-electric" size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-2">Drop your files here</h3>
                <p className="text-gray-400 mb-8 max-w-sm">Support PDF, Word, and Text files up to 20MB. Your notes stay private and secure.</p>
                <button className="btn-primary px-8">Select Files from Computer</button>
            </motion.div>

            {/* Recent Files Table */}
            <div className="space-y-6">
                <h3 className="text-xl font-bold flex items-center gap-3">
                    <FileText className="text-teal" />
                    Processed Documents
                </h3>

                <div className="space-y-4">
                    <AnimatePresence>
                        {files.map((file) => (
                            <motion.div
                                key={file.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="glass-card p-6 flex items-center gap-6 group"
                            >
                                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-gray-400 group-hover:text-electric transition-colors">
                                    <File size={24} />
                                </div>

                                <div className="flex-1">
                                    <h4 className="font-bold text-gray-200 mb-0.5">{file.name}</h4>
                                    <div className="flex items-center gap-4 text-xs text-gray-500 font-medium">
                                        <span>{file.size}</span>
                                        <span className="flex items-center gap-1">
                                            <Clock size={12} /> {file.date}
                                        </span>
                                    </div>
                                </div>

                                <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-teal/10 border border-teal/20">
                                    <CheckCircle2 size={12} className="text-teal" />
                                    <span className="text-[10px] font-bold text-teal uppercase tracking-widest">{file.status}</span>
                                </div>

                                <div className="flex gap-2">
                                    <button className="p-2 text-gray-600 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                                        <ExternalLink size={18} />
                                    </button>
                                    <button
                                        onClick={() => removeFile(file.id)}
                                        className="p-2 text-gray-600 hover:text-red-400 hover:bg-red-400/5 rounded-lg transition-all"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* Tips Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                <div className="p-6 rounded-2xl bg-electric/5 border border-electric/10">
                    <h5 className="font-bold text-electric mb-2 flex items-center gap-2">
                        <CheckCircle2 size={16} /> Scanning Tip
                    </h5>
                    <p className="text-sm text-gray-400 leading-relaxed">For better AI recognition, ensure your PDF is text-readable (not just a scan of handwritten notes).</p>
                </div>
                <div className="p-6 rounded-2xl bg-teal/5 border border-teal/10">
                    <h5 className="font-bold text-teal mb-2 flex items-center gap-2">
                        <CheckCircle2 size={16} /> Privacy First
                    </h5>
                    <p className="text-sm text-gray-400 leading-relaxed">We encrypt all uploaded content. Your personal research and data belong only to you.</p>
                </div>
            </div>
        </div>
    );
};

export default UploadNotes;
