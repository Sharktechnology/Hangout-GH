import React from 'react';
import { Play, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { Article } from '../../types';

interface HeroCinematicProps {
  leadStory: Article;
  sideStories: Article[];
  onSelectArticle: (slug: string) => void;
  onOpenStoryMode: (slug: string) => void;
}

export const HeroCinematic: React.FC<HeroCinematicProps> = ({
  leadStory,
  sideStories,
  onSelectArticle,
  onOpenStoryMode
}) => {
  return (
    <section className="mb-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Dominant Cinematic Lead (Col 8) */}
        <div className="lg:col-span-8 flex flex-col justify-between group relative rounded-2xl overflow-hidden bg-neutral-950 text-white min-h-[500px] sm:min-h-[580px] shadow-xl">
          {/* Background Image */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img
              src={leadStory.heroImage}
              alt={leadStory.title}
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 opacity-70 filter brightness-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-transparent" />
          </div>

          {/* Top Badging: Quiet Unboxed Metadata */}
          <div className="relative z-10 p-6 sm:p-8 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-orange-400">
              <span className="tracking-widest uppercase font-bold text-orange-400">
                {leadStory.categoryName}
              </span>
              <span className="text-white/40" aria-hidden="true">·</span>
              <span className="text-neutral-300">LEAD STORY</span>
              {leadStory.isStoryMode && (
                <>
                  <span className="text-white/40" aria-hidden="true">·</span>
                  <span className="flex items-center gap-1 text-orange-300 font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    STORY MODE
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Bottom Lead Content */}
          <div className="relative z-10 p-6 sm:p-8 md:p-10 max-w-3xl">
            <h1 
              onClick={() => leadStory.isStoryMode ? onOpenStoryMode(leadStory.slug) : onSelectArticle(leadStory.slug)}
              className="text-2xl sm:text-4xl md:text-5xl font-black font-display tracking-tight leading-tight text-white mb-4 cursor-pointer hover:text-orange-200 transition-colors"
            >
              {leadStory.title}
            </h1>

            <p className="text-sm sm:text-base text-neutral-300 line-clamp-3 mb-6 leading-relaxed font-sans">
              {leadStory.excerpt}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/20">
              <div className="flex items-center gap-3 text-xs text-neutral-300">
                <img 
                  src={leadStory.author.avatar} 
                  alt={leadStory.author.name}
                  className="w-8 h-8 rounded-full object-cover border border-white/30"
                />
                <div>
                  <span className="font-semibold text-white block">{leadStory.author.name}</span>
                  <div className="flex items-center gap-2 text-neutral-400">
                    <span>{leadStory.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>Accra</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {leadStory.isStoryMode ? (
                  <button
                    onClick={() => onOpenStoryMode(leadStory.slug)}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 font-bold text-xs text-white shadow-lg transition-transform hover:scale-102"
                  >
                    <span>Experience in Story Mode</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => onSelectArticle(leadStory.slug)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/20 hover:bg-white/30 font-semibold text-xs text-white backdrop-blur-sm transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Side Editorial Stack (Col 4) */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-black/10">
            <h2 className="text-xs font-black uppercase tracking-wider text-neutral-900 font-display">
              Trending Reporting
            </h2>
            <span className="text-[11px] font-semibold text-orange-600">Updated Hourly</span>
          </div>

          <div className="flex-1 flex flex-col justify-between gap-6">
            {sideStories.slice(0, 2).map((story, idx) => (
              <article 
                key={story.id} 
                onClick={() => onSelectArticle(story.slug)}
                className="group cursor-pointer flex flex-col justify-between p-5 rounded-2xl bg-white border border-black/5 hover:border-black/20 shadow-sm transition-all"
              >
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-neutral-500 mb-2">
                    <span className="font-bold text-orange-600 uppercase">{story.categoryName}</span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {story.readTime}</span>
                  </div>
                  <h3 className="font-bold text-base sm:text-lg font-display text-neutral-950 group-hover:text-orange-600 leading-snug mb-2 transition-colors">
                    {story.title}
                  </h3>
                  <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                    {story.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 mt-3 border-t border-neutral-100 text-xs text-neutral-500">
                  <span>By {story.author.name}</span>
                  <span className="text-orange-600 font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Read Story &rarr;
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
