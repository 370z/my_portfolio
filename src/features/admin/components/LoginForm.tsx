import { User, Lock } from 'lucide-react';
import { useForm } from '@tanstack/react-form';
import { useLoginMutation } from '../hooks/useAdminMutations';

export default function LoginForm() {
    const loginMutation = useLoginMutation();

    const form = useForm({
        defaultValues: {
            username: '',
            password: '',
            honeypot: '',
        },
        onSubmit: async ({ value }) => {
            loginMutation.mutate(value);
        },
    });

    return (
        <div className="max-w-md mx-auto mt-20 p-8 glass-card rounded-2xl animate-fade-in">
            <div className="text-center mb-8">
                <div className="mx-auto w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4 border border-white/10">
                    <User className="text-teal-400" size={24} />
                </div>
                <h2 className="text-2xl font-bold display-title">Admin Login</h2>
                <p className="text-slate-400 text-sm mt-2">Enter credentials to manage your portfolio</p>
            </div>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    form.handleSubmit();
                }}
                className="space-y-4"
            >
                {/* Honeypot field - hidden from users, visible to bots */}
                <form.Field
                    name="honeypot"
                    children={(field) => (
                        <div className="opacity-0 absolute -z-50 h-0 overflow-hidden pointer-events-none">
                            <input
                                type="text"
                                tabIndex={-1}
                                autoComplete="off"
                                value={field.state.value}
                                onChange={(e) => field.handleChange(e.target.value)}
                                placeholder="Do not fill this"
                            />
                        </div>
                    )}
                />

                <form.Field
                    name="username"
                    children={(field) => (
                        <div className="relative">
                            <User className="absolute left-3 top-3.5 text-slate-500" size={18} />
                            <input
                                name={field.name}
                                value={field.state.value}
                                onBlur={field.handleBlur}
                                onChange={(e) => field.handleChange(e.target.value)}
                                type="text"
                                placeholder="Username"
                                className="w-full bg-black/20 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-teal-500 transition-all font-sans"
                                required
                            />
                        </div>
                    )}
                />

                <form.Field
                    name="password"
                    children={(field) => (
                        <div className="relative">
                            <Lock className="absolute left-3 top-3.5 text-slate-500" size={18} />
                            <input
                                name={field.name}
                                value={field.state.value}
                                onBlur={field.handleBlur}
                                onChange={(e) => field.handleChange(e.target.value)}
                                type="password"
                                placeholder="Password"
                                className="w-full bg-black/20 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-teal-500 transition-all font-sans"
                                required
                            />
                        </div>
                    )}
                />

                {loginMutation.isError && (
                    <p className="text-red-400 text-sm mt-2">{(loginMutation.error as Error).message}</p>
                )}

                <form.Subscribe
                    selector={(state) => [state.canSubmit, state.isSubmitting]}
                    children={([canSubmit, isSubmitting]) => (
                        <button
                            type="submit"
                            disabled={!canSubmit || isSubmitting || loginMutation.isPending}
                            className="w-full bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-900 font-bold py-3 rounded-lg transition-colors shadow-lg shadow-teal-500/20 active:scale-95 uppercase tracking-wider text-xs"
                        >
                            {isSubmitting || loginMutation.isPending ? 'Signing In...' : 'Sign In'}
                        </button>
                    )}
                />
            </form>
        </div>
    );
}
