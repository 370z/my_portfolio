import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react';
import { useAuthUserQuery, prefetchAuthUser } from '#/features/admin/hooks/useAdminQueries';
import { useLogoutMutation } from '#/features/admin/hooks/useAdminMutations';

import LoginForm from '#/features/admin/components/LoginForm';
import AdminHeader from '#/features/admin/components/AdminHeader';
import ProfileManager from '#/features/admin/components/ProfileManager';
import ProjectManager from '#/features/admin/components/ProjectManager';
import ExperienceManager from '#/features/admin/components/ExperienceManager';

export const Route = createFileRoute('/admin')({
  head: () => ({
    meta: [
      {
        name: 'robots',
        content: 'noindex, nofollow',
      },
    ],
  }),
  loader: async ({ context }) => {
    await prefetchAuthUser(context.queryClient)
  },
  component: AdminPanel,
})

function AdminPanel() {
  const { data: user, isLoading } = useAuthUserQuery();
  const logoutMutation = useLogoutMutation();
  const [activeTab, setActiveTab] = useState('projects'); // 'profile' | 'projects' | 'experience'

  if (isLoading) return <div className="min-h-screen flex items-center justify-center text-teal-500 animate-pulse font-black text-2xl tracking-tighter">AUTHENTICATING...</div>;

  if (!user) {
    return <LoginForm />;
  }

  return (
    <div className="animate-fade-in space-y-12 pb-20">
      <AdminHeader onLogout={() => logoutMutation.mutate()} />

      <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-none sticky top-20 z-20 bg-slate-950/80 backdrop-blur-md py-4 -mx-4 px-4 border-b border-white/5 sm:bg-transparent sm:backdrop-blur-none sm:border-none sm:static">
        {['projects', 'experience', 'profile'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-8 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all active:scale-95 ${activeTab === tab
              ? 'bg-teal-500 text-slate-900 shadow-lg shadow-teal-500/20'
              : 'bg-white/5 text-slate-400 border border-white/5 hover:bg-white/10'
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="animate-slide-up sm:mt-8">
        {activeTab === 'profile' && <ProfileManager />}
        {activeTab === 'projects' && <ProjectManager />}
        {activeTab === 'experience' && <ExperienceManager />}
      </div>
    </div>
  );
}