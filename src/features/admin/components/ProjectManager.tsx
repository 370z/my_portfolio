import { Edit2, Plus, Trash2, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useProjectsQuery } from '../../home/hooks/useHomeQueries';
import { useUpsertProjectMutation, useDeleteProjectMutation, useUploadImageMutation, useDeleteImageMutation } from '../hooks/useAdminMutations';
import { useForm } from '@tanstack/react-form';
import { FormattedDescription } from '@/shared/utils';

export default function ProjectManager() {
    const { data: projects = [], isLoading } = useProjectsQuery();
    const upsertMutation = useUpsertProjectMutation();
    const deleteMutation = useDeleteProjectMutation();
    const uploadMutation = useUploadImageMutation();
    const deleteImageMutation = useDeleteImageMutation();

    const [editingProjectId, setEditingProjectId] = useState<number | null>(null);

    const form = useForm({
        defaultValues: {
            title: '',
            description: '',
            tech: '',
            link: '',
            imageUrl: '',
        },
        onSubmit: async ({ value }) => {
            const techArray = value.tech.split(',').map(t => t.trim()).filter(Boolean);

            upsertMutation.mutate({
                ...value,
                id: editingProjectId || undefined,
                tech: techArray
            }, {
                onSuccess: () => {
                    form.reset();
                    setEditingProjectId(null);
                }
            });
        },
    });

    const handleEditProject = (project: any) => {
        setEditingProjectId(project.id);
        form.setFieldValue('title', project.title);
        form.setFieldValue('description', project.description);
        form.setFieldValue('tech', project.tech.join(', '));
        form.setFieldValue('link', project.link);
        form.setFieldValue('imageUrl', project.imageUrl || '');
    };

    const handleCancelEditProject = () => {
        setEditingProjectId(null);
        form.reset();
    };

    const handleDeleteProject = (id: number) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            deleteMutation.mutate(id);
        }
    };

    if (isLoading) return <div className="animate-pulse space-y-4"><div className="h-32 bg-white/5 rounded-2xl w-full"></div><div className="h-32 bg-white/5 rounded-2xl w-full"></div></div>;

    return (
        <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 glass-card p-8 rounded-2xl sticky top-28 sm:top-32">
                <h2 className="text-xl font-black mb-8 flex items-center gap-3 display-title">
                    <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center border border-teal-500/20">
                        {editingProjectId ? <Edit2 size={16} className="text-teal-400" /> : <Plus size={16} className="text-teal-400" />}
                    </div>
                    {editingProjectId ? 'Edit Project' : 'New Project'}
                </h2>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        form.handleSubmit();
                    }}
                    className="space-y-6"
                >
                    <form.Field
                        name="title"
                        children={(field) => (
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-teal-400/80 uppercase tracking-widest">Project Name</label>
                                <input
                                    name={field.name}
                                    value={field.state.value}
                                    onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    required
                                    type="text"
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-teal-500 focus:outline-none transition-all font-sans"
                                />
                            </div>
                        )}
                    />
                    <form.Field
                        name="description"
                        children={(field) => (
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-teal-400/80 uppercase tracking-widest">Description</label>
                                <textarea
                                    name={field.name}
                                    value={field.state.value}
                                    onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    required
                                    rows={3}
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-teal-500 focus:outline-none transition-all font-sans"
                                />
                            </div>
                        )}
                    />
                    <form.Field
                        name="tech"
                        children={(field) => (
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-teal-400/80 uppercase tracking-widest">Tech (comma separated)</label>
                                <input
                                    name={field.name}
                                    value={field.state.value}
                                    onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    type="text"
                                    placeholder="React, Bun, D1"
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-teal-500 focus:outline-none transition-all font-sans"
                                />
                            </div>
                        )}
                    />
                    <form.Field
                        name="link"
                        children={(field) => (
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-teal-400/80 uppercase tracking-widest">URL</label>
                                <input
                                    name={field.name}
                                    value={field.state.value}
                                    onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    type="url"
                                    placeholder="https://"
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-teal-500 focus:outline-none transition-all font-sans"
                                />
                            </div>
                        )}
                    />
                    <form.Field
                        name="imageUrl"
                        children={(field) => (
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-teal-400/80 uppercase tracking-widest">Project Image</label>
                                <div className="space-y-4">
                                    {field.state.value ? (
                                        <div className="relative group">
                                            <img
                                                src={field.state.value}
                                                alt="Preview"
                                                className="w-full aspect-video object-cover rounded-xl border border-white/10"
                                            />
                                            <button
                                                type="button"
                                                onClick={async () => {
                                                    if (window.confirm('Delete this image?')) {
                                                        await deleteImageMutation.mutateAsync(field.state.value);
                                                        field.handleChange('');
                                                    }
                                                }}
                                                className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="relative">
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={async (e) => {
                                                    const file = e.target.files?.[0];
                                                    if (file) {
                                                        const formData = new FormData();
                                                        formData.append('file', file);
                                                        const blob = await uploadMutation.mutateAsync(formData);
                                                        field.handleChange(blob.url);
                                                    }
                                                }}
                                                className="hidden"
                                                id="image-upload"
                                            />
                                            <label
                                                htmlFor="image-upload"
                                                className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-white/10 rounded-xl hover:border-teal-500/50 hover:bg-white/5 transition-all cursor-pointer"
                                            >
                                                {uploadMutation.isPending ? (
                                                    <Loader2 size={24} className="text-teal-400 animate-spin" />
                                                ) : (
                                                    <>
                                                        <Plus size={24} className="text-teal-400/50 mb-2" />
                                                        <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Upload Image</span>
                                                    </>
                                                )}
                                            </label>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    />

                    <div className="flex gap-4 pt-4">
                        <form.Subscribe
                            selector={(state) => [state.canSubmit, state.isSubmitting]}
                            children={([canSubmit, isSubmitting]) => (
                                <button
                                    type="submit"
                                    disabled={!canSubmit || isSubmitting || upsertMutation.isPending}
                                    className="flex-1 bg-white disabled:opacity-50 text-slate-900 font-bold py-4 rounded-xl hover:bg-slate-200 transition-all shadow-lg active:scale-95 text-xs uppercase tracking-widest flex items-center justify-center gap-2"
                                >
                                    {(isSubmitting || upsertMutation.isPending) && <Loader2 size={16} className="animate-spin" />}
                                    {editingProjectId ? 'Update' : 'Create'}
                                </button>
                            )}
                        />
                        {editingProjectId && (
                            <button type="button" onClick={handleCancelEditProject} className="px-6 bg-white/5 border border-white/10 text-white font-bold py-4 rounded-xl hover:bg-white/10 transition-all text-xs uppercase tracking-widest active:scale-95">
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <div className="lg:col-span-7 space-y-6">
                {projects.map((project: any) => (
                    <div key={project.id} className={`glass-card rounded-3xl p-6 sm:p-8 flex items-center justify-between gap-8 transition-all hover:border-teal-500/30 ${editingProjectId === project.id ? 'ring-2 ring-teal-500 shadow-2xl shadow-teal-500/10' : ''}`}>
                        <div className="overflow-hidden">
                            <h3 className="font-bold text-xl text-white truncate display-title">{project.title}</h3>
                            <FormattedDescription text={project.description} className="text-sm text-slate-400 mt-2 line-clamp-2 leading-relaxed" />
                            <div className="flex flex-wrap gap-2 mt-5">
                                {project.tech.map((t: string) => (
                                    <span key={t} className="px-2 py-0.5 bg-white/5 border border-white/5 text-slate-400 text-[10px] font-black rounded uppercase tracking-widest">{t}</span>
                                ))}
                            </div>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                            <button onClick={() => handleEditProject(project)} className="p-4 bg-white/5 hover:bg-teal-500 hover:text-slate-900 rounded-2xl transition-all shadow-sm border border-white/5 active:scale-90">
                                <Edit2 size={18} />
                            </button>
                            <button
                                onClick={() => handleDeleteProject(project.id)}
                                disabled={deleteMutation.isPending}
                                className="p-4 bg-white/5 hover:bg-red-500 disabled:opacity-50 hover:text-white rounded-2xl transition-all shadow-sm border border-white/5 active:scale-90"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
