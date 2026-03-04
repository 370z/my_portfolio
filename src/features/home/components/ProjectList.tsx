import { Code2, ExternalLink, Image as ImageIcon } from "lucide-react";
import { useProjectsQuery } from "../hooks/useHomeQueries";
import { FormattedDescription } from "@/shared/utils";
import { useState } from "react";
import ProjectPreviewModal from "./ProjectPreviewModal";


export default function ProjectList() {
    const { data: projects = [], isLoading } = useProjectsQuery();
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    if (isLoading) {
        return (
            <div className="grid md:grid-cols-2 gap-8">
                {[1, 2].map((i) => (
                    <div key={i} className="h-64 bg-white/5 rounded-3xl animate-pulse"></div>
                ))}
            </div>
        );
    }

    return (
        <section id="projects" className="animate-fade-in scroll-mt-32">
            <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                        <Code2 className="text-indigo-400" size={20} />
                    </div>
                    <h2 className="text-3xl font-black display-title">My Projects</h2>
                </div>
                <div className="h-px flex-1 bg-linear-to-r from-indigo-500/20 to-transparent ml-8 hidden md:block"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {projects.map((project) => (
                    <div key={project.id} className="group glass-card p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-teal-500/5">
                        <div className="flex justify-between items-start mb-6">
                            <div className="space-y-1">
                                <h3 className="text-2xl font-bold group-hover:text-teal-400 transition-colors display-title">{project.title}</h3>
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {project.tech.map((t, i) => (
                                        <span key={i} className="px-2 py-0.5 text-[10px] uppercase tracking-widest font-black bg-white/5 text-slate-400 rounded-md border border-white/5 group-hover:border-teal-500/20 group-hover:text-teal-400/80 transition-colors">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="flex gap-2">
                                {project.imageUrl && (
                                    <button
                                        onClick={() => setPreviewUrl(project.imageUrl)}
                                        className="p-3 bg-white/5 rounded-2xl text-slate-500 hover:text-white hover:bg-teal-500 hover:shadow-lg hover:shadow-teal-500/20 transition-all active:scale-90"
                                        title="Preview"
                                    >
                                        <ImageIcon size={20} />
                                    </button>
                                )}
                                <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-2xl text-slate-500 hover:text-white hover:bg-teal-500 hover:shadow-lg hover:shadow-teal-500/20 transition-all active:scale-90">
                                    <ExternalLink size={20} />
                                </a>
                            </div>
                        </div>
                        <FormattedDescription text={project.description} className="text-slate-400 mb-0 text-sm leading-relaxed" />
                    </div>
                ))}
                {projects.length === 0 && (
                    <div className="col-span-full py-32 text-center glass-card rounded-3xl border-dashed border-2 flex flex-col items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                            <Code2 className="text-slate-600" size={32} />
                        </div>
                        <p className="text-slate-500 font-bold italic">Projects are currently incubating...</p>
                    </div>
                )}
            </div>

            {previewUrl && (
                <ProjectPreviewModal imageUrl={previewUrl} onClose={() => setPreviewUrl(null)} />
            )}
        </section>
    );
}

