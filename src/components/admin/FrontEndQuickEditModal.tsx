import React, { useState, useEffect } from 'react';
import { 
  X, 
  Save, 
  Image as ImageIcon, 
  Video, 
  CheckCircle2, 
  ExternalLink, 
  PenTool, 
  AlertCircle,
  Tag,
  Sliders,
  Trash2
} from 'lucide-react';
import { Article, CategoryInfo } from '../../types';
import { CATEGORIES } from '../../data/mockData';
import { updateArticle, deleteArticle } from '../../services/contentService';

interface FrontEndQuickEditModalProps {
  isOpen: boolean;
  article: Article | null;
  onClose: () => void;
  onSaved: (updatedArticle: Article) => void;
  onOpenBackendEditor?: () => void;
}

export const FrontEndQuickEditModal: React.FC<FrontEndQuickEditModalProps> = ({
  isOpen,
  article,
  onClose,
  onSaved,
  onOpenBackendEditor
}) => {
  if (!isOpen || !article) return null;

  const [title, setTitle] = useState(article.title);
  const [subtitle, setSubtitle] = useState(article.subtitle || '');
  const [category, setCategory] = useState(article.category);
  const [excerpt, setExcerpt] = useState(article.excerpt);
  const [content, setContent] = useState(article.content);
  const [heroImage, setHeroImage] = useState(article.heroImage);
  const [heroCaption, setHeroCaption] = useState(article.heroCaption || '');
  const [videoUrl, setVideoUrl] = useState('');
  const [isFeaturedLead, setIsFeaturedLead] = useState(article.isFeaturedLead || false);
  const [isBreaking, setIsBreaking] = useState(article.isBreaking || false);
  const [isTrending, setIsTrending] = useState(article.isTrending || true);
  const [isStoryMode, setIsStoryMode] = useState(article.isStoryMode || false);

  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Sync state if article changes
  useEffect(() => {
    if (article) {
      setTitle(article.title);
      setSubtitle(article.subtitle || '');
      setCategory(article.category);
      setExcerpt(article.excerpt);
      setContent(article.content);
      setHeroImage(article.heroImage);
      setHeroCaption(article.heroCaption || '');
      setIsFeaturedLead(article.isFeaturedLead || false);
      setIsBreaking(article.isBreaking || false);
      setIsTrending(article.isTrending || true);
      setIsStoryMode(article.isStoryMode || false);
    }
  }, [article]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSaving(true);
    setFeedback(null);

    setTimeout(() => {
      const updated = updateArticle(article.id, {
        title: title.trim(),
        subtitle: subtitle.trim(),
        category,
        excerpt: excerpt.trim(),
        content: content.trim(),
        heroImage: heroImage.trim(),
        heroCaption: heroCaption.trim(),
        isFeaturedLead,
        isBreaking,
        isTrending,
        isStoryMode
      });

      setIsSaving(false);
      if (updated) {
        setFeedback('Live changes saved and deployed to front-end!');
        onSaved(updated);
        setTimeout(() => {
          onClose();
        }, 1200);
      }
    }, 300);
  };

  const PRESET_PHOTOS = [
    { label: 'Politics / Accra Parliament', url: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1600&q=85' },
    { label: 'Business / Bank of Ghana & Cedi', url: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1600&q=85' },
    { label: 'Afrobeats Concert & Festival', url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=85' },
    { label: 'Tech & AI Startups', url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1600&q=85' }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-neutral-200 overflow-hidden">
        {/* Header */}
        <div className="p-5 bg-neutral-950 text-white flex items-center justify-between border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 rounded-lg bg-orange-600/30 text-orange-400 border border-orange-500/40">
              <PenTool className="w-4 h-4" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm text-white">Live Front-End Quick Editor</h3>
                <span className="text-[10px] font-mono bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30 font-bold">
                  LIVE CMS
                </span>
              </div>
              <p className="text-xs text-neutral-400 truncate max-w-md">
                Editing: "{article.title}"
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onOpenBackendEditor && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenBackendEditor();
                }}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                title="Open in full Gutenberg Content Studio"
              >
                <Sliders className="w-3.5 h-3.5 text-orange-400" />
                <span>Full Studio</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-neutral-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Feedback Alert */}
        {feedback && (
          <div className="p-3 bg-emerald-50 border-b border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center gap-2 shrink-0 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{feedback}</span>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-6 text-xs">
          {/* Title & Subtitle */}
          <div className="space-y-4">
            <div>
              <label className="block font-bold text-neutral-800 mb-1">
                Story Headline / Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-3 rounded-xl border border-neutral-300 focus:outline-none focus:border-orange-500 text-sm font-bold text-neutral-900"
              />
            </div>

            <div>
              <label className="block font-bold text-neutral-700 mb-1">
                Subtitle / Teaser Dek
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-neutral-200 focus:outline-none focus:border-orange-500 text-neutral-700"
              />
            </div>
          </div>

          {/* ALL CATEGORIES SELECTOR */}
          <div>
            <label className="block font-bold text-neutral-800 mb-1.5">
              Assigned Category ({CATEGORIES.length} Categories Available)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {CATEGORIES.map(cat => (
                <label
                  key={cat.slug}
                  className={`p-2 rounded-xl border cursor-pointer flex items-center gap-2 transition-all ${
                    category === cat.slug
                      ? 'border-orange-500 bg-orange-50 text-orange-950 font-bold shadow-xs'
                      : 'border-neutral-200 hover:border-neutral-300 text-neutral-700'
                  }`}
                >
                  <input
                    type="radio"
                    name="frontend_category"
                    value={cat.slug}
                    checked={category === cat.slug}
                    onChange={() => setCategory(cat.slug as any)}
                    className="accent-orange-600"
                  />
                  <span className="truncate">{cat.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* MEDIA SECTION (Image & Video) */}
          <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-3">
            <span className="font-bold text-neutral-800 block">
              Media Attachments (Featured Image &amp; Video)
            </span>

            <div>
              <label className="block text-neutral-600 mb-1">Featured Image URL</label>
              <input
                type="url"
                value={heroImage}
                onChange={(e) => setHeroImage(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-neutral-200 bg-white font-mono text-[11px] focus:outline-none focus:border-orange-500"
              />
            </div>

            {/* Fast Presets */}
            <div className="flex flex-wrap gap-2">
              {PRESET_PHOTOS.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setHeroImage(preset.url)}
                  className="px-2.5 py-1 rounded-lg bg-white border border-neutral-200 text-neutral-700 hover:border-orange-500 text-[11px] transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Live Photo Preview */}
            {heroImage && (
              <div className="h-32 rounded-xl overflow-hidden border border-neutral-200 relative">
                <img src={heroImage} alt="Preview" className="w-full h-full object-cover" />
                <div className="absolute bottom-1 right-2 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded font-mono">
                  Live Image Preview
                </div>
              </div>
            )}
          </div>

          {/* Body Content */}
          <div>
            <label className="block font-bold text-neutral-800 mb-1">Story Content</label>
            <textarea
              rows={8}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full p-3 rounded-xl border border-neutral-300 focus:outline-none focus:border-orange-500 leading-relaxed font-sans"
            ></textarea>
          </div>

          {/* Flags */}
          <div className="flex flex-wrap gap-4 pt-2">
            <label className="flex items-center gap-2 cursor-pointer font-medium text-neutral-800">
              <input
                type="checkbox"
                checked={isFeaturedLead}
                onChange={(e) => setIsFeaturedLead(e.target.checked)}
                className="accent-orange-600 rounded"
              />
              <span>Homepage Lead Story</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer font-medium text-neutral-800">
              <input
                type="checkbox"
                checked={isBreaking}
                onChange={(e) => setIsBreaking(e.target.checked)}
                className="accent-orange-600 rounded"
              />
              <span>Breaking Alert Ticker</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer font-medium text-neutral-800">
              <input
                type="checkbox"
                checked={isStoryMode}
                onChange={(e) => setIsStoryMode(e.target.checked)}
                className="accent-orange-600 rounded"
              />
              <span>Story Mode Enabled</span>
            </label>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-neutral-200 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-neutral-500 hover:text-neutral-800 font-semibold"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSaving}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold transition-all shadow-md disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? 'Updating Live...' : 'Save Live Updates to Front-End'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
