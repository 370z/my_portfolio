import { RefreshCcw, AlertCircle } from 'lucide-react'

export default function ErrorComponent({ error }: { error: any }) {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 animate-fade-in">
            <div className="w-24 h-24 bg-red-500/10 rounded-3xl flex items-center justify-center mb-8 border border-red-500/20 shadow-2xl">
                <AlertCircle className="text-red-400" size={48} />
            </div>

            <h1 className="text-4xl md:text-5xl font-black mb-4 display-title text-red-400">Application Error</h1>

            <div className="glass-card p-6 rounded-2xl max-w-2xl mb-10 w-full text-left bg-red-500/5 border-red-500/10">
                <p className="text-slate-300 font-mono text-sm overflow-x-auto whitespace-pre-wrap">
                    {error?.message || 'An unexpected error occurred. Please try again later.'}
                </p>
            </div>

            <button
                onClick={() => window.location.reload()}
                className="group flex items-center gap-2 px-8 py-4 bg-white text-slate-900 font-bold rounded-2xl hover:bg-slate-200 transition-all shadow-xl active:scale-95"
            >
                <RefreshCcw size={20} className="group-hover:rotate-180 transition-transform duration-500" />
                Refresh Page
            </button>
        </div>
    )
}
