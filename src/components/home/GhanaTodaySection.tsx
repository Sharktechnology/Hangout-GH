import React from 'react';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { Article } from '../../types';

interface GhanaTodaySectionProps {
  articles: Article[];
  onSelectArticle: (slug: string) => void;
  onNavigateToCategory: (slug: string) => void;
}

export const GhanaTodaySection: React.FC<GhanaTodaySectionProps> = ({
  articles,
  onSelectArticle,
  onNavigateToCategory
}) => {
  return (
    <section className="my-16">
      <div className="flex items-center justify-between pb-4 mb-6 border-b border-black/10">
        <div>
          <span className="text-[11px] font-black uppercase tracking-widest text-orange-600 block">
            LOCAL & NATIONAL DESK
          </span>
          <h2 className="text-2xl font-black font-display text-neutral-900 tracking-tight">
            Ghana Today: Across All 16 Regions
          </h2>
        </div>

        <button
          onClick={() => onNavigateToCategory('ghana-news')}
          className="text-xs font-bold text-neutral-900 hover:text-orange-600 flex items-center gap-1 transition-colors"
        >
          <span>More Ghana News</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {articles.slice(0, 3).map((article) => (
          <article
            key={article.id}
            onClick={() => onSelectArticle(article.slug)}
            className="group cursor-pointer flex flex-col justify-between bg-white rounded-2xl border border-black/10 hover:border-black/25 overflow-hidden shadow-sm transition-all"
          >
            <div className="relative aspect-video overflow-hidden bg-neutral-100">
              <img
                src={article.heroImage}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-neutral-900 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                {article.categoryName}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[11px] text-neutral-500 mb-2">
                  <span className="flex items-center gap-1 font-medium"><MapPin className="w-3 h-3 text-orange-500" /> Ghana</span>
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
                <span className="text-orange-600 font-semibold group-hover:underline">Read Story</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
