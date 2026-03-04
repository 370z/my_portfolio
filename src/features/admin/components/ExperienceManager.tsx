import { Edit2, Plus, Trash2, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useExperienceQuery } from '../../home/hooks/useHomeQueries';
import { useUpsertExperienceMutation, useDeleteExperienceMutation } from '../hooks/useAdminMutations';
import { useForm } from '@tanstack/react-form';
import { FormattedDescription } from '@/shared/utils';

export default function ExperienceManager() {
    const { data: experiences = [], isLoading } = useExperienceQuery();
    const upsertMutation = useUpsertExperienceMutation();
    const deleteMutation = useDeleteExperienceMutation();

    const [editingExpId, setEditingExpId] = useState<number | null>(null);

    const form = useForm({
        defaultValues: {
            role: '',
            company: '',
            period: '',
            description: '',
        },
        onSubmit: async ({ value }) => {
            upsertMutation.mutate({
                ...value,
                id: editingExpId || undefined
            }, {
                onSuccess: () => {
                    form.reset();
                    setEditingExpId(null);
                }
            });
        },
    });

    const handleEditExp = (exp: any) => {
        setEditingExpId(exp.id);
        form.setFieldValue('role', exp.role);
        form.setFieldValue('company', exp.company);
        form.setFieldValue('period', exp.period);
        form.setFieldValue('description', exp.description);
    };

    const handleCancelEditExp = () => {
        setEditingExpId(null);
        form.reset();
    };

    const handleDeleteExp = (id: number) => {
        if (window.confirm('Are you sure you want to delete this experience?')) {
            deleteMutation.mutate(id);
        }
    };

    if (isLoading) return <div className="animate-pulse space-y-4"><div className="h-24 bg-white/5 rounded-2xl w-full"></div><div className="h-24 bg-white/5 rounded-2xl w-full"></div></div>;

    return (
        <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 glass-card p-8 rounded-2xl sticky top-28 sm:top-32">
                <h2 className="text-xl font-black mb-8 flex items-center gap-3 display-title">
                    <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center border border-teal-500/20">
                        {editingExpId ? <Edit2 size={16} className="text-teal-400" /> : <Plus size={16} className="text-teal-400" />}
                    </div>
                    {editingExpId ? 'Edit Experience' : 'New Experience'}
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
                        name="role"
                        children={(field) => (
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-teal-400/80 uppercase tracking-widest">Role</label>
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
                        name="company"
                        children={(field) => (
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-teal-400/80 uppercase tracking-widest">Company</label>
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
                        name="period"
                        children={(field) => (
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-teal-400/80 uppercase tracking-widest">Period</label>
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
                                    {editingExpId ? 'Update' : 'Create'}
                                </button>
                            )}
                        />
                        {editingExpId && (
                            <button type="button" onClick={handleCancelEditExp} className="px-6 bg-white/5 border border-white/10 text-white font-bold py-4 rounded-xl hover:bg-white/10 transition-all text-xs uppercase tracking-widest active:scale-95">
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <div className="lg:col-span-7 space-y-6">
                {experiences.map((exp: any) => (
                    <div key={exp.id} className={`glass-card rounded-3xl p-6 sm:p-8 flex items-center justify-between gap-8 transition-all hover:border-teal-500/30 ${editingExpId === exp.id ? 'ring-2 ring-teal-500 shadow-2xl shadow-teal-500/10' : ''}`}>
                        <div className="overflow-hidden">
                            <h3 className="font-bold text-xl text-white truncate display-title">{exp.role}</h3>
                            <p className="text-sm text-teal-400 mt-1 font-bold">{exp.company}</p>
                            <p className="text-xs text-slate-500 font-black uppercase tracking-widest mt-2 px-3 py-1 bg-white/5 rounded-full w-fit border border-white/5">{exp.period}</p>
                            <FormattedDescription text={exp.description} className="text-sm text-slate-400 mt-4 line-clamp-2 leading-relaxed" />
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                            <button onClick={() => handleEditExp(exp)} className="p-4 bg-white/5 hover:bg-teal-500 hover:text-slate-900 rounded-2xl transition-all shadow-sm border border-white/5 active:scale-90">
                                <Edit2 size={18} />
                            </button>
                            <button
                                onClick={() => handleDeleteExp(exp.id)}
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
