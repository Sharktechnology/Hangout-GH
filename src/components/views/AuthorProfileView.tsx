import React from 'react';
import { ArrowLeft, MapPin, Twitter, Clock } from 'lucide-react';
import { Author, Article } from '../../types';
import { AUTHORS, ARTICLES } from '../../data/mockData';

interface AuthorProfileViewProps {
  authorId: string;
  onBack: () => void;
  onSelectArticle: (slug: string) => void;
  onOpenStoryMode: (slug: string) => void;
}

export const AuthorProfileView: React.FC<AuthorProfileViewProps> = ({
  authorId,
  onBack,
  onSelectArticle,
  onOpenStoryMode
}) => {
  const author = AUTHORS.find(a => a.id === authorId) || AUTHORS[1];
  const articles = ARTICLES.filter(a => a.author.id === author.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn space-y-10">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-black transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back</span>
      </button>

      {/* Author Card */}
      <div className="p-8 sm:p-12 rounded-3xl bg-white border border-black/10 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-8">
        <img
          src={author.avatar}
          alt={author.name}
          className="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover shrink-0 shadow-lg border-2 border-orange-500/30"
        />

        <div className="space-y-3 text-center sm:text-left">
          <span className="text-[11px] font-bold uppercase tracking-widest text-orange-600 block">
            HANGOUT GH PRESS GALLERY
          </span>
          <h1 className="text-3xl sm:text-4xl font-black font-display text-neutral-950">
            {author.name}
          </h1>
          <p className="text-xs font-semibold text-neutral-500 flex items-center justify-center sm:justify-start gap-3">
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-orange-500" /> {author.location}</span>
            <span>·</span>
            <span>{author.role}</span>
            {author.twitter && (
              <>
                <span>·</span>
                <span className="text-orange-600">{author.twitter}</span>
              </>
            )}
          </p>
          <p className="text-sm text-neutral-700 max-w-2xl leading-relaxed font-sans pt-1">
            {author.bio}
          </p>
          <div className="pt-2">
            <span className="text-xs font-mono font-bold text-neutral-500 bg-neutral-100 px-3 py-1 rounded-full">
              {author.articlesCount || articles.length} Published Dispatches & Features
            </span>
          </div>
        </div>
      </div>

      {/* Authored Stories Grid */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold font-display text-neutral-950 border-b border-black/10 pb-3">
          Reporting by {author.name}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map(article => (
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
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-neutral-900 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                  {article.categoryName}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-neutral-500 mb-2">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {article.readTime}</span>
                  </div>

                  <h3 className="font-bold text-base font-display text-neutral-950 group-hover:text-orange-600 leading-snug mb-2 transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-neutral-100 text-xs text-orange-600 font-semibold group-hover:underline">
                  Read Dispatch &rarr;
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
