'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Pencil, Trash2, Eye, EyeOff } from 'lucide-react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { cn } from '@/lib/utils';

interface Post {
  id: string;
  slug: string;
  titleBg: string;
  titleEn: string;
  published: boolean;
  publishedAt: string | null;
  createdAt: string;
}

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/admin/posts');
      if (res.ok) {
        setPosts(await res.json());
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const togglePublished = async (post: Post) => {
    const res = await fetch(`/api/admin/posts/${post.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ published: !post.published }),
    });
    if (res.ok) {
      fetchPosts();
    }
  };

  const deletePost = async (post: Post) => {
    if (!confirm(`Да изтрия ли „${post.titleBg}"? Действието е необратимо.`)) {
      return;
    }
    const res = await fetch(`/api/admin/posts/${post.id}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      fetchPosts();
    }
  };

  return (
    <div className="min-h-screen bg-neutral-100">
      <AdminSidebar />

      <main className="lg:ml-64 p-6 lg:p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-neutral-900">Блог</h1>
            <p className="text-neutral-600">Управление на публикациите</p>
          </div>
          <Link href="/admin/blog/new" className="btn-primary">
            <Plus className="w-5 h-5" />
            Нова публикация
          </Link>
        </div>

        <div className="card">
          <div className="divide-y divide-neutral-100">
            {loading ? (
              <div className="p-6 text-center text-neutral-500">
                Зареждане...
              </div>
            ) : posts.length > 0 ? (
              posts.map((post) => (
                <div
                  key={post.id}
                  className="p-6 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-neutral-900 truncate">
                      {post.titleBg}
                    </p>
                    <p className="text-sm text-neutral-500 truncate">
                      /{post.slug} ·{' '}
                      {new Date(post.createdAt).toLocaleDateString('bg-BG')}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span
                      className={cn(
                        'px-3 py-1 rounded-full text-xs font-medium',
                        post.published
                          ? 'bg-green-100 text-green-700'
                          : 'bg-neutral-100 text-neutral-600'
                      )}
                    >
                      {post.published ? 'Публикувана' : 'Чернова'}
                    </span>
                    <button
                      onClick={() => togglePublished(post)}
                      title={post.published ? 'Скрий' : 'Публикувай'}
                      className="p-2 text-neutral-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                    >
                      {post.published ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                    <Link
                      href={`/admin/blog/${post.id}`}
                      title="Редактирай"
                      className="p-2 text-neutral-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                    >
                      <Pencil className="w-5 h-5" />
                    </Link>
                    <button
                      onClick={() => deletePost(post)}
                      title="Изтрий"
                      className="p-2 text-neutral-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-6 text-center text-neutral-500">
                Няма публикации. Създайте първата с бутона горе.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
