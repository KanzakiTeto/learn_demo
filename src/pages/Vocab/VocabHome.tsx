import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Layers, ArrowRight } from 'lucide-react';
import { vocabTopics } from '../../data/vocab-list';

export default function VocabHome() {
    const navigate = useNavigate();

    return (
        <div className="max-w-5xl mx-auto space-y-12">
            <header className="space-y-4">
                <h1 className="text-4xl font-medium text-[#202124]">Vocabulary Booster</h1>
                <p className="text-lg text-[#5F6368]">
                    Master high-band academic vocabulary for IELTS through topic-focused study sessions.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
                {vocabTopics.map((topic, index) => (
                    <motion.div
                        key={topic.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -4 }}
                        className="group cursor-pointer"
                        onClick={() => navigate(`/vocab/${topic.id}`)}
                    >
                        <div className="m3-card p-8 h-full bg-white hover:bg-secondary/10 transition-all flex flex-col relative overflow-hidden">
                            <div className="w-12 h-12 rounded-2xl bg-[#E6F4EA] flex items-center justify-center mb-6 text-[#1E8E3E]">
                                <Layers className="w-6 h-6" />
                            </div>

                            <h3 className="text-2xl font-medium mb-3 text-[#202124]">{topic.title}</h3>
                            <p className="text-sm text-[#5F6368] leading-relaxed mb-8 flex-1">{topic.description}</p>

                            <div className="flex items-center justify-between mt-auto">
                                <span className="text-xs font-semibold bg-[#F1F3F4] py-1.5 px-4 rounded-full text-[#5F6368]">
                                    {topic.words.length} Words
                                </span>
                                <span className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100">
                                    <ArrowRight className="w-5 h-5" />
                                </span>
                            </div>
                        </div>
                    </motion.div>
                ))}

                <div className="m3-card p-8 border-dashed border-2 border-muted bg-transparent flex flex-col items-center justify-center text-center gap-4 min-h-[260px]">
                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground/50">
                        <BookOpen className="w-6 h-6" />
                    </div>
                    <p className="text-sm text-[#5F6368]">More academic topics arriving weekly</p>
                </div>
            </div>
        </div>
    );
}
