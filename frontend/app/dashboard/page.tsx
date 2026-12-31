'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getProfile, logout } from '@/lib/auth';
import type { User } from '@/types/auth';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProfile()
      .then(setUser)
      .catch(() => router.push('/login'))
      .finally(() => setLoading(false));
  }, [router]);

  async function handleLogout() {
    await logout();
    router.push('/login');
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="border-b bg-white px-6 py-4 flex items-center justify-between">
        <span className="text-lg font-bold text-gray-900">BusinessOS</span>
        <button
          onClick={handleLogout}
          className="rounded-lg border border-gray-300 px-4 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
        >
          Logout
        </button>
      </nav>

      <div className="mx-auto max-w-4xl px-6 py-10">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome, {user?.name} 👋
        </h1>
        <p className="mt-1 text-sm text-gray-500">{user?.email}</p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {['Appointments', 'Customers', 'Services'].map((item) => (
            <div key={item} className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm font-medium text-gray-500">{item}</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">0</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
