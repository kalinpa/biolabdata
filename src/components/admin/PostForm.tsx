'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, AlertCircle } from 'lucide-react';

export interface PostFormData {
  titleBg: string;
  titleEn: string;
  slug: string;
  excerptBg: string;
  excerptEn: string;
  contentBg: string;
  contentEn: string;
  image: string;
  published: boolean;
}

const emptyPost: PostFormData = {
  titleBg: '',
  titleEn: '',
  slug: '',
  excerptBg: '',
  excerptEn: '',
  contentBg: '',
  contentEn: '',
  image: '',
  published: false,
};

export default function PostForm({
  postId,
  initialData,
}: {
  postId?: string;
  initialData?: PostFormData;
}) {
  const router = useRouter();
  const [form, setForm] = useState<PostFormData>(initialData || emptyPost);
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const set = (field: keyof PostFormData, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError('');

    try {
      const res = await fetch(
        postId ? `/api/admin/posts/${postId}` : '/api/admin/posts',
        {
          method: postId ? 'PATCH' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        }
      );

      if (res.ok) {
        router.push('/admin/blog');
        router.refresh();
      } else {
        const data = await res.json().catch(() => null);
        setError(data?.error || 'Възникна грешка при запазването.');
      }
    } catch {
      setError('Възникна грешка при запазването.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="label" htmlFor="titleBg">
            Заглавие (BG) *
          </label>
          <input
            id="titleBg"
            className="input"
            value={form.titleBg}
            onChange={(e) => set('titleBg', e.target.value)}
            required
          />
        </div>
        <div>
          <label className="label" htmlFor="titleEn">
            Заглавие (EN) *
          </label>
          <input
            id="titleEn"
            className="input"
            value={form.titleEn}
            onChange={(e) => set('titleEn', e.target.value)}
            required
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="label" htmlFor="slug">
            Slug (URL, латиница)
          </label>
          <input
            id="slug"
            className="input"
            value={form.slug}
            onChange={(e) => set('slug', e.target.value)}
            placeholder="ако е празно — генерира се от заглавието (EN)"
          />
        </div>
        <div>
          <label className="label" htmlFor="image">
            Изображение (URL)
          </label>
          <input
            id="image"
            type="url"
            className="input"
            value={form.image}
            onChange={(e) => set('image', e.target.value)}
            placeholder="https://..."
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="label" htmlFor="excerptBg">
            Резюме (BG)
          </label>
          <textarea
            id="excerptBg"
            rows={3}
            className="input resize-none"
            value={form.excerptBg}
            onChange={(e) => set('excerptBg', e.target.value)}
          />
        </div>
        <div>
          <label className="label" htmlFor="excerptEn">
            Резюме (EN)
          </label>
          <textarea
            id="excerptEn"
            rows={3}
            className="input resize-none"
            value={form.excerptEn}
            onChange={(e) => set('excerptEn', e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="contentBg">
          Съдържание (BG) *
        </label>
        <textarea
          id="contentBg"
          rows={12}
          className="input"
          value={form.contentBg}
          onChange={(e) => set('contentBg', e.target.value)}
          required
        />
        <p className="mt-1 text-sm text-neutral-500">
          Разделяйте абзаците с празен ред.
        </p>
      </div>

      <div>
        <label className="label" htmlFor="contentEn">
          Съдържание (EN) *
        </label>
        <textarea
          id="contentEn"
          rows={12}
          className="input"
          value={form.contentEn}
          onChange={(e) => set('contentEn', e.target.value)}
          required
        />
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="published"
          checked={form.published}
          onChange={(e) => set('published', e.target.checked)}
          className="w-5 h-5 rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
        />
        <label htmlFor="published" className="text-sm text-neutral-700">
          Публикувана
        </label>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={isSaving}
          className="btn-primary disabled:opacity-50"
        >
          <Save className="w-5 h-5" />
          {isSaving ? 'Запазване...' : 'Запази'}
        </button>
        <button
          type="button"
          onClick={() => router.push('/admin/blog')}
          className="text-neutral-600 hover:text-neutral-900 font-medium"
        >
          Отказ
        </button>
      </div>
    </form>
  );
}
