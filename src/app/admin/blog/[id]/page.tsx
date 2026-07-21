'use client';

import { useEffect, useState } from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import PostForm, { PostFormData } from '@/components/admin/PostForm';

export default function EditPostPage({
  params,
}: {
  params: { id: string };
}) {
  const [post, setPost] = useState<PostFormData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await fetch(`/api/admin/posts/${params.id}`);
        if (res.ok) {
          const data = await res.json();
          setPost({
            titleBg: data.titleBg || '',
            titleEn: data.titleEn || '',
            slug: data.slug || '',
            excerptBg: data.excerptBg || '',
            excerptEn: data.excerptEn || '',
            contentBg: data.contentBg || '',
            contentEn: data.contentEn || '',
            image: data.image || '',
            published: !!data.published,
          });
        }
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [params.id]);

  return (
    <div className="min-h-screen bg-neutral-100">
      <AdminSidebar />

      <main className="lg:ml-64 p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-neutral-900">
            Редакция на публикация
          </h1>
        </div>

        <div className="card p-6 lg:p-8 max-w-4xl">
          {loading ? (
            <p className="text-neutral-500">Зареждане...</p>
          ) : post ? (
            <PostForm postId={params.id} initialData={post} />
          ) : (
            <p className="text-neutral-500">Публикацията не е намерена.</p>
          )}
        </div>
      </main>
    </div>
  );
}
