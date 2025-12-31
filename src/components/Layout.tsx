import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Mic, Home, GraduationCap } from 'lucide-react';
import { cn } from '../lib/utils';

const NavItem = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => {
    const location = useLocation();
    const isActive = location.pathname === to;

    return (
        <Link to={to} className="block group mb-1 px-3">
            <div
                className={cn(
                    "flex items-center gap-4 px-6 py-3 rounded-full transition-all duration-200",
                    isActive
                        ? "bg-secondary text-secondary-foreground font-semibold"
                        : "text-muted-foreground hover:bg-black/5 hover:text-foreground"
                )}
            >
                <Icon className={cn("w-5 h-5 transition-transform duration-200 group-hover:scale-110", isActive ? "fill-current" : "")} />
                <span className="text-sm font-medium tracking-wide">{label}</span>
            </div>
        </Link>
    );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="min-h-screen bg-[#F8F9FA] text-[#202124] flex">
            {/* M3 Navigation Drawer */}
            <aside className="w-[280px] hidden md:flex flex-col py-4 bg-[#F8F9FA]">
                <div className="flex items-center gap-3 px-8 h-12 mb-8 mt-2">
                    <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white shadow-sm">
                        <GraduationCap className="w-5 h-5" />
                    </div>
                    <h1 className="text-xl font-medium text-[#202124] tracking-tight">IELTS Mate</h1>
                </div>

                <nav className="space-y-1">
                    <NavItem to="/" icon={Home} label="Home" />
                    <NavItem to="/speaking" icon={Mic} label="Speaking" />
                    <NavItem to="/vocab" icon={BookOpen} label="Vocabulary" />
                </nav>

                <div className="mt-auto px-8 py-4 text-xs text-muted-foreground border-t border-black/5 mx-3">
                    <p>© 2025 IELTS Mate</p>
                    <p className="mt-1 opacity-60">Material Design 3</p>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 m-0 md:m-4 md:ml-0 bg-white md:rounded-[28px] overflow-hidden shadow-sm border border-black/5">
                <div className="h-full overflow-auto p-6 md:p-12 lg:p-16">
                    {children}
                </div>
            </main>
        </div>
    );
};
