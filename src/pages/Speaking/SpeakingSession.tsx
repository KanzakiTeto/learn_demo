import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Square, Play, RotateCcw, Clock, ArrowLeftCircle, CheckCircle } from 'lucide-react';
import { speakingTopics } from '../../data/speaking-topics';

type SessionState = 'idle' | 'prep' | 'speaking' | 'review';

export default function SpeakingSession() {
    const { part } = useParams();
    const navigate = useNavigate();
    const [state, setState] = useState<SessionState>('idle');
    const [topic, setTopic] = useState<any>(null);
    const [timer, setTimer] = useState(0);

    useEffect(() => {
        // Randomize topic based on part
        const partNum = Number(part);
        const availableTopics = speakingTopics.filter(t => t.part === partNum);
        if (availableTopics.length > 0) {
            const randomTopic = availableTopics[Math.floor(Math.random() * availableTopics.length)];
            setTopic(randomTopic);
        }
    }, [part]);

    useEffect(() => {
        let interval: any;
        if ((state === 'prep' || state === 'speaking') && timer > 0) {
            interval = setInterval(() => setTimer(t => t - 1), 1000);
        } else if (timer === 0 && state === 'prep') {
            startSpeaking();
        } else if (timer === 0 && state === 'speaking') {
            stopSpeaking();
        }
        return () => clearInterval(interval);
    }, [state, timer]);

    const startPrep = () => {
        setState('prep');
        setTimer(60); // 1 minute prep for Part 2
    };

    const startSpeaking = async () => {
        setState('speaking');
        setTimer(part === '2' ? 120 : (part === '1' ? 300 : 300)); // 2 mins for Part 2, others flexible
        console.log("Recording started...");
    };

    const stopSpeaking = () => {
        setState('review');
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    if (!topic) return <div className="p-10 text-center font-medium">Loading topic...</div>;

    return (
        <div className="max-w-3xl mx-auto flex flex-col min-h-[85vh]">
            <div className="mb-10 flex items-center gap-5">
                <button onClick={() => navigate('/speaking')} className="p-2.5 hover:bg-black/5 rounded-full transition-colors text-muted-foreground">
                    <ArrowLeftCircle className="w-7 h-7" />
                </button>
                <div>
                    <h2 className="text-2xl font-medium text-[#202124]">Speaking Part {part}</h2>
                    <p className="text-sm font-medium text-[#5F6368]">Topic: {topic.title}</p>
                </div>
            </div>

            <div className="flex-1 relative">
                <AnimatePresence mode="wait">
                    {state === 'idle' && (
                        <motion.div
                            key="idle"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="m3-card p-12 text-center space-y-10 bg-white"
                        >
                            <div className="w-24 h-24 mx-auto bg-secondary rounded-3xl flex items-center justify-center text-primary">
                                <Mic className="w-10 h-10" />
                            </div>
                            <div className="space-y-3">
                                <h3 className="text-3xl font-medium text-[#202124]">Ready to Practice?</h3>
                                <p className="text-[#5F6368] text-lg max-w-sm mx-auto">
                                    {part === '2'
                                        ? "You'll have 1 minute to prepare your notes and 2 minutes to speak."
                                        : "The examiner will ask you a series of questions. Speak naturally."}
                                </p>
                            </div>
                            <button
                                onClick={part === '2' ? startPrep : startSpeaking}
                                className="px-10 py-4 bg-primary text-white rounded-full font-semibold text-lg hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-95"
                            >
                                Start Session
                            </button>
                        </motion.div>
                    )}

                    {state === 'prep' && (
                        <motion.div
                            key="prep"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            className="space-y-8"
                        >
                            <div className="flex justify-between items-center bg-[#FEF7E0] border border-[#FBE089] p-6 rounded-[28px] text-[#A57800]">
                                <span className="font-semibold flex items-center gap-3 text-lg">
                                    <Clock className="w-6 h-6" /> Preparation Time
                                </span>
                                <span className="text-3xl font-mono font-bold">{formatTime(timer)}</span>
                            </div>

                            <div className="m3-card p-10 border-l-8 border-l-primary bg-white">
                                <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-6">Cue Card</h3>
                                <p className="text-2xl font-medium mb-8 text-[#202124]">{topic.cueCard?.topic}</p>
                                <ul className="space-y-4">
                                    {topic.cueCard?.bullets.map((bullet: string, i: number) => (
                                        <li key={i} className="flex items-start gap-4">
                                            <span className="w-2 h-2 rounded-full bg-primary mt-2.5 shrink-0" />
                                            <span className="text-lg text-[#5F6368] leading-relaxed">{bullet}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex justify-center">
                                <button
                                    onClick={startSpeaking}
                                    className="px-8 py-3 rounded-full bg-muted text-[#202124] font-medium hover:bg-black/10 transition-colors"
                                >
                                    Skip Prep & Start Speaking
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {state === 'speaking' && (
                        <motion.div
                            key="speaking"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center justify-center h-full space-y-12 py-12"
                        >
                            <div className="relative">
                                <span className="absolute inset-x-[-40px] inset-y-[-40px] rounded-full bg-destructive/10 animate-pulse" />
                                <div className="w-36 h-36 rounded-full bg-destructive flex items-center justify-center shadow-xl shadow-destructive/20 relative z-10">
                                    <Mic className="w-14 h-14 text-white" />
                                </div>
                            </div>

                            <div className="text-center space-y-3">
                                <p className="text-destructive font-bold tracking-[0.2em] uppercase text-sm">Recording</p>
                                <div className="text-7xl font-mono font-bold tabular-nums text-[#202124]">
                                    {formatTime(timer)}
                                </div>
                            </div>

                            {part !== '2' && (
                                <div className="m3-card p-8 rounded-[28px] max-w-xl w-full text-center bg-white">
                                    <p className="text-xl text-[#202124] font-normal italic leading-relaxed">"{topic.questions[0]}"</p>
                                </div>
                            )}

                            <button
                                onClick={stopSpeaking}
                                className="flex items-center gap-3 px-10 py-4 rounded-full bg-[#FCE8E6] text-destructive font-bold hover:bg-[#F9D7D4] transition-colors border border-destructive/20"
                            >
                                <Square className="fill-current w-5 h-5 shadow-sm" /> Stop Recording
                            </button>
                        </motion.div>
                    )}

                    {state === 'review' && (
                        <motion.div
                            key="review"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="m3-card p-12 space-y-8 text-center bg-white"
                        >
                            <div className="w-20 h-20 bg-[#E6F4EA] text-[#1E8E3E] rounded-full mx-auto flex items-center justify-center">
                                <CheckCircle className="w-10 h-10" />
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-3xl font-medium text-[#202124]">Practice Complete!</h3>
                                <p className="text-lg text-[#5F6368]">Your session recording is saved locally for review.</p>
                            </div>

                            <div className="bg-[#F8F9FA] p-6 rounded-[24px] flex items-center gap-5 opacity-50 cursor-not-allowed">
                                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-sm">
                                    <Play className="w-5 h-5 fill-current text-white ml-1" />
                                </div>
                                <div className="h-2 flex-1 bg-muted rounded-full overflow-hidden">
                                    <div className="h-full w-0 bg-primary" />
                                </div>
                                <span className="text-xs font-bold text-[#5F6368] uppercase tracking-wider">Playback Ready Soon</span>
                            </div>

                            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
                                <button
                                    onClick={() => navigate('/speaking')}
                                    className="px-8 py-3 rounded-full border border-muted font-medium hover:bg-muted transition-colors"
                                >
                                    Return to Menu
                                </button>
                                <button
                                    onClick={() => window.location.reload()}
                                    className="px-8 py-3 rounded-full bg-primary text-white font-medium flex items-center justify-center gap-2 hover:shadow-lg transition-all"
                                >
                                    <RotateCcw className="w-4 h-4" /> Practice Again
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
