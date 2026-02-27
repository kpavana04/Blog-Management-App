'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

const categories = ['Reviews', 'Gaming Culture', 'Indie Spotlight', 'Opinion'];

export default function CreatePage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: '',
    content: '',
    author: '',
    category: 'Reviews',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (!form.content.trim()) errs.content = 'Content is required';
    //if (!form.author.trim()) errs.author = 'Author name is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.id) {
          router.push(`/posts/${data.id}`);
        } else {
          router.push('/');
        }
        router.refresh();
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to create post');
      }
    } catch {
      alert('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const wordCount = form.content.trim()
    ? form.content.trim().split(/\s+/).length
    : 0;
  const readTime = Math.ceil(wordCount / 225) || 0;

  return (
    <>
      <Navbar />
      <div className="min-h-screen cosmic-bg pt-28 pb-24 px-6 text-white">
        <div className="max-w-3xl mx-auto">
          {/* Page header */}
          <div className="fade-in mb-10">

            <Link
              href="/"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm group mb-6"
            >
              <span className="group-hover:-translate-x-1 transition-transform inline-block">←</span>
              Back to all posts
            </Link>

            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white">
              Create New Post
            </h1>
            <p className="text-white mt-3 text-lg font-light">
              Share your thoughts with the gaming community.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="fade-in stagger-1">
            <div className="glass rounded-3xl p-8 md:p-10 border border-white/10 space-y-7">
              {/* Title */}
              <div className="form-group">
                <label htmlFor="title" className="text-base font-semibold text-white mb-2 tracking-wide px-3 py-1 rounded" style={{background: 'black'}}>
                  Post Title
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Enter a compelling title..."
                  className={`cosmic-input w-full px-5 py-4 rounded-xl text-white text-lg placeholder:text-gray-500 ${errors.title ? 'border-gray-400!' : ''
                    }`}
                  autoComplete="off"
                />
                {errors.title && (
                  <p className="text-red-400 text-xs mt-2">{errors.title}</p>
                )}
              </div>

              {/* Author & Category row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="form-group">
                  <label htmlFor="author" className="text-base font-semibold text-white mb-2 tracking-wide px-3 py-1 rounded" style={{background: 'black'}}>
                    Author
                  </label>
                  <input
                    type="text"
                    id="author"
                    name="author"
                    value={form.author}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`cosmic-input w-full px-5 py-4 rounded-xl text-white placeholder:text-gray-500 ${errors.author ? 'border-gray-400!' : ''
                      }`}
                    autoComplete="off"
                  />
                  {errors.author && (
                    <p className="text-red-400 text-xs mt-2">{errors.author}</p>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="category" className="text-base font-semibold text-white mb-2 tracking-wide px-3 py-1 rounded" style={{background: 'black'}}>
                    Category
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-xl text-white appearance-none cursor-pointer border border-gray-700 bg-black focus:border-gray-400 focus:ring-2 focus:ring-gray-400"
                  >
                    {categories.map(c => (
                      <option key={c} value={c} className="bg-black text-white">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Content */}
              <div className="form-group">
                <div className="flex items-center justify-between">
                  <label htmlFor="content" className="text-base font-semibold text-white mb-2 tracking-wide px-3 py-1 rounded" style={{background: 'black'}}>
                    Content
                  </label>
                  {wordCount > 0 && (
                    <span className="text-xs text-slate-500">
                      {wordCount} words · ~{readTime} min read
                    </span>
                  )}
                </div>
                <textarea
                  id="content"
                  name="content"
                  value={form.content}
                  onChange={handleChange}
                  placeholder="Write your article here. Use blank lines to create paragraphs... Paste images to upload."
                  rows={14}
                  className={`cosmic-input w-full px-5 py-4 rounded-xl text-white placeholder:text-gray-500 resize-y leading-relaxed ${errors.content ? 'border-gray-400!' : ''}`}
                  onPaste={async (e) => {
                    const items = e.clipboardData?.items;
                    if (!items) return;
                    for (const item of items) {
                      if (item.type.startsWith('image/')) {
                        e.preventDefault();
                        const file = item.getAsFile();
                        if (!file) return;
                        const formData = new FormData();
                        formData.append('image', file);
                        const res = await fetch('/api/upload', { method: 'POST', body: formData });
                        const data = await res.json();
                        if (data.url) {
                          // Insert markdown image at cursor
                          const textarea = e.target as HTMLTextAreaElement;
                          const start = textarea.selectionStart;
                          const end = textarea.selectionEnd;
                          const before = form.content.slice(0, start);
                          const after = form.content.slice(end);
                          const md = `![pasted image](${data.url})`;
                          setForm(f => ({ ...f, content: before + md + after }));
                          // Move cursor after inserted image
                          setTimeout(() => {
                            textarea.selectionStart = textarea.selectionEnd = start + md.length;
                          }, 0);
                        }
                      }
                    }
                  }}
                />
                {errors.content && (
                  <p className="text-red-400 text-xs mt-2">{errors.content}</p>
                )}
              </div>

              {/* Submit */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">

                <button
                  type="submit"
                  disabled={loading}
                  id="submit-post"
                  className="w-full sm:w-auto bg-linear-to-r from-black to-gray-900 hover:from-gray-800 hover:to-black text-white px-10 py-4 rounded-xl text-base font-semibold shadow-lg shadow-black/25 hover:shadow-gray-800/40 disabled:opacity-50 disabled:cursor-not-allowed transition-all border border-gray-700"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="inline-block w-4 h-4 border-2 border-[#b3ffd8]/30 border-t-[#00ff99] rounded-full animate-spin" />
                      Publishing...
                    </span>
                  ) : (
                    'Publish Post'
                  )}
                </button>

                <Link
                  href="/"
                  className="text-gray-400 hover:text-white text-sm transition-colors"
                >
                  Cancel
                </Link>
              </div>
            </div>
          </form>

          {/* Live Preview */}
          {(form.title || form.content) && (
            <div className="mt-10 fade-in">
              <h2 className="text-sm font-semibold text-white uppercase tracking-widest mb-4">
                📝 Live Preview
              </h2>
              <div className="rounded-3xl p-8 border border-gray-700 bg-linear-to-br from-black via-gray-900 to-gray-800 shadow-lg">
                {form.title && (
                  <h3 className="text-2xl font-bold text-white mb-4">{form.title}</h3>
                )}
                {form.author && (
                  <p className="text-sm text-gray-400 mb-4">
                    By {form.author}
                    {form.category && <span className="text-gray-500"> · {form.category}</span>}
                  </p>
                )}
                {form.content && (
                  <div className="text-gray-200 leading-relaxed whitespace-pre-line text-sm">
                    {(() => {
                      // Render markdown images and text
                      const content = form.content.slice(0, 500);
                      const parts = [];
                      let lastIdx = 0;
                      const imgRegex = /!\[.*?\]\((.*?)\)/g;
                      let match;
                      while ((match = imgRegex.exec(content))) {
                        if (match.index > lastIdx) {
                          parts.push(content.slice(lastIdx, match.index));
                        }
                        parts.push(
                          <img
                            key={match[1] + match.index}
                            src={match[1]}
                            alt="pasted"
                            className="my-4 max-w-full rounded-xl border border-gray-700/30"
                          />
                        );
                        lastIdx = match.index + match[0].length;
                      }
                      if (lastIdx < content.length) {
                        parts.push(content.slice(lastIdx));
                      }
                      return parts;
                    })()}
                    {form.content.length > 500 && (
                      <span className="text-gray-400">... (preview truncated)</span>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}