import { useState, useMemo, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Search,
  ChevronRight,
  Share2,
  Check,
  Clock,
} from 'lucide-react';
import { Button, PageBanner } from '../components/common';
import { useCms } from '../context/CmsContext';
import { formatDateShort } from '../utils/helpers';
import progixLogo from '../assets/progix-logo.png';
import blogBannerImg from '../assets/banners/blog_page_banner_image.webp';

const slugifyHeading = (txt = '') =>
  txt
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

function formatInline(text = '') {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 font-mono text-[13.5px]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function extractToc(content = '') {
  return content
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter((b) => b.startsWith('## '))
    .map((b) => {
      const label = b.replace(/^##\s+/, '').trim();
      return { id: slugifyHeading(label), label };
    });
}

function renderBlocks(text = '') {
  return text
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean)
    .map((block, idx) => {
      if (block.startsWith('```')) {
        const lines = block.split('\n');
        const lang = lines[0].replace(/```/, '').trim();
        const code = lines
          .slice(1, lines[lines.length - 1]?.startsWith('```') ? -1 : undefined)
          .join('\n');
        return (
          <div
            key={idx}
            className="my-6 rounded-xl overflow-hidden bg-[#0F172A] border border-slate-800"
          >
            {lang && (
              <div className="px-4 py-2 border-b border-slate-800 text-[11px] font-mono text-slate-400">
                {lang}
              </div>
            )}
            <pre className="p-4 sm:p-5 text-[13px] leading-relaxed font-mono text-slate-100 overflow-x-auto">
              <code>{code}</code>
            </pre>
          </div>
        );
      }

      if (block.startsWith('## ')) {
        const heading = block.replace(/^##\s+/, '').trim();
        return (
          <h2
            key={idx}
            id={slugifyHeading(heading)}
            className="scroll-mt-28 text-xl sm:text-[22px] font-semibold text-[#0F172A] tracking-tight mt-10 mb-3.5 first:mt-0"
          >
            {heading}
          </h2>
        );
      }

      if (block.startsWith('### ')) {
        return (
          <h3
            key={idx}
            className="text-base sm:text-lg font-semibold text-slate-900 mt-7 mb-2.5"
          >
            {block.replace(/^###\s+/, '')}
          </h3>
        );
      }

      if (block.startsWith('> ')) {
        const quoteText = block
          .split('\n')
          .map((l) => l.replace(/^>\s?/, ''))
          .join(' ');
        return (
          <blockquote
            key={idx}
            className="my-6 pl-4 border-l-2 border-[#1D4ED8] text-[15.5px] text-slate-700 italic leading-relaxed"
          >
            {formatInline(quoteText)}
          </blockquote>
        );
      }

      const lines = block
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);

      if (lines.every((l) => /^[-*]\s+/.test(l))) {
        return (
          <ul key={idx} className="my-5 space-y-2.5">
            {lines.map((line, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-[15.5px] sm:text-base text-slate-700 leading-[1.75]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8] shrink-0 mt-2.5" />
                <span>{formatInline(line.replace(/^[-*]\s+/, ''))}</span>
              </li>
            ))}
          </ul>
        );
      }

      if (lines.every((l) => /^\d+\.\s+/.test(l))) {
        return (
          <ol key={idx} className="my-5 space-y-2.5">
            {lines.map((line, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-[15.5px] sm:text-base text-slate-700 leading-[1.75]"
              >
                <span className="font-semibold text-slate-900 tabular-nums shrink-0">
                  {i + 1}.
                </span>
                <span>{formatInline(line.replace(/^\d+\.\s+/, ''))}</span>
              </li>
            ))}
          </ol>
        );
      }

      return (
        <p
          key={idx}
          className="text-[15.5px] sm:text-base text-slate-700 leading-[1.8] mb-5"
        >
          {formatInline(block)}
        </p>
      );
    });
}

function BlogArticleView({ post, otherPosts }) {
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setProgress(total > 0 ? Math.min(100, Math.round((window.scrollY / total) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [post.slug]);

  const toc = useMemo(() => extractToc(post.content), [post.content]);

  const copyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const authorName =
    !post.author || post.author === 'PROGIX Engineering Team'
      ? 'PROGIX Team'
      : post.author;

  return (
    <div className="min-h-screen bg-white">
      {/* Subtle 2px top scroll bar */}
      <div className="fixed top-0 inset-x-0 z-50 h-0.5 bg-transparent pointer-events-none">
        <div
          className="h-full bg-[#1D4ED8] transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Clean IT Engineering Split Hero Banner (Stripe / Vercel Blog pattern) */}
      <header className="relative bg-slate-50 border-b border-slate-200 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-45 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(148, 163, 184, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.14) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />

        <div className="container-custom relative py-10 sm:py-12 lg:py-14">
          {/* Breadcrumb */}
          <nav className="flex items-center flex-wrap gap-1.5 text-xs text-slate-500 mb-6">
            <Link to="/" className="hover:text-[#1D4ED8] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link to="/blogs" className="hover:text-[#1D4ED8] transition-colors">
              Blogs
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-700 font-medium">
              {post.category || 'Engineering'}
            </span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-500 mb-3.5">
                <span className="px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200/70 text-[#1D4ED8] font-medium">
                  {post.category || 'Engineering'}
                </span>
                {post.createdAt && (
                  <>
                    <span>&bull;</span>
                    <span>{formatDateShort(post.createdAt)}</span>
                  </>
                )}
                <span>&bull;</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  {post.readTime || '5 min read'}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-semibold text-[#0F172A] tracking-tight leading-[1.2] mb-4">
                {post.title}
              </h1>

              {post.excerpt && (
                <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed mb-6 max-w-2xl">
                  {post.excerpt}
                </p>
              )}

              {/* Author + Share Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-200/80 max-w-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white border border-slate-200 p-1.5 shadow-2xs flex items-center justify-center shrink-0">
                    <img
                      src={progixLogo}
                      alt="PROGIX Team"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{authorName}</p>
                    <p className="text-xs text-slate-500">ProgiCode &bull; Gomti Nagar, Lucknow</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={copyLink}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-xs font-medium text-slate-700 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" /> Link copied
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5 text-slate-500" /> Share
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Framed Cover Image */}
            {post.coverImage && (
              <div className="lg:col-span-5">
                <div className="aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 bg-slate-900 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.18)]">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Clean White Reading Canvas (Vercel / Stripe Minimal Rail + Body) */}
      <section className="py-12 lg:py-16">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start max-w-6xl mx-auto">
            {/* Left Minimal Sticky Rail */}
            <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-28">
              <Link
                to="/blogs"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#1D4ED8] transition-colors mb-6"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> All articles
              </Link>

              {toc.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-slate-900 mb-3">On this page</p>
                  <nav className="border-l border-slate-200 space-y-2">
                    {toc.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className="block pl-3.5 text-[13px] text-slate-500 hover:text-[#1D4ED8] leading-snug transition-colors"
                      >
                        {item.label}
                      </a>
                    ))}
                  </nav>
                </div>
              )}
            </aside>

            {/* Main Article Content */}
            <article className="lg:col-span-8 lg:col-start-5 max-w-[700px]">
              <div className="lg:hidden mb-6">
                <Link
                  to="/blogs"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#1D4ED8]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to blogs
                </Link>
              </div>

              <div>{renderBlocks(post.content)}</div>

              {(post.tags || []).length > 0 && (
                <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Understated Human CTA Box */}
              <div className="mt-10 p-6 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    Learn with working software engineers in Lucknow
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Attend a free offline demo class at our Vibhuti Khand, Gomti Nagar office.
                  </p>
                </div>
                <Button variant="primary" asChild className="shrink-0">
                  <Link to="/training/book-demo">
                    Book Offline Demo <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {otherPosts.length > 0 && (
        <section className="py-14 bg-slate-50 border-t border-slate-200">
          <div className="container-custom max-w-6xl">
            <div className="flex items-center justify-between mb-7">
              <h2 className="text-xl font-semibold text-slate-900">Related articles</h2>
              <Link
                to="/blogs"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline"
              >
                View all <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {otherPosts.map((b) => (
                <Link
                  key={b.slug}
                  to={`/blogs/${b.slug}`}
                  className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-slate-300 hover:shadow-sm transition-all flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={b.coverImage}
                      alt={b.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-medium text-[#1D4ED8] mb-1.5">{b.category}</p>
                      <h3 className="text-base font-semibold text-slate-900 group-hover:text-[#1D4ED8] transition-colors line-clamp-2 leading-snug">
                        {b.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-500 mt-4">
                      {b.readTime || '5 min read'}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default function BlogsPage() {
  const { slug } = useParams();
  const { blogs } = useCms();
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState('All');

  const categories = useMemo(() => {
    const set = new Set(blogs.map((b) => b.category).filter(Boolean));
    return ['All', ...Array.from(set)];
  }, [blogs]);

  const filtered = useMemo(() => {
    return blogs.filter((b) => {
      if (activeCat !== 'All' && b.category !== activeCat) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        b.title?.toLowerCase().includes(q) ||
        b.excerpt?.toLowerCase().includes(q) ||
        (b.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [blogs, activeCat, query]);

  if (slug) {
    const post = blogs.find((b) => b.slug === slug);
    if (!post) {
      return (
        <div className="min-h-[65vh] flex items-center justify-center bg-slate-50 px-4">
          <div className="text-center max-w-md">
            <h1 className="text-2xl font-semibold text-slate-900 mb-2">Article not found</h1>
            <p className="text-sm text-slate-600 mb-6">
              The blog post you are looking for may have been moved or removed.
            </p>
            <Button variant="primary" asChild>
              <Link to="/blogs">Back to Blogs</Link>
            </Button>
          </div>
        </div>
      );
    }

    const otherPosts = blogs.filter((b) => b.slug !== post.slug).slice(0, 3);
    return <BlogArticleView post={post} otherPosts={otherPosts} />;
  }

  const featured = filtered[0] || null;
  const rest = filtered.slice(1);

  return (
    <div className="min-h-screen bg-white">
      <PageBanner
        eyebrow="ProgiCode Engineering Blog"
        title="Software Engineering & Tech Insights in Lucknow"
        description="Practical engineering notes on Full-Stack Web, Mobile Apps, Python AI Agents, and building a real software career — written by our team in Gomti Nagar, Lucknow."
        breadcrumb={[{ label: 'Blogs' }]}
        illustration={blogBannerImg}
        mobileImageFirst
        actions={
          <>
            <Button variant="primary" asChild>
              <Link to="/training/courses">Explore Courses</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/training/book-demo">Book Free Offline Demo</Link>
            </Button>
          </>
        }
      />

      {/* Clean Filter & Search Bar */}
      <section className="border-b border-slate-200 bg-white">
        <div className="container-custom py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCat(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${activeCat === cat
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:border-slate-400 focus:outline-none"
            />
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container-custom">
          {!featured ? (
            <div className="text-center py-16 rounded-xl border border-slate-200 bg-slate-50">
              <p className="text-sm text-slate-600">No matching blog posts found.</p>
            </div>
          ) : (
            <div className="space-y-12">
              {/* Featured Lead Post (Stripe / Vercel Split Card) */}
              <Link
                to={`/blogs/${featured.slug}`}
                className="group grid lg:grid-cols-12 gap-7 lg:gap-10 items-center p-5 sm:p-7 rounded-2xl border border-slate-200 hover:border-slate-300 bg-white transition-all"
              >
                <div className="lg:col-span-6 aspect-[16/10] rounded-xl overflow-hidden bg-slate-100 border border-slate-200/70">
                  <img
                    src={featured.coverImage}
                    alt={featured.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                </div>

                <div className="lg:col-span-6">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                    <span className="font-medium text-[#1D4ED8]">
                      {featured.category || 'Engineering'}
                    </span>
                    <span>&bull;</span>
                    <span>{featured.readTime || '5 min read'}</span>
                    {featured.createdAt && (
                      <>
                        <span>&bull;</span>
                        <span>{formatDateShort(featured.createdAt)}</span>
                      </>
                    )}
                  </div>

                  <h2 className="text-xl sm:text-2xl lg:text-[28px] font-semibold text-slate-900 group-hover:text-[#1D4ED8] transition-colors leading-snug mb-3">
                    {featured.title}
                  </h2>

                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed line-clamp-3 mb-5">
                    {featured.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs">
                    <span className="inline-flex items-center gap-2 font-medium text-slate-800">
                      <img src={progixLogo} alt="PROGIX" className="w-4 h-4 object-contain" />
                      {!featured.author || featured.author === 'PROGIX Engineering Team'
                        ? 'PROGIX Team'
                        : featured.author}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#1D4ED8]">
                      Read article <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>

              {/* Remaining Posts Grid */}
              {rest.length > 0 && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                  {rest.map((post) => (
                    <Link
                      key={post._id || post.slug}
                      to={`/blogs/${post.slug}`}
                      className="group rounded-xl border border-slate-200 hover:border-slate-300 bg-white overflow-hidden flex flex-col transition-all"
                    >
                      <div className="aspect-[16/10] overflow-hidden bg-slate-100 border-b border-slate-100">
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                        />
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                            <span className="font-medium text-[#1D4ED8]">
                              {post.category || 'Engineering'}
                            </span>
                            <span>&bull;</span>
                            <span>{post.readTime || '5 min read'}</span>
                          </div>

                          <h3 className="text-base sm:text-lg font-semibold text-slate-900 group-hover:text-[#1D4ED8] transition-colors leading-snug mb-2 line-clamp-2">
                            {post.title}
                          </h3>

                          <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-4">
                            {post.excerpt}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                            <img src={progixLogo} alt="PROGIX" className="w-3.5 h-3.5 object-contain" />
                            {!post.author || post.author === 'PROGIX Engineering Team'
                              ? 'PROGIX Team'
                              : post.author}
                          </span>
                          <span className="inline-flex items-center gap-1 font-medium text-slate-900 group-hover:text-[#1D4ED8]">
                            Read <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
