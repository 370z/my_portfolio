import { LogOut } from 'lucide-react';

interface AdminHeaderProps {
    onLogout: () => void;
}

export default function AdminHeader({ onLogout }: AdminHeaderProps) {
    return (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
                <h1 className="text-3xl font-bold display-title">Dashboard</h1>
                <p className="text-slate-400 mt-1">Refine and update your professional presence</p>
            </div>
            <div className="flex items-center gap-3">
                <button
                    onClick={onLogout}
                    className="flex items-center gap-2 px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all shadow-sm active:scale-95"
                >
                    <LogOut size={14} /> Sign Out
                </button>
            </div>
        </div>
    );
}
