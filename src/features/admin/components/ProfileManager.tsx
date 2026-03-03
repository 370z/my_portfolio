import { Save, User } from 'lucide-react';
import { useProfileQuery } from '../../home/hooks/useHomeQueries';
import { useUpdateProfileMutation } from '../hooks/useAdminMutations';
import { useForm } from '@tanstack/react-form';

export default function ProfileManager() {
    const { data: profile, isLoading } = useProfileQuery();
    const updateProfileMutation = useUpdateProfileMutation();

    const form = useForm({
        defaultValues: {
            name: profile?.name || '',
            taglineText: profile?.taglineText || '',
            taglineHighlight: profile?.taglineHighlight || '',
            description: profile?.description || '',
        },
        onSubmit: async ({ value }) => {
            updateProfileMutation.mutate(value, {
                onSuccess: () => alert('Profile updated successfully!')
            });
        },
    });

    if (isLoading) return <div className="animate-pulse h-64 bg-white/5 rounded-2xl"></div>;

    return (
        <div className="glass-card p-8 rounded-2xl max-w-2xl">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 display-title">
                <User size={20} className="text-teal-400" /> Hero Section Content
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
                    name="name"
                    children={(field) => (
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-teal-400/80 uppercase tracking-widest">Title / Name</label>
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <form.Field
                        name="taglineText"
                        children={(field) => (
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-teal-400/80 uppercase tracking-widest">Tagline (Normal)</label>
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
                        name="taglineHighlight"
                        children={(field) => (
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-teal-400/80 uppercase tracking-widest">Tagline (Highlight)</label>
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
                </div>

                <form.Field
                    name="description"
                    children={(field) => (
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-teal-400/80 uppercase tracking-widest">Description</label>
                            <textarea
                                name={field.name}
                                value={field.state.value}
                                onBlur={field.handleBlur}
                                onChange={(e) => field.handleChange(e.target.value)}
                                required
                                rows={4}
                                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-teal-500 focus:outline-none transition-all font-sans"
                            />
                        </div>
                    )}
                />

                <form.Subscribe
                    selector={(state) => [state.canSubmit, state.isSubmitting]}
                    children={([canSubmit, isSubmitting]) => (
                        <button
                            type="submit"
                            disabled={!canSubmit || isSubmitting || updateProfileMutation.isPending}
                            className="flex items-center justify-center gap-2 group w-full sm:w-auto px-8 bg-teal-500 disabled:opacity-50 text-slate-900 font-bold py-4 rounded-xl hover:bg-teal-400 transition-all shadow-lg shadow-teal-500/10 active:scale-95 text-xs uppercase tracking-widest"
                        >
                            <Save size={18} className="group-hover:scale-110 transition-transform" />
                            {isSubmitting || updateProfileMutation.isPending ? 'Saving...' : 'Save Profile'}
                        </button>
                    )}
                />
            </form>
        </div>
    );
}
