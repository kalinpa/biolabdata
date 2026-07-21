'use client';

import AdminSidebar from '@/components/admin/AdminSidebar';
import PostForm from '@/components/admin/PostForm';

export default function NewPostPage() {
  return (
    <div className="min-h-screen bg-neutral-100">
      <AdminSidebar />

      <main className="lg:ml-64 p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-neutral-900">
            Нова публикация
          </h1>
        </div>

        <div className="card p-6 lg:p-8 max-w-4xl">
          <PostForm />
        </div>
      </main>
    </div>
  );
}
