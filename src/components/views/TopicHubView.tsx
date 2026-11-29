import React from 'react';
import { ArrowLeft, Tag, Clock, ArrowRight } from 'lucide-react';
import { Article } from '../../types';
import { ARTICLES, VIDEOS, PODCASTS } from '../../data/mockData';

interface TopicHubViewProps {
  topicTag: string;
  onBack: () => void;
  onSelectArticle: (slug: string) => void;
  onOpenStoryMode: (slug: string) => void;
  onPlayVideo: (video: any) => void;
  onPlayPodcast: (podcast: any) => void;
}

export const TopicHubView: React.FC<TopicHubViewProps> = ({
  topicTag,
  onBack,
  onSelectArticle,
  onOpenStoryMode,
  onPlayVideo,
  onPlayPodcast
}) => {
  const cleanTag = topicTag.replace('-', ' ');
  const matchingArticles = ARTICLES.filter(a => 
    a.tags.some(t => t.toLowerCase().includes(cleanTag.toLowerCase())) ||
    a.title.toLowerCase().includes(cleanTag.toLowerCase()) ||
    a.excerpt.toLowerCase().includes(cleanTag.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn space-y-10">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-black transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back</span>
      </button>

      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-black/10 shadow-sm space-y-3">
        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-orange-600">
          <Tag className="w-4 h-4" />
          <span>CURATED TOPIC HUB</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black font-display text-neutral-950 capitalize">
          #{cleanTag}
        </h1>
        <p className="text-sm text-neutral-600 max-w-2xl leading-relaxed">
          Aggregated reporting, multimedia investigations, and cultural analyses categorized under #{cleanTag}.
        </p>
      </div>

      {/* Stories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(matchingArticles.length > 0 ? matchingArticles : ARTICLES.slice(0, 3)).map(article => (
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
              <span className="absolute top-3 left-3 bg-white/90 text-neutral-900 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                {article.categoryName}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[11px] text-neutral-500 block mb-2">{article.readTime}</span>
                <h3 className="font-bold text-base font-display text-neutral-950 group-hover:text-orange-600 leading-snug mb-2 transition-colors">
                  {article.title}
                </h3>
                <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-neutral-100 text-xs text-orange-600 font-semibold group-hover:underline">
                Read Story &rarr;
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
