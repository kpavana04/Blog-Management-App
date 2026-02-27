'use client';
import Link from 'next/link';
import { useState } from 'react';
import ConfirmModal from './ConfirmModal';

type Post = {
  id: number;
  title: string;
  content: string;
  author: string;
  category: string;
  createdAt: string;
};

const catConfig: Record<string, { emoji: string; gradient: string; text: string }> = {
  'Reviews': { emoji: '⭐', gradient: 'from-gray-800 to-gray-900', text: 'text-white' },
  'Gaming Culture': { emoji: '🕹️', gradient: 'from-gray-800 to-gray-900', text: 'text-white' },
  'Indie Spotlight': { emoji: '💎', gradient: 'from-gray-800 to-gray-900', text: 'text-white' },
  'Opinion': { emoji: '🔥', gradient: 'from-gray-800 to-gray-900', text: 'text-white' },
};

export default function PostCard({
  post,
  onDelete,
  theme,
}: {
  post: Post;
  onDelete: (id: number) => void;
  theme?: string;
}) {
  const [showConfirm, setShowConfirm] = useState(false);

  const excerpt = post.content.length > 160
    ? post.content.slice(0, 160) + '…'
    : post.content;

  const readTime = Math.ceil(post.content.split(/\s+/).length / 225) || 1;

  const date = new Date(post.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const cat = catConfig[post.category] || { emoji: '📝', gradient: 'from-gray-700 to-gray-900', text: 'text-gray-400' };
  const authorInitials = post.author
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase();

  return (
    <>
      <div className="glass post-card rounded-3xl overflow-hidden border flex flex-col border-white/10 bg-black">


        <div className="p-7 flex-1 flex flex-col">
          {/* Category badge */}
          <div className="flex items-center justify-between mb-5">
            <span className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r ${cat.gradient} text-white shadow-lg`}>
              {cat.emoji} {post.category}
            </span>
            <span className="text-xs text-white flex items-center gap-1">
              ⏳ {readTime} min read
            </span>
          </div>

          {/* Title */}
          <Link href={`/posts/${post.id}`} className={`block group`}>
            <h3 className="text-xl font-bold leading-tight text-white group-hover:text-gray-300 transition-colors duration-300">
              {post.title}
            </h3>
          </Link>

          {/* Excerpt */}
          <p className="mt-3 text-sm leading-relaxed line-clamp-3 flex-1 transition-colors duration-300 text-white group-hover:text-gray-300">
            {excerpt}
          </p>

          {/* Author & date */}
          <div className="mt-6 flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${cat.gradient} flex items-center justify-center text-[10px] font-bold text-white`}>
              {authorInitials}
            </div>
            <div>
              <p className="text-sm font-medium transition-colors duration-300 text-white group-hover:text-gray-300">{post.author}</p>
              <p className="text-xs transition-colors duration-300 text-white group-hover:text-gray-300">{date}</p>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="px-7 py-4 flex justify-between items-center border-t border-white/10">
          <Link
            href={`/posts/${post.id}`}
            className="text-sm font-semibold transition-colors flex items-center gap-1.5 text-white hover:text-gray-300"
          >
            Read more
            <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <button
            onClick={() => setShowConfirm(true)}
            className="p-2 rounded-xl transition-all text-sm text-white hover:text-gray-300 hover:bg-gray-800/20"
            title="Delete this post"
            id={`delete-post-${post.id}`}
          >
            🗑️
          </button>
        </div>
      </div>

      <ConfirmModal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={() => {
          onDelete(post.id);
          setShowConfirm(false);
        }}
        title={post.title}
      />
    </>
  );
}