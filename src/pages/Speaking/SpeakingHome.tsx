import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Clock, Sparkles } from 'lucide-react';

const ModeCard = ({ title, subtitle, duration, onClick }: any) => (
    <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        onClick={onClick}
        className="m3-card w-full text-left p-8 bg-white hover:bg-secondary/20 transition-all group flex flex-col h-full"
    >
        <div className="flex justify-between items-start mb-6 w-full">
            <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <Play className="w-5 h-5 ml-0.5 fill-current" />
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground bg-muted px-3 py-1.5 rounded-full">
                <Clock className="w-3 h-3" />
                {duration}
            </div>
        </div>

        <h3 className="text-2xl font-medium mb-2 text-[#202124]">{title}</h3>
        <p className="text-[#5F6368] text-sm leading-relaxed mb-8 flex-1">{subtitle}</p>

        <div className="text-primary font-medium text-sm flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            Start Practice <Play className="w-3 h-3 fill-current" />
        </div>
    </motion.button>
);

export default function SpeakingHome() {
    const navigate = useNavigate();

    return (
        <div className="max-w-4xl mx-auto space-y-12">
            <header className="space-y-4">
                <h1 className="text-4xl font-medium text-[#202124]">Speaking Simulator</h1>
                <p className="text-lg text-[#5F6368] max-w-2xl">
                    Simulate the IELTS speaking exam environment. Select a part to begin your practice session with active timers.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
                <ModeCard
                    title="Part 1: Interview"
                    subtitle="Brief answers about personal life, hobbies, and familiar topics."
                    duration="4-5 mins"
                    onClick={() => navigate('/speaking/session/1')}
                />
                <ModeCard
                    title="Part 2: Long Turn"
                    subtitle="Give a continuous talk on a specific topic provided on a cue card."
                    duration="3-4 mins"
                    onClick={() => navigate('/speaking/session/2')}
                />
                <ModeCard
                    title="Part 3: Discussion"
                    subtitle="Deeper conversation on abstract issues related to Part 2."
                    duration="4-5 mins"
                    onClick={() => navigate('/speaking/session/3')}
                />

                <div className="m3-card p-8 border-dashed border-2 border-muted bg-transparent flex flex-col items-center justify-center text-center gap-4 min-h-[220px]">
                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground/50">
                        <Sparkles className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-[#202124] font-medium">Full Mock Exam</p>
                        <p className="text-sm text-muted-foreground">Coming in the next update</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
