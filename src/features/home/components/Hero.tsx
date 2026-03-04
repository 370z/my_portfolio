import { Github, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { useProfileQuery } from "../hooks/useHomeQueries";
import { FormattedDescription } from "@/shared/utils";

function TypewriterEffect({ words }: { words: string[] }) {
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [reverse, setReverse] = useState(false);
    const [blink, setBlink] = useState(true);

    useEffect(() => {
        const timeout2 = setTimeout(() => setBlink((prev) => !prev), 500);
        return () => clearTimeout(timeout2);
    }, [blink]);

    useEffect(() => {
        if (index === words.length) return;

        if (subIndex === words[index].length + 1 && !reverse) {
            const timeout = setTimeout(() => setReverse(true), 1000);
            return () => clearTimeout(timeout);
        }

        if (subIndex === 0 && reverse) {
            setReverse(false);
            setIndex((prev) => (prev + 1) % words.length);
            return;
        }

        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + (reverse ? -1 : 1));
        }, reverse ? 40 : 100);

        return () => clearTimeout(timeout);
    }, [subIndex, index, reverse, words]);

    return (
        <div className="font-mono text-teal-400 text-sm sm:text-lg h-8 mb-6 flex items-center opacity-80">
            <span className="text-slate-500 mr-2">➜</span>
            <span className="text-indigo-400 mr-2">~/portfolio</span>
            <span className="text-slate-500 mr-2">$</span>
            {`${words[index].substring(0, subIndex)}`}
            <span className={`${blink ? 'opacity-100' : 'opacity-0'} inline-block w-2 h-4 bg-teal-400 ml-1 translate-y-[2px]`}></span>
        </div>
    );
}

export default function Hero() {
    const { data: profile, isLoading, error } = useProfileQuery();

    if (isLoading) return (
        <section className="pt-20 sm:pt-32 relative animate-pulse">
            <div className="h-8 w-64 bg-white/5 rounded-lg mb-6"></div>
            <div className="h-24 w-full max-w-2xl bg-white/5 rounded-2xl mb-8"></div>
            <div className="h-16 w-full max-w-xl bg-white/5 rounded-xl"></div>
        </section>
    );

    if (error || !profile) return null;

    return (
        <section className="pt-20 sm:pt-32 relative">
            <div className="absolute top-0 left-0 w-72 h-72 bg-teal-500/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
            <div className="absolute top-40 right-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-[120px] -z-10 animate-pulse delay-700"></div>

            <div className="animate-fade-in">
                <TypewriterEffect words={[
                    'git commit -m "Hello World"',
                    'npm run develop-future',
                    'docker compose up -d success',
                    'bun run portfolio.ts'
                ]} />
                <div className="mb-6">
                    <h1 className="text-[clamp(2.5rem,8vw,5.5rem)] font-black tracking-tighter leading-[0.9] display-title drop-shadow-2xl flex flex-wrap gap-x-8 gap-y-2">
                        <span className="text-white">{profile.name.split(' ')[0]}</span>
                        <span className="text-slate-500/40">{profile.name.split(' ')[1]}</span>
                    </h1>
                </div>

                <div className="mb-10 space-y-2">
                    <h2 className="text-[clamp(1.5rem,4vw,3rem)] font-bold tracking-tight leading-tight">
                        <span className="text-slate-500 mr-3">{profile.taglineText}</span>
                        <span className="text-gradient brightness-110">{profile.taglineHighlight}</span>
                    </h2>
                </div>

                <FormattedDescription text={profile.description} className="text-[clamp(1rem,1.5vw,1.25rem)] text-slate-400 max-w-2xl leading-relaxed mb-12 font-light tracking-wide opacity-90" />

                <div className="flex flex-wrap gap-4 animate-slide-up">
                    <a href="mailto:patcharapong.rk@gmail.com" className="group px-8 py-4 bg-teal-500 text-slate-900 font-bold rounded-2xl hover:bg-teal-400 transition-all flex items-center gap-2 shadow-xl shadow-teal-500/20 active:scale-95">
                        <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /> Contact Me
                    </a>
                    <a href="https://github.com/370z" target="_blank" className="group px-8 py-4 bg-white/5 text-white font-bold rounded-2xl hover:bg-white/10 transition-all flex items-center gap-2 border border-white/10 backdrop-blur-md active:scale-95">
                        <Github size={20} className="group-hover:rotate-12 transition-transform" /> View GitHub
                    </a>
                </div>
            </div>
        </section>
    );
}
