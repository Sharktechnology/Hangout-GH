import React from 'react';
import { Sparkles, Headphones, Layers, ArrowRight, BarChart3, Clock } from 'lucide-react';
import { Article } from '../../types';

interface StoryModePreviewProps {
  story: Article;
  onOpenStoryMode: (slug: string) => void;
  onOpenStandardArticle: (slug: string) => void;
}

export const StoryModePreview: React.FC<StoryModePreviewProps> = ({
  story,
  onOpenStoryMode,
  onOpenStandardArticle
}) => {
  return (
    <section className="my-16 rounded-3xl bg-gradient-to-br from-neutral-950 via-[#16171D] to-neutral-900 text-white p-6 sm:p-10 border border-white/10 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#FF5A1F]">
            <Sparkles className="w-4 h-4" />
            <span>SIGNATURE FORMAT · HANGOUT STORY MODE</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black font-display text-white tracking-tight leading-tight">
            {story.title}
          </h2>

          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-sans">
            {story.subtitle || story.excerpt}
          </p>

          {/* Interactive Feature Pills */}
          <div className="flex flex-wrap gap-3 pt-2 text-xs text-neutral-300">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/10">
              <Layers className="w-3.5 h-3.5 text-orange-400" />
              <span>4 Curated Chapters</span>
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/10">
              <Headphones className="w-3.5 h-3.5 text-orange-400" />
              <span>Audio Narration Track</span>
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/10">
              <BarChart3 className="w-3.5 h-3.5 text-orange-400" />
              <span>Interactive Timeline & Data</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4">
            <button
              onClick={() => onOpenStoryMode(story.slug)}
              className="px-6 py-3 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg transition-transform hover:scale-102"
            >
              <span>Launch Story Mode Experience</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onOpenStandardArticle(story.slug)}
              className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition-colors"
            >
              Read as Standard Article
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div 
            onClick={() => onOpenStoryMode(story.slug)}
            className="group cursor-pointer relative rounded-2xl overflow-hidden border border-white/20 aspect-[4/3] shadow-2xl"
          >
            <img
              src={story.heroImage}
              alt={story.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
              <span className="text-[11px] font-mono text-orange-400 flex items-center gap-1">
                <Clock className="w-3 h-3" /> {story.readTime}
              </span>
              <p className="text-sm font-bold text-white group-hover:underline mt-1">
                Chapter 1: The Spark — Reimagining the Homeland Call
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
