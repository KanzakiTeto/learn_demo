import { motion } from 'framer-motion';
import { Mic, BookOpen, ArrowRight, Activity, Trophy, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const ActionCard = ({ title, desc, icon: Icon, to }: any) => (
    <Link to={to} className="block group">
        <motion.div
            whileHover={{ y: -2 }}
            className="m3-card p-8 h-full bg-[#F3F6FC] border-0 hover:bg-[#E8F0FE] transition-all"
        >
            <div className="flex justify-between items-start mb-10">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm">
                    <Icon className="w-6 h-6 text-primary" />
                </div>
                <div className="w-10 h-10 rounded-full bg-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all shadow-sm">
                    <ArrowRight className="w-5 h-5 text-primary" />
                </div>
            </div>

            <h3 className="text-2xl font-medium mb-3 text-[#202124]">{title}</h3>
            <p className="text-[#5F6368] leading-relaxed text-sm lg:text-base">{desc}</p>
        </motion.div>
    </Link>
);

const StatBadge = ({ label, value, icon: Icon }: any) => (
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#F8F9FA] border border-black/5 flex-1">
        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
            <Icon className="w-5 h-5 text-primary" />
        </div>
        <div>
            <p className="text-xs font-medium text-[#5F6368] uppercase tracking-wider">{label}</p>
            <p className="text-xl font-semibold text-[#202124]">{value}</p>
        </div>
    </div>
);

export default function Home() {
    return (
        <div className="max-w-4xl mx-auto space-y-12 pb-20">
            <header className="space-y-2">
                <h1 className="text-4xl lg:text-5xl font-medium text-[#202124]">
                    Good evening, Scholar
                </h1>
                <p className="text-lg text-[#5F6368]">Welcome back to your practice space.</p>
            </header>

            <div className="flex flex-wrap gap-4">
                <StatBadge label="Practices" value="0" icon={Activity} />
                <StatBadge label="Streak" value="1 Day" icon={Trophy} />
                <StatBadge label="Target" value="8.0" icon={Sparkles} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <ActionCard
                    title="Speaking Simulator"
                    desc="Simulate the IELTS speaking exam parts with active timers and random topics."
                    icon={Mic}
                    to="/speaking"
                />
                <ActionCard
                    title="Vocabulary Booster"
                    desc="Expand your academic vocabulary with topic-based interactive flashcards."
                    icon={BookOpen}
                    to="/vocab"
                />
            </div>

            <section className="bg-secondary/30 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-primary/10">
                <div className="space-y-2 text-center md:text-left">
                    <h3 className="text-xl font-medium text-primary">Weekly Challenge</h3>
                    <p className="text-[#5F6368]">Complete 3 Speaking Part 2 sessions to earn a badge.</p>
                </div>
                <button className="px-8 py-3 bg-primary text-white rounded-full font-medium hover:shadow-lg transition-all active:scale-95">
                    View Progress
                </button>
            </section>
        </div>
    );
}
