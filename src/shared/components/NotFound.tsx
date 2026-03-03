import { Link } from '@tanstack/react-router'
import { Home, SearchX } from 'lucide-react'

export default function NotFound() {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 animate-fade-in">
            <div className="w-24 h-24 bg-white/5 rounded-3xl flex items-center justify-center mb-8 border border-white/10 shadow-2xl">
                <SearchX className="text-teal-400" size={48} />
            </div>

            <h1 className="text-6xl md:text-8xl font-black mb-4 display-title text-gradient">404</h1>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">Oops! Page not found</h2>

            <p className="text-slate-400 max-w-md mb-10 text-lg leading-relaxed">
                The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>

            <Link
                to="/"
                className="group flex items-center gap-2 px-8 py-4 bg-teal-500 text-slate-900 font-bold rounded-2xl hover:bg-teal-400 transition-all shadow-xl shadow-teal-500/20 active:scale-95"
            >
                <Home size={20} className="group-hover:-translate-y-0.5 transition-transform" />
                Back to Home
            </Link>
        </div>
    )
}
