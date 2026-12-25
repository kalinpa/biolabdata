
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, Image } from 'lucide-react';
import Link from 'next/link';

export default function NewPostPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    titleBg: '',
    titleEn: '',
    slug: '',
    excerptBg: '',
    excerptEn: '',
    contentBg: '',
    contentEn: '',
    image: '',
    published: false,
  });

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setFormData({
      ...formData,
      titleBg: title,
      slug: generateSlug(title),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/admin/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push('/admin/blog');
      } else {
        alert('Грешка при създаване на поста');
      }
    } catch (error) {
      console.error('Error creating post:', error);
      alert('Грешка при създаване на поста');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl">
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/admin/blog"
          className="p-2 hover:bg-neutral-100 rounded-lg"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold">Нов пост</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Заглавие (BG) *
            </label>
            <input
              type="text"
              value={formData.titleBg}
              onChange={handleTitleChange}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Заглавие (EN) *
            </label>
            <input
              type="text"
              value={formData.titleEn}
              onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Slug</label>
          <input
            type="text"
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            className="w-full p-3 border rounded-lg bg-neutral-50"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            <span className="flex items-center gap-2">
              <Image className="w-4 h-4" />
              Картинка (URL)
            </span>
          </label>
          <input
            type="url"
            value={formData.image}
            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            placeholder="https://images.unsplash.com/..."
          />
          <p className="text-sm text-neutral-500 mt-1">
            Използвайте <a href="https://unsplash.com" target="_blank" className="text-primary-600 hover:underline">Unsplash</a> за безплатни картинки
          </p>
          {formData.image && (
            <div className="mt-3">
              <img src={formData.image} alt="Preview" className="w-full max-w-md h-48 object-cover rounded-lg" />
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Резюме (BG)
            </label>
            <textarea
              value={formData.excerptBg}
              onChange={(e) => setFormData({ ...formData, excerptBg: e.target.value })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              rows={3}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Резюме (EN)
            </label>
            <textarea
              value={formData.excerptEn}
              onChange={(e) => setFormData({ ...formData, excerptEn: e.target.value })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              rows={3}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Съдържание (BG) *
          </label>
          <textarea
            value={formData.contentBg}
            onChange={(e) => setFormData({ ...formData, contentBg: e.target.value })}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            rows={10}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Съдържание (EN) *
          </label>
          <textarea
            value={formData.contentEn}
            onChange={(e) => setFormData({ ...formData, contentEn: e.target.value })}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            rows={10}
            required
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="published"
            checked={formData.published}
            onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
            className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
          />
          <label htmlFor="published" className="text-sm font-medium">
            Публикувай веднага
          </label>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 disabled:opacity-50"
          >
            <Save className="w-5 h-5" />
            {loading ? 'Запазване...' : 'Запази'}
          </button>
          <Link
            href="/admin/blog"
            className="px-6 py-3 border rounded-lg hover:bg-neutral-50"
          >
            Отказ
          </Link>
        </div>
      </form>
    </div>
  );
}
