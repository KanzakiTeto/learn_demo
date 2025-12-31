import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, RotateCw, CheckCircle, ArrowLeftCircle } from 'lucide-react';
import { vocabTopics } from '../../data/vocab-list';

export default function VocabSession() {
    const { topicId } = useParams();
    const navigate = useNavigate();
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);

    const topic = vocabTopics.find(t => t.id === topicId);
    const words = topic?.words || [];
    const currentWord = words[currentWordIndex];

    useEffect(() => {
        setCurrentWordIndex(0);
        setIsFlipped(false);
    }, [topicId]);

    if (!topic || !currentWord) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
                <p className="text-[#5F6368]">Topic not found.</p>
                <button onClick={() => navigate('/vocab')} className="text-primary font-medium hover:underline">
                    Back to Topics
                </button>
            </div>
        );
    }

    const handleNext = () => {
        if (currentWordIndex < words.length - 1) {
            setIsFlipped(false);
            setTimeout(() => setCurrentWordIndex(prev => prev + 1), 200);
        }
    };

    const handlePrev = () => {
        if (currentWordIndex > 0) {
            setIsFlipped(false);
            setTimeout(() => setCurrentWordIndex(prev => prev - 1), 200);
        }
    };

    return (
        <div className="max-w-2xl mx-auto flex flex-col min-h-[85vh]">
            <div className="mb-10 flex items-center justify-between">
                <div className="flex items-center gap-5">
                    <button onClick={() => navigate('/vocab')} className="p-2.5 hover:bg-black/5 rounded-full transition-colors text-muted-foreground">
                        <ArrowLeftCircle className="w-7 h-7" />
                    </button>
                    <div>
                        <h2 className="text-2xl font-medium text-[#202124]">{topic.title}</h2>
                        <p className="text-sm font-medium text-[#5F6368]">Card {currentWordIndex + 1} of {words.length}</p>
                    </div>
                </div>
                <div className="h-2 w-40 bg-muted rounded-full overflow-hidden">
                    <div
                        className="h-full bg-primary transition-all duration-500 ease-out"
                        style={{ width: `${((currentWordIndex + 1) / words.length) * 100}%` }}
                    />
                </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center perspective-1000 mb-12">
                <div className="w-full relative h-[420px] cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
                    <motion.div
                        initial={false}
                        animate={{ rotateY: isFlipped ? 180 : 0 }}
                        transition={{ duration: 0.7, type: "spring", stiffness: 200, damping: 25 }}
                        className="w-full h-full relative preserve-3d"
                        style={{ transformStyle: 'preserve-3d' }}
                    >
                        {/* Front */}
                        <div className="absolute inset-0 backface-hidden" style={{ backfaceVisibility: 'hidden' }}>
                            <div className="m3-card w-full h-full flex flex-col items-center justify-center p-12 hover:shadow-xl group">
                                <span className="text-xs font-bold tracking-widest text-primary uppercase bg-secondary px-4 py-1.5 rounded-full mb-8">
                                    {currentWord.type}
                                </span>
                                <h3 className="text-5xl lg:text-6xl font-medium text-[#202124] text-center mb-10">
                                    {currentWord.word}
                                </h3>
                                <p className="text-[#5F6368] text-sm flex items-center gap-2 opacity-40 group-hover:opacity-100 transition-opacity font-medium">
                                    <RotateCw className="w-4 h-4" /> Click to flip
                                </p>
                            </div>
                        </div>

                        {/* Back */}
                        <div
                            className="absolute inset-0 backface-hidden"
                            style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden' }}
                        >
                            <div className="m3-card w-full h-full flex flex-col items-center justify-center p-12 bg-[#F8F9FA] border-primary/20">
                                <div className="w-full space-y-10">
                                    <div className="space-y-3">
                                        <h4 className="text-xs font-bold tracking-widest text-primary uppercase text-center">Definition</h4>
                                        <p className="text-2xl text-[#202124] leading-relaxed text-center">{currentWord.definition}</p>
                                    </div>

                                    <div className="h-px w-20 bg-primary/10 mx-auto" />

                                    <div className="space-y-3">
                                        <h4 className="text-xs font-bold tracking-widest text-[#5F6368] uppercase text-center">Example</h4>
                                        <p className="text-lg text-[#5F6368] italic text-center font-normal leading-relaxed">
                                            "{currentWord.example}"
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className="flex items-center justify-center gap-10">
                <button
                    onClick={handlePrev}
                    disabled={currentWordIndex === 0}
                    className="p-5 rounded-full bg-white border border-muted hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
                >
                    <ArrowLeft className="w-6 h-6 text-[#202124]" />
                </button>

                <button
                    onClick={() => setIsFlipped(!isFlipped)}
                    className="px-10 py-4 rounded-full bg-primary text-white font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-95 flex items-center gap-3 text-lg"
                >
                    <RotateCw className="w-5 h-5" />
                    {isFlipped ? 'Show Word' : 'Show Meaning'}
                </button>

                <button
                    onClick={handleNext}
                    disabled={currentWordIndex === words.length - 1}
                    className="p-5 rounded-full bg-white border border-muted hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
                >
                    <ArrowRight className="w-6 h-6 text-[#202124]" />
                </button>
            </div>

            {currentWordIndex === words.length - 1 && isFlipped && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 text-center"
                >
                    <div className="inline-flex items-center gap-3 text-[#1E8E3E] bg-[#E6F4EA] px-6 py-3 rounded-full font-medium">
                        <CheckCircle className="w-5 h-5" />
                        <span>Topic Set Completed!</span>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
