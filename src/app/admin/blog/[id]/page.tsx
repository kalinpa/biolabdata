
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, Image, Trash2 } from 'lucide-react';
import Link from 'next/link';

interface Props {
  params: { id: string };
}

export default function EditPostPage({ params }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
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

  useEffect(() => {
    fetch(`/api/admin/posts/${params.id}`)
      .then((res) => res.json())
      .then((data) => {
        setFormData({
          titleBg: data.titleBg || '',
          titleEn: data.titleEn || '',
          slug: data.slug || '',
          excerptBg: data.excerptBg || '',
          excerptEn: data.excerptEn || '',
          contentBg: data.contentBg || '',
          contentEn: data.contentEn || '',
          image: data.image || '',
          published: data.published || false,
        });
      });
  }, [params.id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`/api/admin/posts/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push('/admin/blog');
      } else {
        alert('Грешка при обновяване на поста');
      }
    } catch (error) {
      console.error('Error updating post:', error);
      alert('Грешка при обновяване на поста');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Сигурни ли сте, че искате да изтриете този пост?')) return;
    
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/posts/${params.id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        router.push('/admin/blog');
      } else {
        alert('Грешка при изтриване на поста');
      }
    } catch (error) {
      console.error('Error deleting post:', error);
      alert('Грешка при изтриване на поста');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link href="/admin/blog" className="p-2 hover:bg-neutral-100 rounded-lg">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-2xl font-bold">Редактирай пост</h1>
        </div>
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="flex items-center gap-2 text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg"
        >
          <Trash2 className="w-4 h-4" />
          {deleting ? 'Изтриване...' : 'Изтрий'}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Заглавие (BG) *</label>
            <input
              type="text"
              value={formData.titleBg}
              onChange={(e) => setFormData({ ...formData, titleBg: e.target.value })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Заглавие (EN) *</label>
            <input
              type="text"
              value={formData.titleEn}
              onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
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
            <span className="flex items-center gap-2"><Image className="w-4 h-4" />Картинка (URL)</span>
          </label>
          <input
            type="url"
            value={formData.image}
            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
            placeholder="https://images.unsplash.com/..."
          />
          {formData.image && (
            <img src={formData.image} alt="Preview" className="mt-3 w-full max-w-md h-48 object-cover rounded-lg" />
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Резюме (BG)</label>
            <textarea
              value={formData.excerptBg}
              onChange={(e) => setFormData({ ...formData, excerptBg: e.target.value })}
              className="w-full p-3 border rounded-lg"
              rows={3}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Резюме (EN)</label>
            <textarea
              value={formData.excerptEn}
              onChange={(e) => setFormData({ ...formData, excerptEn: e.target.value })}
              className="w-full p-3 border rounded-lg"
              rows={3}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Съдържание (BG) *</label>
          <textarea
            value={formData.contentBg}
            onChange={(e) => setFormData({ ...formData, contentBg: e.target.value })}
            className="w-full p-3 border rounded-lg"
            rows={10}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Съдържание (EN) *</label>
          <textarea
            value={formData.contentEn}
            onChange={(e) => setFormData({ ...formData, contentEn: e.target.value })}
            className="w-full p-3 border rounded-lg"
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
            className="w-4 h-4"
          />
          <label htmlFor="published">Публикуван</label>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 disabled:opacity-50"
          >
            <Save className="w-5 h-5" />
            {loading ? 'Запазване...' : 'Запази промените'}
          </button>
          <Link href="/admin/blog" className="px-6 py-3 border rounded-lg hover:bg-neutral-50">
            Отказ
          </Link>
        </div>
      </form>
    </div>
  );
}
