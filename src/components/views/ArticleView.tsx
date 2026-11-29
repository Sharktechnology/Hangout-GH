import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Bookmark, 
  Share2, 
  Check, 
  Clock, 
  Sparkles, 
  MessageSquare, 
  Send,
  Edit3
} from 'lucide-react';
import { Article, AdPlacement } from '../../types';
import { ARTICLES, AD_PLACEMENTS } from '../../data/mockData';
import { AdSlot } from '../layout/AdSlot';
import { toggleBookmark, getBookmarks } from '../../services/storageService';
import { ArticleShareBar } from '../common/ArticleShareBar';
import { SocialFollowBar } from '../common/SocialFollowBar';

interface ArticleViewProps {
  article: Article;
  onBack: () => void;
  onSelectArticle: (slug: string) => void;
  onOpenStoryMode: (slug: string) => void;
  isStaffAuthenticated?: boolean;
  onEditArticle?: (article: Article) => void;
}

export const ArticleView: React.FC<ArticleViewProps> = ({
  article,
  onBack,
  onSelectArticle,
  onOpenStoryMode,
  isStaffAuthenticated = false,
  onEditArticle
}) => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [comments, setComments] = useState<Array<{ name: string; text: string; date: string }>>([
    {
      name: 'Dr. Kwabena Frimpong',
      text: 'Crucial reporting. Ghana has an opportunity to lead digital governance across West Africa if these frameworks remain resilient.',
      date: '2 hours ago'
    },
    {
      name: 'Adjoa Mensah',
      text: 'The connection between Kumasi artisan culture and diaspora markets is real. We are seeing it in London pop-up shops every weekend.',
      date: '4 hours ago'
    }
  ]);
  const [newComment, setNewComment] = useState('');
  const [commenterName, setCommenterName] = useState('');

  const handleToggleBookmark = () => {
    const updated = toggleBookmark(article.id);
    setIsBookmarked(updated);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !commenterName.trim()) return;
    setComments([
      { name: commenterName.trim(), text: newComment.trim(), date: 'Just now' },
      ...comments
    ]);
    setNewComment('');
    setCommenterName('');
  };

  const relatedArticles = ARTICLES.filter(a => a.id !== article.id).slice(0, 3);
  const mpuAd = AD_PLACEMENTS.find(ad => ad.slot === 'sidebar_mpu') || AD_PLACEMENTS[1];
  const nativeAd = AD_PLACEMENTS.find(ad => ad.slot === 'in_article_native') || AD_PLACEMENTS[2];

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      {/* Top Navigation Strip */}
      <div className="flex items-center justify-between pb-6 mb-6 border-b border-black/10">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Coverage</span>
        </button>

        <div className="flex items-center gap-3">
          {article.isStoryMode && (
            <button
              onClick={() => onOpenStoryMode(article.slug)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Switch to Story Mode</span>
            </button>
          )}

          {isStaffAuthenticated && onEditArticle && (
            <button
              onClick={() => onEditArticle(article)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2271b1] hover:bg-[#135e96] text-white text-xs font-bold transition-colors shadow-xs"
              title="Edit this article live on the front-end (Admin)"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Story (Live)</span>
            </button>
          )}

          <button
            onClick={handleToggleBookmark}
            className={`p-2 rounded-lg border transition-colors ${
              isBookmarked ? 'bg-orange-600 text-white border-orange-600' : 'border-neutral-200 text-neutral-600 hover:text-black'
            }`}
            title="Bookmark story"
            aria-label="Bookmark story"
          >
            <Bookmark className="w-4 h-4" />
          </button>

          <ArticleShareBar 
            title={article.title} 
            excerpt={article.excerpt} 
            variant="inline" 
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Main Article Content (Col 8) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Metadata */}
          <div className="flex items-center gap-2 text-xs font-bold text-orange-600">
            <span className="uppercase tracking-widest">{article.categoryName}</span>
            <span className="text-neutral-300" aria-hidden="true">·</span>
            <span className="text-neutral-500 flex items-center gap-1">
              <Clock className="w-3 h-3" /> {article.readTime}
            </span>
            <span className="text-neutral-300" aria-hidden="true">·</span>
            <span className="text-neutral-500">
              {new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-display text-neutral-950 tracking-tight leading-tight">
            {article.title}
          </h1>

          {article.subtitle && (
            <p className="text-lg text-neutral-600 leading-relaxed font-sans">
              {article.subtitle}
            </p>
          )}

          {/* Author Card Header */}
          <div className="flex items-center gap-3 py-4 border-y border-neutral-200">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <span className="font-bold text-sm text-neutral-900 block">{article.author.name}</span>
              <span className="text-xs text-neutral-500">{article.author.role} · {article.author.location}</span>
            </div>
          </div>

          {/* Featured Image */}
          <figure className="my-6 rounded-2xl overflow-hidden border border-neutral-200">
            <img
              src={article.heroImage}
              alt={article.imageAlt || article.title}
              className="w-full max-h-[500px] object-cover"
            />
            {article.heroCaption && (
              <figcaption className="p-3 bg-neutral-50 text-xs text-neutral-500 border-t border-neutral-200">
                {article.heroCaption}
              </figcaption>
            )}
          </figure>

          {/* Attached / Uploaded Video Player or Embed */}
          {article.videoUrl && (() => {
            const rawUrl = article.videoUrl.trim();
            const isDirectVideo = rawUrl.startsWith('/uploads/') || /\.(mp4|webm|mov|m4v|ogg)(\?|$)/i.test(rawUrl);
            let embedSrc = '';
            if (!isDirectVideo) {
              const ytMatch = rawUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/);
              const vimeoMatch = rawUrl.match(/vimeo\.com\/(?:video\/)?(\d+)/);
              if (ytMatch?.[1]) {
                embedSrc = `https://www.youtube.com/embed/${ytMatch[1]}`;
              } else if (vimeoMatch?.[1]) {
                embedSrc = `https://player.vimeo.com/video/${vimeoMatch[1]}`;
              } else if (/^https?:\/\//i.test(rawUrl)) {
                embedSrc = rawUrl;
              }
            }

            return (
              <div className="my-6 rounded-2xl overflow-hidden border border-neutral-200 bg-black shadow-sm">
                {isDirectVideo ? (
                  <video
                    controls
                    preload="metadata"
                    poster={article.heroImage}
                    className="w-full max-h-[500px] bg-black"
                  >
                    <source src={rawUrl} />
                    Your browser does not support embedded video playback.
                  </video>
                ) : embedSrc ? (
                  <div className="aspect-video w-full">
                    <iframe
                      src={embedSrc}
                      title={article.title}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : null}
                {article.videoDuration && (
                  <div className="px-3 py-2 bg-neutral-950 text-neutral-300 text-[11px] font-mono flex items-center justify-between border-t border-neutral-800">
                    <span>Video Dispatch</span>
                    <span>Duration: {article.videoDuration}</span>
                  </div>
                )}
              </div>
            );
          })()}

          {/* JSON-LD NewsArticle Structured Data for Google News & Search Engines */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "NewsArticle",
                "headline": article.title,
                "image": [
                  article.heroImage,
                  ...(article.additionalImages?.map(img => img.url) || [])
                ].filter(Boolean),
                "datePublished": article.publishedAt,
                "dateModified": article.publishedAt,
                "description": article.excerpt,
                "mainEntityOfPage": {
                  "@type": "WebPage",
                  "@id": `https://hangoutgh.com/article/${article.slug}`
                },
                "author": [{
                  "@type": "Person",
                  "name": article.author.name,
                  "jobTitle": article.author.role
                }],
                "publisher": {
                  "@type": "Organization",
                  "name": "Hangout GH",
                  "url": "https://hangoutgh.com",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://hangoutgh.com/logo.png"
                  }
                }
              })
            }}
          />

          {/* Article Prose with Markdown Subheadings Support */}
          <div className="text-base sm:text-lg text-neutral-800 leading-relaxed space-y-6 font-sans">
            <p className="font-semibold text-lg sm:text-xl text-neutral-900 leading-relaxed">
              {article.excerpt}
            </p>

            {article.content.split('\n\n').map((para, idx) => {
              const trimmed = para.trim();
              if (trimmed.startsWith('### ')) {
                return (
                  <h3 key={idx} className="text-xl sm:text-2xl font-black text-neutral-900 pt-4 pb-1 font-display tracking-tight">
                    {trimmed.replace(/^###\s+/, '')}
                  </h3>
                );
              }
              if (trimmed.startsWith('## ')) {
                return (
                  <h2 key={idx} className="text-2xl sm:text-3xl font-black text-neutral-900 pt-4 pb-1 font-display tracking-tight">
                    {trimmed.replace(/^##\s+/, '')}
                  </h2>
                );
              }
              if (trimmed.startsWith('> ')) {
                return (
                  <blockquote key={idx} className="border-l-4 border-orange-500 pl-4 py-1 my-4 italic text-neutral-700 bg-orange-50/40 rounded-r-xl">
                    {trimmed.replace(/^>\s+/, '')}
                  </blockquote>
                );
              }
              return <p key={idx}>{para}</p>;
            })}
          </div>

          {/* Supporting Photo Gallery (Uploaded / Source Supporting Images) */}
          {article.additionalImages && article.additionalImages.length > 0 && (
            <section className="my-6 space-y-3 pt-4 border-t border-neutral-200">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-700">
                Supporting Photo Coverage
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {article.additionalImages.map((img, i) => (
                  <figure key={i} className="rounded-xl overflow-hidden border border-neutral-200 bg-white">
                    <img
                      src={img.url}
                      alt={img.alt || `${article.title} image ${i + 2}`}
                      className="w-full h-52 object-cover"
                    />
                    {(img.caption || img.alt) && (
                      <figcaption className="p-2.5 text-[11px] text-neutral-600 bg-neutral-50 border-t border-neutral-100">
                        {img.caption || img.alt}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </section>
          )}

          {/* Discreet Professional Editorial Credit & Source Attribution */}
          {((article as any).sourceAttribution || (article as any).originalPublisher) && (
            <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 text-xs text-neutral-600 space-y-1">
              <span className="font-bold text-neutral-800 block text-[11px] uppercase tracking-wider">
                Editorial Transparency &amp; Verification
              </span>
              <p>
                {(article as any).sourceAttribution || `Reporting informed by verified dispatches from ${(article as any).originalPublisher}.`}
              </p>
              {(article as any).originalSourceUrl && (
                <div className="pt-1">
                  <a
                    href={(article as any).originalSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-500 hover:text-neutral-900 underline inline-flex items-center gap-1 text-[11px]"
                  >
                    <span>View primary source dispatch</span>
                    <Share2 className="w-2.5 h-2.5" />
                  </a>
                </div>
              )}
            </div>
          )}

          {/* Native In-Article Ad Slot */}
          <AdSlot ad={nativeAd} />

          {/* Tags */}
          <div className="pt-6 border-t border-neutral-200">
            <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider block mb-2">Editorial Topics:</span>
            <div className="flex flex-wrap gap-2">
              {article.tags.map(tag => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg bg-neutral-100 text-xs text-neutral-700 font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Real Social Share Action Banner */}
          <ArticleShareBar 
            title={article.title} 
            excerpt={article.excerpt} 
            variant="banner" 
            className="my-6" 
          />

          {/* Distinct Follow Newsroom Desk Channels Callout */}
          <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600 block">
                OFFICIAL HANGOUT GH DESK
              </span>
              <p className="text-xs font-bold text-neutral-900 mt-0.5">
                Follow our official verified channels for breaking updates:
              </p>
            </div>
            <SocialFollowBar variant="compact" context="article_bottom" />
          </div>

          {/* Reader Discussion / Comments */}
          <section className="pt-10 border-t border-neutral-200 space-y-6">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-neutral-700" />
              <h3 className="font-bold text-lg text-neutral-900">Reader Discussion ({comments.length})</h3>
            </div>

            <form onSubmit={handleAddComment} className="p-4 bg-white border border-neutral-200 rounded-xl space-y-3">
              <input
                type="text"
                placeholder="Your name or affiliation"
                value={commenterName}
                onChange={(e) => setCommenterName(e.target.value)}
                required
                className="w-full text-xs p-2.5 rounded-lg border border-neutral-300 focus:outline-none focus:border-orange-500"
              />
              <textarea
                placeholder="Share your perspective on this report..."
                rows={3}
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                required
                className="w-full text-xs p-2.5 rounded-lg border border-neutral-300 focus:outline-none focus:border-orange-500"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-neutral-900 hover:bg-black text-white text-xs font-bold flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Post Comment</span>
              </button>
            </form>

            <div className="space-y-4">
              {comments.map((c, i) => (
                <div key={i} className="p-4 rounded-xl bg-neutral-50 border border-neutral-100 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-neutral-900">{c.name}</span>
                    <span className="text-neutral-400">{c.date}</span>
                  </div>
                  <p className="text-neutral-700 leading-relaxed">{c.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar (Col 4) */}
        <aside className="lg:col-span-4 space-y-8">
          {/* Author Box */}
          <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">About the Reporter</span>
            <div className="flex items-center gap-3">
              <img
                src={article.author.avatar}
                alt={article.author.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h4 className="font-bold text-sm text-neutral-900">{article.author.name}</h4>
                <p className="text-xs text-orange-600">{article.author.location}</p>
              </div>
            </div>
            <p className="text-xs text-neutral-600 leading-relaxed">{article.author.bio}</p>
          </div>

          {/* Sidebar MPU Ad */}
          <AdSlot ad={mpuAd} />

          {/* Related Stories */}
          <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-4">
            <h4 className="font-bold text-sm text-neutral-900 uppercase tracking-wider border-b border-neutral-100 pb-2">
              Related Reporting
            </h4>
            <div className="space-y-4">
              {relatedArticles.map(rel => (
                <div
                  key={rel.id}
                  onClick={() => onSelectArticle(rel.slug)}
                  className="group cursor-pointer flex gap-3 items-start"
                >
                  <img
                    src={rel.heroImage}
                    alt=""
                    className="w-16 h-16 rounded-lg object-cover shrink-0"
                  />
                  <div>
                    <span className="text-[10px] font-bold uppercase text-orange-600 block">
                      {rel.categoryName}
                    </span>
                    <h5 className="font-bold text-xs text-neutral-900 group-hover:text-orange-600 line-clamp-2 leading-snug">
                      {rel.title}
                    </h5>
                    <span className="text-[10px] text-neutral-400">{rel.readTime}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
};
