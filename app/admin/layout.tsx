import { createClient } from '@/lib/supabase/server';
import AdminSidebar from '@/components/AdminSidebar';

export const metadata = {
  title: 'Admin Panel',
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // If no user, we're on /admin/login (middleware redirects all other admin routes).
  // Render bare children without the sidebar wrapper.
  if (!user) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-ink-900 flex">
      <AdminSidebar userEmail={user.email || ''} />
      <main className="flex-1 lg:ml-64 min-h-screen">
        <div className="p-6 lg:p-10 pt-20 lg:pt-10">{children}</div>
      </main>
    </div>
  );
}
