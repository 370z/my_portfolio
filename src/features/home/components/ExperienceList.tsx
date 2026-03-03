import { Briefcase } from "lucide-react";
import { useExperienceQuery } from "../hooks/useHomeQueries";

export default function ExperienceList() {
    const { data: experiences = [], isLoading } = useExperienceQuery();

    if (isLoading) {
        return (
            <div className="space-y-10">
                {[1, 2].map((i) => (
                    <div key={i} className="h-32 bg-white/5 rounded-2xl animate-pulse ml-10 sm:ml-20"></div>
                ))}
            </div>
        );
    }

    return (
        <section id="experience" className="animate-fade-in scroll-mt-32">
            <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center border border-teal-500/20">
                        <Briefcase className="text-teal-400" size={20} />
                    </div>
                    <h2 className="text-3xl font-black display-title">Journey</h2>
                </div>
                <div className="h-px flex-1 bg-linear-to-r from-teal-500/20 to-transparent ml-8 hidden md:block"></div>
            </div>

            <div className="space-y-10 relative">
                <div className="absolute left-[19px] sm:left-[31px] top-4 bottom-4 w-px bg-linear-to-b from-teal-500/50 via-indigo-500/50 to-transparent"></div>

                {experiences.map((exp) => (
                    <div key={exp.id} className="group relative pl-10 sm:pl-20">
                        <div className="absolute left-4 sm:left-6 top-3 w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-slate-950 border-2 border-teal-500 shadow-[0_0_10px_rgba(20,184,166,0.5)] group-hover:scale-150 transition-transform z-10"></div>

                        <div className="glass-card p-5 sm:p-6 rounded-2xl border-white/5 hover:border-teal-500/30 transition-all">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-4 mb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-white display-title">{exp.role}</h3>
                                    <div className="text-teal-400 font-bold tracking-wide mt-1">{exp.company}</div>
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-white/5 px-4 py-2 rounded-full border border-white/5 h-fit w-fit">
                                    {exp.period}
                                </span>
                            </div>
                            <p className="text-slate-400 text-sm sm:text-md leading-relaxed font-medium">
                                {exp.description}
                            </p>
                        </div>
                    </div>
                ))}

                {experiences.length === 0 && (
                    <div className="py-20 text-center glass-card rounded-3xl border-dashed border-2 ml-10 sm:ml-20">
                        <p className="text-slate-500 font-bold italic">The journey has just begun.</p>
                    </div>
                )}
            </div>
        </section>
    );
}
