'use client';
import { useEffect, useState, useMemo } from 'react';
import Navbar from '@/components/Navbar';
import PostCard from '@/components/PostCard';
import { type Post } from '@/lib/posts';

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]); //posts-> stores blog posts, setPosts -> updates blog posts, []-> starts an empty arry, <Post[]> -> ts says "this will be an arr of Post objects"
  const [search, setSearch] = useState('');//search -> stores what user types in search box, setSearch -> updates search text, '' -> starts empty
  const [catFilter, setCatFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/posts');
      const data = await res.json(); 
      setPosts(data); //stores posts in state
    } catch (err) {
      console.error('Failed to fetch posts:', err);
    } finally { //runs no matter what
      setLoading(false); //stops loading state
    }
  };
  //home page -> fetch('/api/posts') -> api route -> posts.ts -> posts-data.json

  useEffect(() => {
    fetchPosts();
  }, []); //[] -> run this only once when page loads
  //user opens homepage: loading=true -> fetchPosts() runs -> store posts -> loading=false -> page updates

/*
fetchPosts() runs -> loading = true -> api called -> backend returns posts -> posts state updated -> component re-renders -> loading = false -> UI updates to show posts
 */

//backend gets posts from: posts/route.ts -> calls lib/posts.ts (reads posts-data.json)
  const categories = useMemo(() => {
    const cats = new Set(posts.map(p => p.category));
    return ['All', ...Array.from(cats)];
  }, [posts]);
/*How categories are extracted:
posts-data.json
   ↓
lib/posts.ts
   ↓
api/posts/route.ts
   ↓
fetch('/api/posts')
   ↓
setPosts(data)
   ↓
posts state
   ↓
posts.map(p => p.category)
 */
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts
      .filter(p => catFilter === 'All' || p.category === catFilter)
      .filter(p => {
        if (!q) return true;
        return (
          p.title.toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q) ||
          p.author.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      });
  }, [posts, search, catFilter]);

  const handleDelete = async (id: number) => {
    await fetch(`/api/posts/${id}`, { method: 'DELETE' });
    fetchPosts();
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen cosmic-bg pt-24 pb-24">
        {/* Hero Section */}
        <div className="px-6 text-center pt-12 pb-4">
          <div className="max-w-4xl mx-auto fade-in">
              <div className="mb-6 inline-block px-6 py-2.5 rounded-full text-xs tracking-[4px] uppercase font-semibold bg-black text-white shadow-lg">
  <span className="text-white notranslate">✨</span>
  <span className="ml-2">Gaming Articles & Reviews</span>
</div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.18)]">
              GAMEZONE
            </h1>
            <p className="text-xl mt-5 font-light max-w-2xl mx-auto text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.12)]">
              Deep dives, honest reviews, and bold opinions from the world of gaming.
            </p>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="max-w-7xl mx-auto px-6 mt-12 flex flex-col md:flex-row gap-5 items-center justify-between">
          {/* Search input */}
          <div className="relative w-full max-w-md">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-lg pointer-events-none">
              🔍
            </span>
            <input
              type="text"
              id="search-input"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-10 py-4 rounded-2xl text-base text-white placeholder:text-gray-500 bg-black border border-gray-700 focus:border-gray-400 focus:ring-2 focus:ring-gray-400 transition-all outline-none"
              autoComplete="off"
              spellCheck={false}
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                aria-label="Clear search"
                id="clear-search"
              >
                ✕
              </button>
            )}
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setCatFilter(c)}
                id={`filter-${c.toLowerCase().replace(/\s+/g, '-')}`}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 border border-gray-700 ${catFilter === c
                    ? 'bg-black text-white shadow-lg shadow-black/20'
                    : 'bg-black text-white hover:text-gray-300 hover:bg-gray-800'
                  }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        {search && (
          <div className="max-w-7xl mx-auto px-6 mt-5 text-slate-400 text-sm fade-in">
            {filtered.length === 0
              ? `No results found for "${search}"`
              : `${filtered.length} article${filtered.length !== 1 ? 's' : ''} found for "${search}"`}
          </div>
        )}

        {/* Post Grid */}
        <div className="max-w-7xl mx-auto px-6 mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {loading ? (
            // Skeleton loaders
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass rounded-3xl overflow-hidden border border-white/5">
                <div className="h-1.5 skeleton" />
                <div className="p-7">
                  <div className="h-6 w-24 skeleton mb-5" />
                  <div className="h-7 w-full skeleton mb-3" />
                  <div className="h-7 w-3/4 skeleton mb-4" />
                  <div className="h-4 w-full skeleton mb-2" />
                  <div className="h-4 w-full skeleton mb-2" />
                  <div className="h-4 w-2/3 skeleton mb-6" />
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full skeleton" />
                    <div>
                      <div className="h-4 w-24 skeleton mb-1" />
                      <div className="h-3 w-16 skeleton" />
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : filtered.length > 0 ? (
            filtered.map((post, i) => (
              <div key={post.id} className={`fade-in stagger-${Math.min(i + 1, 5)}`}>
                <PostCard 
                  post={post} 
                  onDelete={handleDelete}
                  theme="green-dark-vibrant"
                />
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 fade-in">
              <div className="text-6xl mb-5">🎮</div>
              <p className="text-slate-400 text-xl font-light">No articles found.</p>
              <button
                onClick={() => {
                  setSearch('');
                  setCatFilter('All');
                }}
                id="clear-filters"
                className="mt-6 px-7 py-3 glass rounded-xl text-[#00ff99] hover:bg-white/10 transition-all text-sm font-medium"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </main>
    </>
  );
}



/*
useState->const [variableName, functionToUpdateIt] = useState(initialValue);
*/