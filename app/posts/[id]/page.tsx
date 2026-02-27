'use client';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { type Post } from '@/lib/posts';

const catColors: Record<string, string> = {
  'Reviews': 'from-gray-800 to-gray-900',
  'Gaming Culture': 'from-gray-800 to-gray-900',
  'Indie Spotlight': 'from-gray-800 to-gray-900',
  'Opinion': 'from-gray-800 to-gray-900',
};

const catEmojis: Record<string, string> = {
  'Reviews': '⭐',
  'Gaming Culture': '🕹️',
  'Indie Spotlight': '💎',
  'Opinion': '🔥',
};

export default function PostPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [post, setPost] = useState<Post | null>(null);
  const [allPosts, setAllPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postRes, allRes] = await Promise.all([
          fetch(`/api/posts/${id}`),
          fetch('/api/posts'),
        ]);
        if (!postRes.ok) {
          router.push('/');
          return;
        }
        const postData = await postRes.json();
        const allData = await allRes.json();
        setPost(postData);
        setAllPosts(allData);
      } catch {
        router.push('/');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, router]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen cosmic-bg pt-20">
          {/* Skeleton hero */}
          <div className="w-full h-64 skeleton" />
          <div className="max-w-4xl mx-auto px-6 py-16">
            <div className="glass rounded-3xl p-10">
              <div className="h-8 w-3/4 skeleton mb-8" />
              <div className="space-y-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="h-5 skeleton" style={{ width: `${85 + Math.random() * 15}%` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (!post) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen cosmic-bg pt-20 flex flex-col items-center justify-center">
          <div className="glass rounded-3xl p-10 text-center">
            <h1 className="text-3xl font-bold mb-4 text-rose-500">Post Not Found</h1>
            <p className="text-white mb-6">The post you are looking for does not exist or could not be loaded.</p>
            <Link href="/" className="text-[#00ff99] hover:underline">Back to Home</Link>
          </div>
        </div>
      </>
    );
  }

  const readTime = Math.ceil(post.content.split(/\s+/).length / 200) || 1;
  const date = new Date(post.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const gradient = catColors[post.category] ?? 'from-slate-600 to-slate-700';
  const emoji = catEmojis[post.category] ?? '📝';

  // Split content into paragraphs
  const rawParagraphs = post.content.split(/\n\n+/);
  const paragraphs =
    rawParagraphs.length > 1
      ? rawParagraphs.map(p => p.replace(/\n/g, ' ').trim()).filter(Boolean)
      : post.content.split(/\n+/).map(p => p.trim()).filter(Boolean);

  const midpoint = Math.floor(paragraphs.length / 2);
  const pullQuote = paragraphs[midpoint]?.split('. ')[0] + '.';

  // Related posts (same category)
  const related = allPosts
    .filter(p => p.id !== post.id && p.category === post.category)
    .slice(0, 2);

  const handleDelete = async () => {
    setDeleting(true);
    await fetch(`/api/posts/${post.id}`, { method: 'DELETE' });
    router.push('/');
  };

  const authorInitials = post.author
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase();

  return (
    <>
      <Navbar />
      <div className="min-h-screen cosmic-bg pt-20">

        {/* ── HERO BANNER ── */}
        <div className="relative w-full bg-black overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
          <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-20 text-center fade-in">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-gray-800 to-gray-900 backdrop-blur-sm px-5 py-2 rounded-full text-sm font-semibold mb-6 text-white shadow-lg">
              {emoji} <span className="font-bold text-white">{post.category}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-8 text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.18)]">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 text-white text-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gray-800 to-gray-900 flex items-center justify-center text-xs font-bold text-white">
                  {authorInitials}
                </div>
                <span className="font-medium text-white">{post.author}</span>
              </div>
              <span className="hidden sm:inline text-white">·</span>
              <span className="text-white">📅 {date}</span>
              <span className="hidden sm:inline text-white">·</span>
              <span className="text-white">⏳ {readTime} min read</span>
            </div>
          </div>
        </div>

        {/* ── ARTICLE BODY ── */}
        <div className="max-w-4xl mx-auto px-6 py-12 md:py-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-10 group text-sm hover:-translate-y-1 duration-200"
          >
            <span className="group-hover:-translate-x-1 transition-transform inline-block">←</span>
            Back to all posts
          </Link>

            <div className="glass rounded-3xl p-6 sm:p-8 md:p-12 mb-10 fade-in">
            {/* Render content with images */}
            {(() => {
              // Combine all paragraphs for markdown image parsing
              const content = post.content;
              const parts = [];
              let lastIdx = 0;
              const imgRegex = /!\[.*?\]\((.*?)\)/g;
              let match;
              while ((match = imgRegex.exec(content))) {
                if (match.index > lastIdx) {
                  // Split by double newlines for paragraphs
                  const textChunk = content.slice(lastIdx, match.index);
                  textChunk.split(/\n\n+/).forEach((p, idx) => {
                    if (p.trim()) {
                      parts.push(
                        <p key={lastIdx + idx} className="text-white text-base md:text-lg leading-relaxed mb-7">
                          {p}
                        </p>
                      );
                    }
                  });
                }
                parts.push(
                      <img
                        key={match[1] + match.index}
                        src={match[1]}
                        alt="pasted"
                        className="my-8 max-w-full rounded-xl border border-gray-700/30"
                      />
                );
                lastIdx = match.index + match[0].length;
              }
              if (lastIdx < content.length) {
                content.slice(lastIdx).split(/\n\n+/).forEach((p, idx) => {
                  if (p.trim()) {
                    parts.push(
                      <p key={lastIdx + idx} className="text-white text-base md:text-lg leading-relaxed mb-7">
                        {p}
                      </p>
                    );
                  }
                });
              }
              return parts;
            })()}
          </div>

          {/* ── AUTHOR CARD ── */}
          <div className="glass rounded-3xl p-7 mb-10 flex items-center gap-5 fade-in">
            <div
              className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-xl font-bold text-white shrink-0`}
            >
              {authorInitials}
            </div>
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-[3px] mb-1">Written by</p>
              <p className="text-lg font-semibold text-white">{post.author}</p>
              <p className="text-gray-400 text-sm mt-0.5">
                GameZone contributor · <span className="text-gray-500">{post.category}</span>
              </p>
            </div>
          </div>

          {/* ── RELATED POSTS ── */}
          {related.length > 0 && (
            <div className="mb-10 fade-in">
              <h2 className="text-xl font-bold mb-5 text-white">
                More in <span className="text-gray-400">{post.category}</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {related.map(r => (
                  <Link key={r.id} href={`/posts/${r.id}`}>
                    <div className="glass rounded-2xl p-6 hover:bg-orange-100/10 transition-all border border-white/10 cursor-pointer group h-full">
                      <div
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs bg-gradient-to-r ${catColors[r.category] ?? 'from-gray-800 to-gray-900'} text-white mb-3`}
                      >
                        {catEmojis[r.category]} <span className="text-gray-400">{r.category}</span>
                      </div>
                      <h3 className="text-base font-semibold text-white group-hover:text-gray-300 transition-colors leading-snug mb-2">
                        {r.title}
                      </h3>
                      <p className="text-gray-400 text-sm line-clamp-2">
                        {r.content.slice(0, 120)}...
                      </p>
                      <p className="text-gray-400 text-sm mt-4 font-medium">
                        Read article →
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* ── BOTTOM ACTIONS ── */}
          <div className="flex items-center justify-between fade-in">
            <Link
              href="/"
              className="glass px-6 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all text-sm font-medium hover:-translate-y-1 duration-200"
              id="back-to-posts"
            >
              ← All Posts
            </Link>

            {!showConfirm ? (
              <button
                onClick={() => setShowConfirm(true)}
                className="glass px-6 py-3 rounded-xl text-white hover:text-gray-300 hover:bg-gray-800 transition-all text-sm font-medium"
                id="delete-post-btn"
              >
                🗑️ Delete Post
              </button>
            ) : (
              <div className="glass rounded-xl px-6 py-3 flex items-center gap-3 border border-gray-700/40">
                <span className="text-slate-300 text-sm">Are you sure?</span>
                <button
                  onClick={() => setShowConfirm(false)}
                  className="glass px-6 py-3 rounded-xl text-white hover:text-gray-300 hover:bg-gray-800 transition-all text-sm font-medium"
                  id="cancel-delete"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-600 text-white text-sm font-medium transition-all disabled:opacity-50"
                  id="confirm-delete"
                >
                  {deleting ? 'Deleting...' : 'Yes, Delete'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}