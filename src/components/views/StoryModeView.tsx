import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Headphones, 
  Play, 
  Pause, 
  ArrowLeft, 
  Bookmark, 
  Share2, 
  Check, 
  FileText, 
  Clock, 
  Layers, 
  ChevronRight 
} from 'lucide-react';
import { Article, PodcastEpisode } from '../../types';
import { ARTICLES } from '../../data/mockData';
import { toggleBookmark, getBookmarks } from '../../services/storageService';

interface StoryModeViewProps {
  story: Article;
  onBack: () => void;
  onOpenStandardArticle: (slug: string) => void;
  onPlayAudioNarration?: (track: PodcastEpisode) => void;
}

export const StoryModeView: React.FC<StoryModeViewProps> = ({
  story,
  onBack,
  onOpenStandardArticle,
  onPlayAudioNarration
}) => {
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const bookmarks = getBookmarks();
    setIsBookmarked(bookmarks.includes(story.id));

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [story.id]);

  const handleToggleBookmark = () => {
    const updated = toggleBookmark(story.id);
    setIsBookmarked(updated);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePlayNarration = () => {
    if (story.audioNarrationUrl && onPlayAudioNarration) {
      const narrationTrack: PodcastEpisode = {
        id: 'narration-' + story.id,
        slug: story.slug,
        title: `Story Narration: ${story.title}`,
        showName: 'Hangout Narrated Originals',
        audioUrl: story.audioNarrationUrl,
        duration: story.audioDuration || '8:45',
        publishedAt: story.publishedAt,
        host: story.author,
        artworkUrl: story.heroImage,
        description: story.excerpt,
        tags: story.tags
      };
      onPlayAudioNarration(narrationTrack);
    }
  };

  const chapters = story.chapters || [];

  return (
    <article className="min-h-screen bg-[#0F1014] text-white selection:bg-orange-500 selection:text-white pb-24">
      {/* Sticky Reading Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-[#FF5A1F] z-50 transition-all duration-150"
        style={{ width: `${progress}%` }}
      />

      {/* Top Floating Control Bar */}
      <div className="sticky top-0 z-40 bg-[#0F1014]/90 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-semibold text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back</span>
          </button>
          <span className="text-white/20">|</span>
          <span className="text-xs font-black uppercase tracking-wider text-[#FF5A1F] flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Story Mode</span>
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {story.audioNarrationUrl && (
            <button
              onClick={handlePlayNarration}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-600/20 hover:bg-orange-600/30 border border-orange-500/30 text-xs font-bold text-orange-400 transition-colors"
              title="Listen to narrated article"
            >
              <Headphones className="w-3.5 h-3.5" />
              <span>Narration ({story.audioDuration || '8m'})</span>
            </button>
          )}

          <button
            onClick={() => onOpenStandardArticle(story.slug)}
            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-neutral-200 transition-colors"
          >
            Standard View
          </button>

          <button
            onClick={handleToggleBookmark}
            className={`p-1.5 rounded-lg border transition-colors ${
              isBookmarked ? 'bg-orange-500 text-white border-orange-500' : 'border-white/10 text-neutral-400 hover:text-white'
            }`}
            title="Bookmark story"
          >
            <Bookmark className="w-4 h-4" />
          </button>

          <button
            onClick={handleShare}
            className="p-1.5 rounded-lg border border-white/10 text-neutral-400 hover:text-white transition-colors"
            title="Share story"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Cinematic Splash Title Screen */}
      <section className="relative min-h-[85vh] flex items-end pb-16 sm:pb-24 px-4 sm:px-8 max-w-6xl mx-auto overflow-hidden">
        {/* Full-width backdrop */}
        <div className="absolute inset-0 z-0">
          <img
            src={story.heroImage}
            alt={story.title}
            className="w-full h-full object-cover object-center filter brightness-60 contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1014] via-[#0F1014]/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl space-y-4">
          <div className="flex items-center gap-3 text-xs font-bold text-orange-400">
            <span className="tracking-widest uppercase">{story.categoryName}</span>
            <span aria-hidden="true">·</span>
            <span className="text-neutral-300">INVESTIGATIVE SPECIAL</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black font-display tracking-tight leading-tight text-white">
            {story.title}
          </h1>

          <p className="text-lg sm:text-2xl text-neutral-300 leading-relaxed font-sans font-light">
            {story.subtitle || story.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/20 text-xs text-neutral-300">
            <div className="flex items-center gap-2">
              <img
                src={story.author.avatar}
                alt={story.author.name}
                className="w-8 h-8 rounded-full object-cover border border-white/40"
              />
              <div>
                <span className="font-semibold text-white block">{story.author.name}</span>
                <span className="text-neutral-400">{story.author.role}</span>
              </div>
            </div>
            <span className="text-white/20">|</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-orange-400" />
              <span>{story.readTime}</span>
            </span>
            <span className="text-white/20">|</span>
            <span>Published {new Date(story.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </div>
      </section>

      {/* Chapter Navigator Pill Strip */}
      {chapters.length > 0 && (
        <div className="sticky top-12 z-30 bg-[#171920]/95 backdrop-blur-md border-y border-white/10 py-3 px-4 sm:px-8">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-4 overflow-x-auto scrollbar-none">
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400 shrink-0">
              <Layers className="w-3.5 h-3.5 text-orange-400" />
              <span>CHAPTERS:</span>
            </div>
            <div className="flex items-center gap-2">
              {chapters.map((chap, idx) => (
                <button
                  key={chap.id}
                  onClick={() => {
                    setActiveChapterIdx(idx);
                    const el = document.getElementById(chap.id);
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                    idx === activeChapterIdx
                      ? 'bg-[#FF5A1F] text-white shadow-md font-bold'
                      : 'bg-white/5 hover:bg-white/10 text-neutral-300'
                  }`}
                >
                  {chap.chapterNumber}. {chap.title.split(':')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Narrative Body */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-16">
        {/* Intro excerpt */}
        <p className="text-xl sm:text-2xl text-neutral-200 leading-relaxed font-serif italic border-l-2 border-orange-500 pl-6 my-8">
          "{story.excerpt}"
        </p>

        {/* Chapters */}
        {chapters.map((chapter, idx) => (
          <section 
            id={chapter.id} 
            key={chapter.id}
            className="space-y-6 pt-8 border-t border-white/10"
          >
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-orange-400 uppercase tracking-widest">
              <span>CHAPTER {chapter.chapterNumber}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight leading-snug">
              {chapter.title}
            </h2>

            <div className="text-base sm:text-lg text-neutral-300 leading-loose space-y-4 font-sans">
              {chapter.content.split('\n\n').map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}
            </div>

            {/* Media Block inside Chapter */}
            {chapter.mediaUrl && (
              <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-black/40">
                <img
                  src={chapter.mediaUrl}
                  alt={chapter.mediaCaption || ''}
                  className="w-full max-h-[500px] object-cover"
                />
                {chapter.mediaCaption && (
                  <figcaption className="p-3 text-xs text-neutral-400 bg-neutral-900 border-t border-white/5">
                    {chapter.mediaCaption}
                  </figcaption>
                )}
              </figure>
            )}

            {/* Pull Quote */}
            {chapter.pullQuote && (
              <blockquote className="my-8 p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 text-center space-y-2">
                <p className="text-xl sm:text-2xl font-serif italic text-orange-300 leading-relaxed">
                  "{chapter.pullQuote.text}"
                </p>
                {chapter.pullQuote.attribution && (
                  <cite className="text-xs text-neutral-400 block not-italic uppercase tracking-widest font-mono">
                    — {chapter.pullQuote.attribution}
                  </cite>
                )}
              </blockquote>
            )}

            {/* Data Metric Callout */}
            {chapter.dataMetric && (
              <div className="my-8 p-6 rounded-2xl bg-gradient-to-r from-orange-950/40 to-neutral-900 border border-orange-500/30 flex flex-col sm:flex-row items-center gap-6">
                <div className="font-display font-black text-4xl sm:text-5xl text-[#FF5A1F] shrink-0">
                  {chapter.dataMetric.number}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white mb-1">{chapter.dataMetric.label}</h4>
                  <p className="text-xs text-neutral-300 leading-relaxed">{chapter.dataMetric.context}</p>
                </div>
              </div>
            )}

            {/* Interactive Timeline */}
            {chapter.timelineData && (
              <div className="my-8 p-6 rounded-2xl bg-neutral-900 border border-white/10 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-orange-400">
                  Chronology: The African Diaspora Renaissance Timeline
                </h4>
                <div className="space-y-4">
                  {chapter.timelineData.map((item, tIdx) => (
                    <div key={tIdx} className="flex gap-4 items-start">
                      <span className="font-mono font-bold text-xs text-[#FF5A1F] px-2 py-0.5 rounded bg-orange-500/10 border border-orange-500/20 shrink-0">
                        {item.year}
                      </span>
                      <div>
                        <h5 className="font-bold text-sm text-white">{item.title}</h5>
                        <p className="text-xs text-neutral-400 mt-0.5 leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        ))}

        {/* Author Bio Card */}
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-4">
          <img
            src={story.author.avatar}
            alt={story.author.name}
            className="w-14 h-14 rounded-full object-cover shrink-0 border border-white/20"
          />
          <div className="space-y-1">
            <h3 className="font-bold text-sm text-white">{story.author.name}</h3>
            <p className="text-xs text-orange-400">{story.author.role} · {story.author.location}</p>
            <p className="text-xs text-neutral-400 leading-relaxed pt-1">{story.author.bio}</p>
          </div>
        </div>
      </div>
    </article>
  );
};
