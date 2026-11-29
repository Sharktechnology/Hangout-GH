import React from 'react';
import { ArrowLeft, Clock, MapPin, Tag, Edit3 } from 'lucide-react';
import { Article, EditorialCategory } from '../../types';
import { CATEGORIES, ARTICLES } from '../../data/mockData';
import { getLiveArticles } from '../../services/contentService';

interface CategoryArchiveViewProps {
  categorySlug: string;
  onBack: () => void;
  onSelectArticle: (slug: string) => void;
  onOpenStoryMode: (slug: string) => void;
  articles?: Article[];
  isStaffAuthenticated?: boolean;
  onEditArticle?: (article: Article) => void;
}

export const CategoryArchiveView: React.FC<CategoryArchiveViewProps> = ({
  categorySlug,
  onBack,
  onSelectArticle,
  onOpenStoryMode,
  articles: propArticles,
  isStaffAuthenticated = false,
  onEditArticle
}) => {
  const isBreakingArchive = categorySlug === 'breaking-archive';
  const categoryInfo = CATEGORIES.find(c => c.slug === categorySlug);
  const liveArticles = propArticles && propArticles.length > 0 ? propArticles : getLiveArticles();

  const articles = isBreakingArchive
    ? liveArticles.filter(a => a.isBreaking || a.isTrending)
    : liveArticles.filter(a => a.category === categorySlug || a.tags.some(t => t.toLowerCase() === categorySlug.toLowerCase()));

  const title = isBreakingArchive
    ? 'Breaking News & Developing Dispatches Archive'
    : (categoryInfo?.name || categorySlug.replace('-', ' ').toUpperCase());

  const description = isBreakingArchive
    ? 'Historical log of verified breaking news alerts, urgent civic updates, and developing investigations.'
    : (categoryInfo?.description || 'Curated editorial coverage from Hangout GH correspondents across Ghana and the diaspora.');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn space-y-10">
      {/* Top back button */}
      <div>
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
      </div>

      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-black/10 shadow-sm space-y-2">
        <span className="text-xs font-black uppercase tracking-widest text-orange-600">
          EDITORIAL DESK ARCHIVE
        </span>
        <h1 className="text-3xl sm:text-5xl font-black font-display text-neutral-950 tracking-tight">
          {title}
        </h1>
        <p className="text-sm text-neutral-600 max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.length > 0 ? (
          articles.map(article => (
            <article
              key={article.id}
              onClick={() => article.isStoryMode ? onOpenStoryMode(article.slug) : onSelectArticle(article.slug)}
              className="group cursor-pointer flex flex-col justify-between bg-white rounded-2xl border border-black/10 hover:border-black/30 overflow-hidden shadow-sm transition-all"
            >
              <div className="relative aspect-video overflow-hidden bg-neutral-100">
                <img
                  src={article.heroImage}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {article.isBreaking && (
                  <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded shadow">
                    BREAKING
                  </span>
                )}
                {article.isStoryMode && (
                  <span className="absolute top-3 right-3 bg-orange-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow">
                    STORY MODE
                  </span>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-neutral-500 mb-2">
                    <span className="font-bold text-orange-600 uppercase">{article.categoryName}</span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {article.readTime}</span>
                  </div>

                  <h3 className="font-bold text-base font-display text-neutral-950 group-hover:text-orange-600 leading-snug mb-2 transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 mt-4 border-t border-neutral-100 text-xs text-neutral-500">
                  <span>By {article.author.name}</span>
                  <div className="flex items-center gap-2">
                    {isStaffAuthenticated && onEditArticle && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onEditArticle(article);
                        }}
                        className="px-2 py-0.5 rounded bg-neutral-900 text-amber-400 hover:bg-neutral-800 text-[10px] font-bold flex items-center gap-1 transition-colors"
                        title="Edit Article"
                      >
                        <Edit3 className="w-2.5 h-2.5" />
                        <span>Edit</span>
                      </button>
                    )}
                    <span className="text-orange-600 font-semibold group-hover:underline">Read Story &rarr;</span>
                  </div>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="col-span-3 py-16 text-center text-xs text-neutral-500">
            No published stories found in this section yet. Use the WordPress dashboard to create posts in this category.
          </div>
        )}
      </div>
    </div>
  );
};
