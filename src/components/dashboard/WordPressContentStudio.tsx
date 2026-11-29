import React, { useState, useEffect, useRef } from 'react';
import { 
  PenTool, 
  Sparkles, 
  Layers, 
  Image as ImageIcon, 
  Video, 
  CheckCircle2, 
  ExternalLink, 
  Eye, 
  Trash2, 
  Search, 
  Upload, 
  RefreshCw, 
  AlertCircle,
  HelpCircle,
  Plus,
  Play,
  Edit3,
  X,
  Star,
  Calendar,
  FolderOpen,
  Film
} from 'lucide-react';
import { Article, AdditionalArticleImage, MediaLibraryItem } from '../../types';
import { CATEGORIES, AUTHORS } from '../../data/mockData';
import { 
  getLiveArticles, 
  submitManualArticleToServer,
  deleteArticle, 
  autoAnalyzeAndCategorize, 
  CategoryAnalysisResult,
  uploadMediaFiles,
  fetchMediaLibrary,
  deleteMediaLibraryItem,
  ALLOWED_IMAGE_ACCEPT,
  ALLOWED_VIDEO_ACCEPT
} from '../../services/contentService';
import { fetchLiveArticlesFromServer } from '../../services/newsroomService';

interface WordPressContentStudioProps {
  onNavigateToArticle: (slug: string) => void;
  onNavigateToCategory: (categorySlug: string) => void;
}

const VALID_IMAGE_TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']);
const VALID_VIDEO_TYPES = new Set(['video/mp4', 'video/webm', 'video/quicktime', 'video/ogg', 'video/x-m4v']);

export const WordPressContentStudio: React.FC<WordPressContentStudioProps> = ({
  onNavigateToArticle,
  onNavigateToCategory
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'editor' | 'autopost' | 'roster'>('editor');

  // Live articles & WordPress Media Library
  const [articles, setArticles] = useState<Article[]>(getLiveArticles());
  const [searchQuery, setSearchQuery] = useState('');
  const [mediaLibrary, setMediaLibrary] = useState<MediaLibraryItem[]>([]);
  const [showMediaPicker, setShowMediaPicker] = useState<'featured' | 'additional' | 'video' | null>(null);

  useEffect(() => {
    fetchLiveArticlesFromServer().then(serverArts => {
      if (serverArts && serverArts.length > 0) {
        setArticles(serverArts);
      }
    });
    fetchMediaLibrary().then(setMediaLibrary);
  }, []);

  // -------------------------------------------------------------
  // 1. MANUAL GUTENBERG EDITOR STATE (ALL 11 FIELDS)
  // -------------------------------------------------------------
  const [manualTitle, setManualTitle] = useState('');
  const [manualSubtitle, setManualSubtitle] = useState('');
  const [manualExcerpt, setManualExcerpt] = useState('');
  const [manualContent, setManualContent] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ghana-news');
  const [selectedAuthor, setSelectedAuthor] = useState<string>('kofi-mensah');
  const [customTags, setCustomTags] = useState('Ghana, Politics, Breaking');
  const [publishingStatus, setPublishingStatus] = useState<'draft' | 'pending_review' | 'scheduled' | 'published'>('published');
  const [scheduledAt, setScheduledAt] = useState('');

  // Media Section State
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1600&q=85');
  const [featuredMediaId, setFeaturedMediaId] = useState<string | null>(null);
  const [imageAlt, setImageAlt] = useState('');
  const [imageCaption, setImageCaption] = useState('Accra national reporting desk. Photography by Hangout GH.');
  const [additionalImages, setAdditionalImages] = useState<AdditionalArticleImage[]>([]);
  const [videoUrl, setVideoUrl] = useState('');
  const [videoMediaId, setVideoMediaId] = useState<string | null>(null);
  const [videoDuration, setVideoDuration] = useState('06:30');

  // Upload states, progress & drag active states
  const [featuredDragActive, setFeaturedDragActive] = useState(false);
  const [galleryDragActive, setGalleryDragActive] = useState(false);
  const [videoDragActive, setVideoDragActive] = useState(false);
  const [featuredProgress, setFeaturedProgress] = useState<number | null>(null);
  const [galleryProgress, setGalleryProgress] = useState<number | null>(null);
  const [videoProgress, setVideoProgress] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const featuredFileRef = useRef<HTMLInputElement>(null);
  const galleryFileRef = useRef<HTMLInputElement>(null);
  const videoFileRef = useRef<HTMLInputElement>(null);

  // Placement Flags
  const [isFeaturedLead, setIsFeaturedLead] = useState(false);
  const [isBreaking, setIsBreaking] = useState(false);
  const [isStoryMode, setIsStoryMode] = useState(false);
  const [isTrending, setIsTrending] = useState(true);

  // Success Feedback & Editing State
  const [publishedSuccess, setPublishedSuccess] = useState<{ article: Article; statusLabel: string } | null>(null);
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);

  const validateImageFiles = (files: File[]): File[] | null => {
    for (const f of files) {
      const mime = f.type.toLowerCase();
      const validExt = /\.(jpe?g|png|webp|gif)$/i.test(f.name);
      if (!VALID_IMAGE_TYPES.has(mime) && !validExt) {
        setUploadError(`Unsupported image format "${f.name}". Allowed: JPG, JPEG, PNG, WEBP, GIF.`);
        return null;
      }
      if (f.size > 15 * 1024 * 1024) {
        setUploadError(`Image "${f.name}" exceeds the 15MB maximum file limit.`);
        return null;
      }
    }
    return files;
  };

  const validateVideoFile = (file: File): File | null => {
    const mime = file.type.toLowerCase();
    const validExt = /\.(mp4|webm|mov|m4v|ogg)$/i.test(file.name);
    if (!VALID_VIDEO_TYPES.has(mime) && !validExt) {
      setUploadError(`Unsupported video format "${file.name}". Allowed: MP4, WEBM, MOV, OGG.`);
      return null;
    }
    if (file.size > 150 * 1024 * 1024) {
      setUploadError(`Video "${file.name}" exceeds the 150MB maximum file limit.`);
      return null;
    }
    return file;
  };

  const handleUploadFeaturedImage = async (files: FileList | File[] | null) => {
    if (!files || files.length === 0) return;
    setUploadError(null);
    const valid = validateImageFiles([files[0]]);
    if (!valid) return;

    setFeaturedProgress(10);
    const res = await uploadMediaFiles(valid, {
      altText: imageAlt || manualTitle,
      caption: imageCaption,
      onProgress: setFeaturedProgress
    });

    setTimeout(() => setFeaturedProgress(null), 700);
    if (!res.success || res.items.length === 0) {
      setUploadError(res.error || 'Failed to upload featured image.');
      return;
    }
    const uploaded = res.items[0];
    setImageUrl(uploaded.url);
    setFeaturedMediaId(uploaded.id);
    if (!imageAlt.trim()) {
      setImageAlt(uploaded.originalName.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '));
    }
    setMediaLibrary(prev => [uploaded, ...prev]);
  };

  const handleUploadAdditionalImages = async (files: FileList | File[] | null) => {
    if (!files || files.length === 0) return;
    setUploadError(null);
    const valid = validateImageFiles(Array.from(files));
    if (!valid) return;

    setGalleryProgress(10);
    const res = await uploadMediaFiles(valid, {
      altText: imageAlt || manualTitle,
      onProgress: setGalleryProgress
    });

    setTimeout(() => setGalleryProgress(null), 700);
    if (!res.success || res.items.length === 0) {
      setUploadError(res.error || 'Failed to upload additional images.');
      return;
    }

    const newGalleryItems: AdditionalArticleImage[] = res.items.map(item => ({
      url: item.url,
      alt: item.altText || item.originalName.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '),
      caption: item.caption || '',
      mediaId: item.id
    }));
    setAdditionalImages(prev => [...prev, ...newGalleryItems]);
    setMediaLibrary(prev => [...res.items, ...prev]);
  };

  const handleUploadVideoFile = async (files: FileList | File[] | null) => {
    if (!files || files.length === 0) return;
    setUploadError(null);
    const valid = validateVideoFile(files[0]);
    if (!valid) return;

    setVideoProgress(10);
    const res = await uploadMediaFiles([valid], {
      caption: manualTitle,
      onProgress: setVideoProgress
    });

    setTimeout(() => setVideoProgress(null), 700);
    if (!res.success || res.items.length === 0) {
      setUploadError(res.error || 'Failed to upload video.');
      return;
    }
    const uploaded = res.items[0];
    setVideoUrl(uploaded.url);
    setVideoMediaId(uploaded.id);
    setMediaLibrary(prev => [uploaded, ...prev]);
  };

  const handlePromoteGalleryToFeatured = (idx: number) => {
    const chosen = additionalImages[idx];
    if (!chosen) return;
    const prevFeaturedUrl = imageUrl;
    const prevFeaturedId = featuredMediaId;
    setImageUrl(chosen.url);
    setFeaturedMediaId(chosen.mediaId || null);
    if (chosen.alt) setImageAlt(chosen.alt);
    if (chosen.caption) setImageCaption(chosen.caption);

    const remaining = additionalImages.filter((_, i) => i !== idx);
    if (prevFeaturedUrl && prevFeaturedUrl !== chosen.url) {
      remaining.push({ url: prevFeaturedUrl, alt: imageAlt, caption: imageCaption, mediaId: prevFeaturedId || undefined });
    }
    setAdditionalImages(remaining);
  };

  const handleStartEditing = (article: Article) => {
    setEditingArticleId(article.id);
    setManualTitle(article.title);
    setManualSubtitle(article.subtitle || '');
    setManualExcerpt(article.excerpt || '');
    setManualContent(article.content);
    setSelectedCategory(article.category);
    setSelectedAuthor(article.author.id);
    setCustomTags(article.tags?.join(', ') || 'Ghana');
    setImageUrl(article.heroImage);
    setImageAlt(article.imageAlt || article.heroCaption || '');
    setImageCaption(article.heroCaption || '');
    setAdditionalImages(article.additionalImages || []);
    setVideoUrl(article.videoUrl || '');
    setVideoDuration(article.videoDuration || '06:30');
    setPublishingStatus(article.publishingStatus || 'published');
    setScheduledAt(article.scheduledAt || '');
    setIsFeaturedLead(article.isFeaturedLead || false);
    setIsBreaking(article.isBreaking || false);
    setIsStoryMode(article.isStoryMode || false);
    setIsTrending(article.isTrending ?? true);
    setUploadError(null);
    setActiveSubTab('editor');
    window.scrollTo({ top: 100, behavior: 'smooth' });
  };

  const handleCancelEditing = () => {
    setEditingArticleId(null);
    setManualTitle('');
    setManualSubtitle('');
    setManualExcerpt('');
    setManualContent('');
    setAdditionalImages([]);
    setVideoUrl('');
    setFeaturedMediaId(null);
    setVideoMediaId(null);
    setUploadError(null);
  };

  // -------------------------------------------------------------
  // 2. SMART AUTO-POST & AUTO-ROUTE STATE
  // -------------------------------------------------------------
  const [autoDraftTitle, setAutoDraftTitle] = useState('');
  const [autoDraftBody, setAutoDraftBody] = useState('');
  const [autoMediaUrl, setAutoMediaUrl] = useState('');
  const [autoAnalysis, setAutoAnalysis] = useState<CategoryAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [autoPostSuccess, setAutoPostSuccess] = useState<Article | null>(null);

  const handleRunAnalysis = () => {
    if (!autoDraftTitle.trim()) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      const result = autoAnalyzeAndCategorize(autoDraftTitle, autoDraftBody);
      setAutoAnalysis(result);
      setIsAnalyzing(false);
    }, 350);
  };

  const handleExecuteAutoPost = async () => {
    if (!autoDraftTitle.trim()) return;
    const analysis = autoAnalysis || autoAnalyzeAndCategorize(autoDraftTitle, autoDraftBody);
    const isVideo =
      autoMediaUrl.includes('youtube.com') ||
      autoMediaUrl.includes('youtu.be') ||
      autoMediaUrl.startsWith('/uploads/') && /\.(mp4|webm|mov)$/i.test(autoMediaUrl) ||
      autoMediaUrl.endsWith('.mp4');

    const res = await submitManualArticleToServer({
      title: autoDraftTitle.trim(),
      content: autoDraftBody.trim() || `${autoDraftTitle}. Hangout GH newsroom correspondents report from the scene.`,
      categorySlug: analysis.categorySlug,
      subtitle: analysis.suggestedExcerpt.slice(0, 90) + '...',
      excerpt: analysis.suggestedExcerpt,
      heroImage: autoMediaUrl && !isVideo ? autoMediaUrl : analysis.suggestedHeroImage,
      videoUrl: isVideo ? autoMediaUrl : undefined,
      videoDuration: isVideo ? '07:15' : undefined,
      tags: analysis.suggestedTags,
      isBreaking: autoDraftTitle.toLowerCase().includes('breaking') || autoDraftTitle.toLowerCase().includes('urgent'),
      isTrending: true,
      authorId: 'kofi-mensah',
      publishingStatus: 'published'
    });

    if (res.success && res.article) {
      const latest = await fetchLiveArticlesFromServer();
      setArticles(latest);
      setAutoPostSuccess(res.article);
      setAutoDraftTitle('');
      setAutoDraftBody('');
      setAutoMediaUrl('');
      setAutoAnalysis(null);
    }
  };

  // Manual Publish / Save / Schedule Handler (persists cleanly to backend + Media Library + Queue)
  const handleManualPublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploadError(null);

    if (!manualTitle.trim()) {
      setUploadError('Article Headline is required.');
      return;
    }
    if (!manualContent.trim()) {
      setUploadError('Article Content is required.');
      return;
    }
    if (publishingStatus === 'scheduled' && !scheduledAt) {
      setUploadError('Please select a publication date and time for scheduled articles.');
      return;
    }

    setIsSubmitting(true);
    const parsedTags = customTags.split(',').map(t => t.trim()).filter(Boolean);
    const mediaLibraryIds = [
      featuredMediaId,
      videoMediaId,
      ...additionalImages.map(img => img.mediaId)
    ].filter((id): id is string => Boolean(id));

    const res = await submitManualArticleToServer({
      id: editingArticleId || undefined,
      title: manualTitle.trim(),
      subtitle: manualSubtitle.trim(),
      excerpt: manualExcerpt.trim(),
      content: manualContent.trim(),
      categorySlug: selectedCategory,
      heroImage: imageUrl.trim(),
      imageAlt: imageAlt.trim() || manualTitle.trim(),
      heroCaption: imageCaption.trim(),
      additionalImages,
      videoUrl: videoUrl.trim() || undefined,
      videoDuration: videoUrl.trim() ? videoDuration : undefined,
      tags: parsedTags,
      publishingStatus,
      scheduledAt: publishingStatus === 'scheduled' ? new Date(scheduledAt).toISOString() : undefined,
      mediaLibraryIds,
      isFeaturedLead,
      isBreaking,
      isStoryMode,
      isTrending,
      authorId: selectedAuthor
    });

    setIsSubmitting(false);

    if (!res.success || !res.article) {
      setUploadError(res.error || 'Failed to save article. Please verify inputs.');
      return;
    }

    const latest = await fetchLiveArticlesFromServer();
    setArticles(latest);
    fetchMediaLibrary().then(setMediaLibrary);

    const statusLabelMap: Record<string, string> = {
      published: 'published to live website',
      draft: 'saved as Draft in Editorial Queue',
      pending_review: 'submitted for Pending Review in Editorial Queue',
      scheduled: `scheduled for ${new Date(scheduledAt).toLocaleString()}`
    };

    setPublishedSuccess({
      article: res.article,
      statusLabel: statusLabelMap[publishingStatus] || 'saved'
    });

    setEditingArticleId(null);
    setManualTitle('');
    setManualSubtitle('');
    setManualExcerpt('');
    setManualContent('');
    setAdditionalImages([]);
    setVideoUrl('');
    setFeaturedMediaId(null);
    setVideoMediaId(null);
  };

  const handleDeleteArticle = (id: string) => {
    if (window.confirm('Are you sure you want to remove this published article from the live site?')) {
      const updated = deleteArticle(id);
      setArticles(updated);
    }
  };

  const PRESET_IMAGES = [
    { label: 'Politics / Accra Parliament', url: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1600&q=85' },
    { label: 'Business / Bank of Ghana & Cedi', url: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1600&q=85' },
    { label: 'Afrobeats Concert & Festival', url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=85' },
    { label: 'African Tech & AI Startups', url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1600&q=85' },
    { label: 'Black Stars / Football Stadium', url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1600&q=85' },
    { label: 'Tourism / Kakum & Cape Coast', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85' }
  ];

  const handleInsertTag = (openTag: string, closeTag: string = '') => {
    setManualContent(prev => prev + `\n${openTag}Your text here${closeTag}\n`);
  };

  const filteredArticles = articles.filter(a => 
    a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.categoryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.author.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Banner Navigation */}
      <div className="p-6 rounded-3xl bg-neutral-900 text-white shadow-xl border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-orange-600/30 text-orange-400 text-[10px] font-mono font-bold uppercase tracking-wider border border-orange-500/30">
              WordPress Standard CMS
            </span>
            <span className="text-xs text-neutral-400 font-mono">Core Post Engine &amp; Media Library</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black font-display tracking-tight text-white">
            Content Studio &amp; Auto-Category Publisher
          </h2>
          <p className="text-xs text-neutral-400 mt-0.5">
            Create long-form articles, upload images &amp; videos directly to the WordPress Media Library, or use AI Auto-Route.
          </p>
        </div>

        {/* Studio Sub-Tabs */}
        <div className="flex items-center bg-white/10 p-1.5 rounded-2xl text-xs font-bold shrink-0">
          <button
            onClick={() => setActiveSubTab('autopost')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl transition-all ${
              activeSubTab === 'autopost'
                ? 'bg-[#FF5A1F] text-white shadow-md'
                : 'text-neutral-300 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Auto-Post &amp; Route</span>
          </button>

          <button
            onClick={() => setActiveSubTab('editor')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl transition-all ${
              activeSubTab === 'editor'
                ? 'bg-white text-neutral-900 shadow-md'
                : 'text-neutral-300 hover:text-white'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>Gutenberg Post Editor</span>
          </button>

          <button
            onClick={() => setActiveSubTab('roster')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl transition-all ${
              activeSubTab === 'roster'
                ? 'bg-white text-neutral-900 shadow-md'
                : 'text-neutral-300 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Live Articles ({articles.length})</span>
          </button>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 1. AI AUTO-POST & CATEGORY ROUTER */}
      {/* ------------------------------------------------------------- */}
      {activeSubTab === 'autopost' && (
        <div className="space-y-6">
          {autoPostSuccess && (
            <div className="p-5 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-white shadow-lg space-y-3 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <h4 className="font-bold text-sm text-emerald-300">
                      Successfully Published &amp; Routed Automatically!
                    </h4>
                    <p className="text-xs text-neutral-300">
                      Classified under <strong className="text-white">"{autoPostSuccess.categoryName}"</strong> and live on the front page.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setAutoPostSuccess(null)}
                  className="text-neutral-400 hover:text-white text-xs"
                >
                  Dismiss
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={() => onNavigateToArticle(autoPostSuccess.slug)}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-neutral-950 text-xs font-bold transition-all shadow-sm"
                >
                  <span>View Live Article on Front End</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onNavigateToCategory(autoPostSuccess.category)}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
                >
                  <span>Open {autoPostSuccess.categoryName} Archive</span>
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200 shadow-sm space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-orange-50 text-orange-600">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-neutral-900 font-display">
                      Smart Auto-Post &amp; Content Categorizer
                    </h3>
                    <p className="text-xs text-neutral-500">
                      Paste a draft or press release. The AI engine identifies topic entities and routes it to the exact category.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                  Headline / Article Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={autoDraftTitle}
                  onChange={(e) => {
                    setAutoDraftTitle(e.target.value);
                    if (autoAnalysis) setAutoAnalysis(null);
                  }}
                  placeholder="e.g. Bank of Ghana Expands Digital Cedi Rollout with AfCFTA Cross-Border Settlement"
                  className="w-full p-3.5 rounded-2xl border border-neutral-200 bg-neutral-50 focus:bg-white focus:outline-none focus:border-orange-500 text-sm font-semibold text-neutral-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                  Story Body / Press Release / Full Copy
                </label>
                <textarea
                  rows={7}
                  value={autoDraftBody}
                  onChange={(e) => {
                    setAutoDraftBody(e.target.value);
                    if (autoAnalysis) setAutoAnalysis(null);
                  }}
                  placeholder="Paste story text, quotes, or statements here..."
                  className="w-full p-3.5 rounded-2xl border border-neutral-200 bg-neutral-50 focus:bg-white focus:outline-none focus:border-orange-500 text-xs text-neutral-800 leading-relaxed resize-none font-sans"
                ></textarea>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Optional Media Link or Upload (Image or Video)
                </label>
                <div className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    value={autoMediaUrl}
                    onChange={(e) => setAutoMediaUrl(e.target.value)}
                    placeholder="https://... or /uploads/... or YouTube video URL"
                    className="flex-1 min-w-[200px] p-3 rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white focus:outline-none focus:border-orange-500 text-xs font-mono text-neutral-700"
                  />
                  <label className="px-3.5 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold cursor-pointer flex items-center gap-1.5 transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Media</span>
                    <input
                      type="file"
                      accept={`${ALLOWED_IMAGE_ACCEPT},${ALLOWED_VIDEO_ACCEPT}`}
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const res = await uploadMediaFiles([file]);
                        if (res.success && res.items[0]) {
                          setAutoMediaUrl(res.items[0].url);
                          setMediaLibrary(prev => [res.items[0], ...prev]);
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-neutral-100">
                <button
                  type="button"
                  onClick={handleRunAnalysis}
                  disabled={!autoDraftTitle.trim() || isAnalyzing}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl bg-neutral-900 hover:bg-black text-white text-xs font-bold transition-all shadow-sm disabled:opacity-40"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? 'animate-spin text-orange-400' : ''}`} />
                  <span>{isAnalyzing ? 'Analyzing Entities...' : 'Run Category Analysis'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleExecuteAutoPost}
                  disabled={!autoDraftTitle.trim()}
                  className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md disabled:opacity-40"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Auto-Route &amp; Post to Live Site Now</span>
                </button>
              </div>
            </div>

            {/* Right Column: Live AI Routing Inspector */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 font-mono">
                    Routing Telemetry
                  </span>
                  {autoAnalysis && (
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-mono">
                      {autoAnalysis.confidence}% Confidence
                    </span>
                  )}
                </div>

                {autoAnalysis ? (
                  <div className="space-y-4 text-xs animate-fadeIn">
                    <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200 space-y-1">
                      <span className="text-[10px] uppercase font-bold text-orange-800 tracking-wider">
                        Target Destination Category
                      </span>
                      <div className="text-base font-black text-orange-950 font-display">
                        {autoAnalysis.categoryName}
                      </div>
                      <span className="text-[11px] font-mono text-orange-700 block">
                        Canonical slug: /category/{autoAnalysis.categorySlug}
                      </span>
                    </div>

                    <div>
                      <span className="font-bold text-neutral-700 block mb-1.5">
                        Matched Topic Keywords &amp; Entities:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {autoAnalysis.matchedKeywords.length > 0 ? (
                          autoAnalysis.matchedKeywords.map(kw => (
                            <span key={kw} className="px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-700 font-mono text-[11px] font-medium">
                              #{kw}
                            </span>
                          ))
                        ) : (
                          <span className="text-neutral-400 italic">General national coverage</span>
                        )}
                      </div>
                    </div>

                    <div>
                      <span className="font-bold text-neutral-700 block mb-1">Generated SEO URL Permalink:</span>
                      <code className="block p-2 rounded-lg bg-neutral-50 border border-neutral-200 text-neutral-600 font-mono text-[11px] truncate">
                        https://hangoutgh.com/article/{autoAnalysis.suggestedSlug}
                      </code>
                    </div>

                    <div>
                      <span className="font-bold text-neutral-700 block mb-1.5">Selected Editorial Photo:</span>
                      <div className="h-28 rounded-xl overflow-hidden relative border border-neutral-200">
                        <img 
                          src={autoMediaUrl || autoAnalysis.suggestedHeroImage} 
                          alt="Category Media" 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-1 right-2 text-[10px] font-mono bg-black/70 text-white px-1.5 py-0.5 rounded">
                          {autoAnalysis.categoryName}
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-500">
                      <span>Word Count: <strong>{autoAnalysis.wordCount} words</strong></span>
                      <span>Read Time: <strong>{autoAnalysis.estimatedReadTime}</strong></span>
                    </div>
                  </div>
                ) : (
                  <div className="py-12 text-center space-y-2">
                    <HelpCircle className="w-8 h-8 text-neutral-300 mx-auto" />
                    <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                      Enter your headline or copy on the left and click <strong>"Run Category Analysis"</strong> to inspect automated routing before posting.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 2. GUTENBERG CLASSIC CONTENT EDITOR (ALL 11 FIELDS + MEDIA UPLOAD) */}
      {/* ------------------------------------------------------------- */}
      {activeSubTab === 'editor' && (
        <form onSubmit={handleManualPublish} className="space-y-6">
          {/* Active Editing Banner */}
          {editingArticleId && (
            <div className="p-4 rounded-2xl bg-amber-500/10 border-2 border-amber-500/40 text-neutral-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fadeIn">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-amber-500 text-neutral-950 shrink-0">
                  <Edit3 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-amber-950 uppercase tracking-wider">
                    Editing Mode Active
                  </h4>
                  <p className="text-xs text-neutral-700">
                    Modifying article: <strong className="font-semibold text-neutral-900">"{manualTitle || 'Untitled'}"</strong>. Changes sync directly with the website &amp; Editorial Queue.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCancelEditing}
                className="px-3 py-1.5 rounded-xl bg-neutral-200 hover:bg-neutral-300 text-neutral-800 text-xs font-bold transition-colors shrink-0"
              >
                Cancel &amp; New Post
              </button>
            </div>
          )}

          {/* Validation / Upload Error Alert */}
          {uploadError && (
            <div className="p-4 rounded-2xl bg-red-50 border border-red-300 text-red-900 flex items-center justify-between gap-3 text-xs font-semibold animate-fadeIn">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{uploadError}</span>
              </div>
              <button type="button" onClick={() => setUploadError(null)} className="text-red-700 hover:text-red-950">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Published / Saved Toast */}
          {publishedSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-950 text-white border border-emerald-500/50 flex flex-wrap items-center justify-between gap-3 animate-fadeIn">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-xs font-semibold">
                  Article "{publishedSuccess.article.title}" {publishedSuccess.statusLabel}!
                </span>
              </div>
              <div className="flex items-center gap-3">
                {publishedSuccess.article.publishingStatus === 'published' && (
                  <button
                    type="button"
                    onClick={() => onNavigateToArticle(publishedSuccess.article.slug)}
                    className="flex items-center gap-1 text-xs font-bold text-emerald-300 hover:text-white"
                  >
                    <span>View Live</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setPublishedSuccess(null)}
                  className="text-neutral-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Editor Column */}
            <div className="lg:col-span-8 space-y-6">
              {/* 1. Headline, Subtitle & 3. Short Description / Excerpt */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200 shadow-sm space-y-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-500 mb-1">
                    1. Article Headline <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={manualTitle}
                    onChange={(e) => setManualTitle(e.target.value)}
                    placeholder="Enter compelling Hangout GH headline..."
                    className="w-full text-xl sm:text-2xl font-black font-display text-neutral-900 placeholder-neutral-400 border-b border-neutral-200 pb-3 focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-500 mb-1">
                    Subtitle / Teaser Dek (Optional)
                  </label>
                  <input
                    type="text"
                    value={manualSubtitle}
                    onChange={(e) => setManualSubtitle(e.target.value)}
                    placeholder="Add secondary deck or editorial angle..."
                    className="w-full text-sm text-neutral-700 placeholder-neutral-400 border-b border-neutral-100 pb-2 focus:outline-none focus:border-neutral-400"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-500 mb-1">
                    3. Short Description / Excerpt
                  </label>
                  <textarea
                    rows={2}
                    value={manualExcerpt}
                    onChange={(e) => setManualExcerpt(e.target.value)}
                    placeholder="2-sentence summary displayed on article cards, social shares, and search snippets..."
                    className="w-full p-3 rounded-xl border border-neutral-200 bg-neutral-50/70 focus:bg-white text-xs text-neutral-800 focus:outline-none focus:border-orange-500 resize-none"
                  />
                </div>
              </div>

              {/* 5, 6, 7, 8, 9: COMPLETE MEDIA UPLOAD SYSTEM */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200 shadow-sm space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-neutral-100 gap-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-orange-50 text-orange-600">
                      <ImageIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-neutral-900">
                        Media Uploads &amp; WordPress Media Library
                      </h4>
                      <p className="text-xs text-neutral-500">
                        Drag &amp; drop featured photos, multi-image galleries, and MP4/WebM videos directly to server storage
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowMediaPicker('featured')}
                    className="px-3 py-1.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold flex items-center gap-1.5 transition-colors self-start sm:self-auto"
                  >
                    <FolderOpen className="w-3.5 h-3.5 text-orange-600" />
                    <span>Media Library ({mediaLibrary.length})</span>
                  </button>
                </div>

                {/* 5. FEATURED IMAGE UPLOAD */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-neutral-800">
                      5. Featured Image Upload (JPG, JPEG, PNG, WEBP, GIF)
                    </label>
                    {imageUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          setImageUrl('');
                          setFeaturedMediaId(null);
                        }}
                        className="text-[11px] font-bold text-red-600 hover:underline flex items-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Remove Featured Image</span>
                      </button>
                    )}
                  </div>

                  {/* Drag & Drop Dropzone */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setFeaturedDragActive(true);
                    }}
                    onDragLeave={() => setFeaturedDragActive(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setFeaturedDragActive(false);
                      handleUploadFeaturedImage(e.dataTransfer.files);
                    }}
                    className={`rounded-2xl border-2 border-dashed p-5 text-center transition-all ${
                      featuredDragActive
                        ? 'border-[#FF5A1F] bg-orange-50'
                        : 'border-neutral-300 bg-neutral-50/70 hover:border-neutral-400'
                    }`}
                  >
                    <input
                      ref={featuredFileRef}
                      type="file"
                      accept={ALLOWED_IMAGE_ACCEPT}
                      className="hidden"
                      onChange={(e) => handleUploadFeaturedImage(e.target.files)}
                    />
                    <div className="flex flex-col items-center gap-2">
                      <Upload className="w-6 h-6 text-[#FF5A1F]" />
                      <p className="text-xs font-semibold text-neutral-700">
                        Drag &amp; drop featured image here, or{' '}
                        <button
                          type="button"
                          onClick={() => featuredFileRef.current?.click()}
                          className="text-[#FF5A1F] font-bold underline hover:text-orange-700"
                        >
                          Browse Files
                        </button>
                      </p>
                      <span className="text-[11px] text-neutral-400">
                        Supports JPG, JPEG, PNG, WEBP, GIF up to 15MB
                      </span>
                    </div>

                    {featuredProgress !== null && (
                      <div className="mt-3 max-w-xs mx-auto space-y-1">
                        <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#FF5A1F] transition-all duration-200"
                            style={{ width: `${featuredProgress}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-mono text-neutral-600">Uploading {featuredProgress}%...</span>
                      </div>
                    )}
                  </div>

                  {/* Featured URL fallback + Alt Text & Caption */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-neutral-600 mb-1">
                        Featured Image URL / Path
                      </label>
                      <input
                        type="text"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        placeholder="/uploads/... or https://..."
                        className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs font-mono text-neutral-800 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-neutral-600 mb-1">
                        9. Image Alt Text (SEO &amp; Accessibility)
                      </label>
                      <input
                        type="text"
                        value={imageAlt}
                        onChange={(e) => setImageAlt(e.target.value)}
                        placeholder="Describe what appears in the featured image..."
                        className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs text-neutral-800 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-neutral-600 mb-1">
                      Image Caption &amp; Photo Attribution
                    </label>
                    <input
                      type="text"
                      value={imageCaption}
                      onChange={(e) => setImageCaption(e.target.value)}
                      placeholder="e.g. Contemporary art installation in Jamestown, Accra. Photography by Hangout GH."
                      className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs text-neutral-800 focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  {/* Live Featured Preview */}
                  {imageUrl && (
                    <div className="h-44 sm:h-52 rounded-2xl overflow-hidden border border-neutral-200 relative group">
                      <img src={imageUrl} alt={imageAlt || 'Featured preview'} className="w-full h-full object-cover" />
                      <div className="absolute top-2 right-2 flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => featuredFileRef.current?.click()}
                          className="px-2.5 py-1 rounded-lg bg-black/75 text-white text-[11px] font-bold hover:bg-black"
                        >
                          Replace
                        </button>
                      </div>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3">
                        <span className="text-white text-xs font-medium truncate block">{imageCaption || imageAlt || imageUrl}</span>
                      </div>
                    </div>
                  )}

                  {/* Quick Preset Photos */}
                  <div>
                    <span className="text-[11px] font-bold text-neutral-500 block mb-1.5">
                      Quick Preset Editorial Photos:
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {PRESET_IMAGES.map((preset, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setImageUrl(preset.url);
                            setFeaturedMediaId(null);
                            setImageAlt(preset.label);
                            setImageCaption(`${preset.label}. Photography by Hangout GH.`);
                          }}
                          className={`p-2 rounded-xl border text-left flex items-center gap-2 transition-all ${
                            imageUrl === preset.url
                              ? 'border-orange-500 bg-orange-50/50'
                              : 'border-neutral-200 hover:border-neutral-300 bg-neutral-50'
                          }`}
                        >
                          <img src={preset.url} alt={preset.label} className="w-8 h-8 rounded-lg object-cover shrink-0" />
                          <span className="text-[11px] font-semibold text-neutral-800 truncate block">
                            {preset.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 6. ADDITIONAL IMAGES UPLOAD (MULTI-IMAGE GALLERY) */}
                <div className="space-y-3 pt-5 border-t border-neutral-100">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-neutral-800">
                      6. Additional Images Upload (Supporting Article Gallery)
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowMediaPicker('additional')}
                      className="text-[11px] font-bold text-orange-600 hover:underline"
                    >
                      + Pick from Media Library
                    </button>
                  </div>

                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setGalleryDragActive(true);
                    }}
                    onDragLeave={() => setGalleryDragActive(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setGalleryDragActive(false);
                      handleUploadAdditionalImages(e.dataTransfer.files);
                    }}
                    className={`rounded-2xl border-2 border-dashed p-4 text-center transition-all ${
                      galleryDragActive
                        ? 'border-[#FF5A1F] bg-orange-50'
                        : 'border-neutral-300 bg-neutral-50/60 hover:border-neutral-400'
                    }`}
                  >
                    <input
                      ref={galleryFileRef}
                      type="file"
                      multiple
                      accept={ALLOWED_IMAGE_ACCEPT}
                      className="hidden"
                      onChange={(e) => handleUploadAdditionalImages(e.target.files)}
                    />
                    <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-neutral-700">
                      <Plus className="w-4 h-4 text-[#FF5A1F]" />
                      <span>Drop multiple images here or</span>
                      <button
                        type="button"
                        onClick={() => galleryFileRef.current?.click()}
                        className="px-3 py-1 rounded-lg bg-white border border-neutral-300 font-bold hover:border-orange-500 text-neutral-900"
                      >
                        Browse Additional Images
                      </button>
                    </div>
                    {galleryProgress !== null && (
                      <div className="mt-2.5 max-w-xs mx-auto space-y-1">
                        <div className="w-full h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                          <div className="h-full bg-[#FF5A1F] transition-all" style={{ width: `${galleryProgress}%` }} />
                        </div>
                        <span className="text-[10px] font-mono text-neutral-500">Uploading gallery images {galleryProgress}%...</span>
                      </div>
                    )}
                  </div>

                  {additionalImages.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {additionalImages.map((img, idx) => (
                        <div key={`${img.url}-${idx}`} className="rounded-xl border border-neutral-200 overflow-hidden bg-neutral-50">
                          <div className="relative h-28">
                            <img src={img.url} alt={img.alt || `Supporting ${idx + 1}`} className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={() => setAdditionalImages(prev => prev.filter((_, i) => i !== idx))}
                              className="absolute top-1.5 right-1.5 p-1 rounded-full bg-black/75 text-white hover:bg-red-600"
                              title="Remove image"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                          <div className="p-2 space-y-1.5">
                            <input
                              type="text"
                              value={img.alt || ''}
                              onChange={(e) => {
                                const val = e.target.value;
                                setAdditionalImages(prev => prev.map((it, i) => (i === idx ? { ...it, alt: val } : it)));
                              }}
                              placeholder="Alt text..."
                              className="w-full p-1 text-[10px] rounded border border-neutral-200 bg-white"
                            />
                            <button
                              type="button"
                              onClick={() => handlePromoteGalleryToFeatured(idx)}
                              className="w-full py-1 rounded bg-orange-50 hover:bg-orange-100 text-orange-700 text-[10px] font-bold flex items-center justify-center gap-1"
                            >
                              <Star className="w-2.5 h-2.5" />
                              <span>Set as Featured</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 7 & 8. VIDEO UPLOAD & VIDEO URL */}
                <div className="space-y-4 pt-5 border-t border-neutral-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-neutral-900 font-bold text-xs">
                      <Film className="w-4 h-4 text-orange-600" />
                      <span>7. Video Upload &amp; 8. Video URL Embed (MP4 / WebM / MOV / YouTube / Vimeo)</span>
                    </div>
                    {videoUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          setVideoUrl('');
                          setVideoMediaId(null);
                        }}
                        className="text-[11px] font-bold text-red-600 hover:underline flex items-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Remove Video</span>
                      </button>
                    )}
                  </div>

                  {/* Drag & Drop Video Upload */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setVideoDragActive(true);
                    }}
                    onDragLeave={() => setVideoDragActive(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setVideoDragActive(false);
                      handleUploadVideoFile(e.dataTransfer.files);
                    }}
                    className={`rounded-2xl border-2 border-dashed p-4 text-center transition-all ${
                      videoDragActive
                        ? 'border-[#FF5A1F] bg-orange-50'
                        : 'border-neutral-300 bg-neutral-50/60 hover:border-neutral-400'
                    }`}
                  >
                    <input
                      ref={videoFileRef}
                      type="file"
                      accept={ALLOWED_VIDEO_ACCEPT}
                      className="hidden"
                      onChange={(e) => handleUploadVideoFile(e.target.files)}
                    />
                    <div className="flex flex-col items-center gap-1.5">
                      <Video className="w-5 h-5 text-[#FF5A1F]" />
                      <p className="text-xs font-semibold text-neutral-700">
                        Drag &amp; drop an MP4/WebM/MOV video file here, or{' '}
                        <button
                          type="button"
                          onClick={() => videoFileRef.current?.click()}
                          className="text-[#FF5A1F] font-bold underline"
                        >
                          Browse Video File
                        </button>
                      </p>
                      <span className="text-[10px] text-neutral-400">Supports MP4, WEBM, MOV, OGG up to 150MB</span>
                    </div>
                    {videoProgress !== null && (
                      <div className="mt-2.5 max-w-xs mx-auto space-y-1">
                        <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden">
                          <div className="h-full bg-[#FF5A1F] transition-all" style={{ width: `${videoProgress}%` }} />
                        </div>
                        <span className="text-[10px] font-mono text-neutral-600">Uploading video {videoProgress}%...</span>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                        8. Video URL (YouTube, Vimeo, or Uploaded MP4 Path)
                      </label>
                      <input
                        type="text"
                        value={videoUrl}
                        onChange={(e) => setVideoUrl(e.target.value)}
                        placeholder="https://www.youtube.com/watch?v=... or /uploads/video.mp4"
                        className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs font-mono text-neutral-800 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                        Video Duration
                      </label>
                      <input
                        type="text"
                        value={videoDuration}
                        onChange={(e) => setVideoDuration(e.target.value)}
                        placeholder="08:45"
                        className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs font-mono text-neutral-800 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  {/* Live Video Preview */}
                  {videoUrl && (() => {
                    const cleanVid = videoUrl.trim();
                    const isDirectFile = cleanVid.startsWith('/uploads/') || /\.(mp4|webm|mov|m4v|ogg)(\?|$)/i.test(cleanVid);
                    const ytMatch = cleanVid.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/);
                    const vimeoMatch = cleanVid.match(/vimeo\.com\/(?:video\/)?(\d+)/);
                    const embedUrl = ytMatch?.[1]
                      ? `https://www.youtube.com/embed/${ytMatch[1]}`
                      : vimeoMatch?.[1]
                        ? `https://player.vimeo.com/video/${vimeoMatch[1]}`
                        : null;

                    return (
                      <div className="rounded-2xl overflow-hidden border border-neutral-200 bg-black">
                        {isDirectFile ? (
                          <video controls className="w-full max-h-64 bg-black">
                            <source src={cleanVid} />
                          </video>
                        ) : embedUrl ? (
                          <div className="aspect-video w-full">
                            <iframe src={embedUrl} title="Video Preview" className="w-full h-full" allowFullScreen />
                          </div>
                        ) : (
                          <div className="p-3 bg-neutral-900 text-white flex items-center gap-3">
                            <div className="p-2 rounded-xl bg-orange-600">
                              <Play className="w-4 h-4 fill-white" />
                            </div>
                            <span className="text-xs font-mono truncate">{cleanVid}</span>
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
              </div>

              {/* 2. Article Content (Rich-Text / Markdown Editor) */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200 shadow-sm space-y-3">
                <div className="flex flex-wrap items-center justify-between pb-3 border-b border-neutral-100 gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                    2. Article Content <span className="text-red-500">*</span>
                  </span>

                  <div className="flex items-center gap-1 bg-neutral-100 p-1 rounded-xl text-xs">
                    <button type="button" onClick={() => handleInsertTag('## ')} className="px-2 py-1 hover:bg-white rounded text-neutral-700 font-bold" title="Insert H2 Heading">H2</button>
                    <button type="button" onClick={() => handleInsertTag('### ')} className="px-2 py-1 hover:bg-white rounded text-neutral-700 font-bold" title="Insert H3 Subheading">H3</button>
                    <button type="button" onClick={() => handleInsertTag('**', '**')} className="px-2 py-1 hover:bg-white rounded text-neutral-700 font-bold" title="Bold">B</button>
                    <button type="button" onClick={() => handleInsertTag('*', '*')} className="px-2 py-1 hover:bg-white rounded text-neutral-700 italic font-serif" title="Italic">I</button>
                    <button type="button" onClick={() => handleInsertTag('> ')} className="px-2 py-1 hover:bg-white rounded text-neutral-700 font-mono" title="Quote">"</button>
                    <button type="button" onClick={() => handleInsertTag('- ')} className="px-2 py-1 hover:bg-white rounded text-neutral-700" title="Bullet List">•</button>
                  </div>
                </div>

                <textarea
                  required
                  rows={14}
                  value={manualContent}
                  onChange={(e) => setManualContent(e.target.value)}
                  placeholder="Write full story content in standard journalistic formatting..."
                  className="w-full p-4 rounded-2xl border border-neutral-200 bg-neutral-50/50 focus:bg-white focus:outline-none focus:border-orange-500 text-xs text-neutral-800 leading-relaxed font-sans resize-y"
                ></textarea>

                <div className="flex items-center justify-between text-[11px] text-neutral-500 pt-1">
                  <span>Words: <strong>{manualContent.split(/\s+/).filter(Boolean).length}</strong></span>
                  <span>Est. Read Time: <strong>{Math.max(1, Math.round(manualContent.split(/\s+/).filter(Boolean).length / 180))} min</strong></span>
                </div>
              </div>
            </div>

            {/* Publishing Settings Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              {/* 11. PUBLISHING STATUS */}
              <div className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-sm space-y-4">
                <div>
                  <h4 className="font-bold text-sm text-neutral-900 font-display">
                    11. Publishing Status
                  </h4>
                  <p className="text-xs text-neutral-500">
                    Choose immediate live publication, Editorial Queue review, Draft, or Schedule
                  </p>
                </div>

                <select
                  value={publishingStatus}
                  onChange={(e) => setPublishingStatus(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs font-bold bg-neutral-50 focus:outline-none focus:border-orange-500"
                >
                  <option value="published">Published (Live Immediately)</option>
                  <option value="pending_review">Pending Review (Editorial Queue)</option>
                  <option value="draft">Draft (Save Without Publishing)</option>
                  <option value="scheduled">Scheduled (Publish at Date/Time)</option>
                </select>

                {publishingStatus === 'scheduled' && (
                  <div className="space-y-1 pt-1">
                    <label className="text-[11px] font-bold text-neutral-700 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-orange-600" />
                      <span>Schedule Date &amp; Time</span>
                    </label>
                    <input
                      type="datetime-local"
                      required
                      value={scheduledAt}
                      onChange={(e) => setScheduledAt(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs bg-neutral-50 focus:outline-none focus:border-orange-500"
                    />
                  </div>
                )}
              </div>

              {/* 4. CATEGORY SELECTOR */}
              <div className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-sm space-y-4">
                <div>
                  <h4 className="font-bold text-sm text-neutral-900 font-display">
                    4. Editorial Category <span className="text-red-500">*</span>
                  </h4>
                  <p className="text-xs text-neutral-500">
                    Choose from all newsroom categories
                  </p>
                </div>

                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {CATEGORIES.map(cat => (
                    <label
                      key={cat.slug}
                      className={`flex items-start gap-3 p-2.5 rounded-xl border cursor-pointer transition-all ${
                        selectedCategory === cat.slug
                          ? 'border-orange-500 bg-orange-50/60 shadow-xs'
                          : 'border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="article_category"
                        value={cat.slug}
                        checked={selectedCategory === cat.slug}
                        onChange={() => setSelectedCategory(cat.slug)}
                        className="mt-1 accent-orange-600"
                      />
                      <div className="overflow-hidden">
                        <span className="font-bold text-xs text-neutral-900 block truncate">
                          {cat.name}
                        </span>
                        <span className="text-[10px] text-neutral-500 line-clamp-1">
                          {cat.description}
                        </span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* 10. AUTHOR / EDITORIAL PERSONALITY & TAGS */}
              <div className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-sm space-y-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-800 mb-1">
                    10. Author / Editorial Personality
                  </label>
                  <select
                    value={selectedAuthor}
                    onChange={(e) => setSelectedAuthor(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-orange-500 bg-neutral-50"
                  >
                    {AUTHORS.map(a => (
                      <option key={a.id} value={a.id}>
                        {a.name} ({a.role})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-800 mb-1">
                    Tags (Comma Separated)
                  </label>
                  <input
                    type="text"
                    value={customTags}
                    onChange={(e) => setCustomTags(e.target.value)}
                    placeholder="Accra, Politics, Election"
                    className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              {/* Editorial Placements */}
              <div className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-sm space-y-3">
                <h4 className="font-bold text-xs uppercase tracking-wider text-neutral-700">
                  Placement &amp; Broadcast Flags
                </h4>

                <label className="flex items-center gap-2.5 text-xs text-neutral-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFeaturedLead}
                    onChange={(e) => setIsFeaturedLead(e.target.checked)}
                    className="rounded accent-orange-600"
                  />
                  <span>Feature as Homepage Hero Lead Story</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-neutral-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isBreaking}
                    onChange={(e) => setIsBreaking(e.target.checked)}
                    className="rounded accent-orange-600"
                  />
                  <span>Push to Breaking News Alert Ticker</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-neutral-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isStoryMode}
                    onChange={(e) => setIsStoryMode(e.target.checked)}
                    className="rounded accent-orange-600"
                  />
                  <span>Enable Hangout Visual Story Mode</span>
                </label>
              </div>

              {/* Submit Button */}
              {editingArticleId ? (
                <div className="space-y-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-neutral-950 font-black text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <Edit3 className="w-4 h-4" />
                    <span>{isSubmitting ? 'Saving...' : 'Update & Save Article'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCancelEditing}
                    className="w-full py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-bold text-xs transition-colors"
                  >
                    Cancel Editing
                  </button>
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-2xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <PenTool className="w-4 h-4" />
                  <span>
                    {isSubmitting
                      ? 'Saving Article...'
                      : publishingStatus === 'published'
                        ? 'Publish to Live Site'
                        : publishingStatus === 'pending_review'
                          ? 'Submit for Editorial Review'
                          : publishingStatus === 'scheduled'
                            ? 'Schedule Article'
                            : 'Save as Draft'}
                  </span>
                </button>
              )}
            </div>
          </div>
        </form>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 3. PUBLISHED LIVE ARTICLES ROSTER                             */}
      {/* ------------------------------------------------------------- */}
      {activeSubTab === 'roster' && (
        <div className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-100">
            <div>
              <h3 className="text-lg font-bold text-neutral-900 font-display">
                All Published Content ({articles.length})
              </h3>
              <p className="text-xs text-neutral-500">
                Live articles currently served on the digital front page and category hubs
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, author, category..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-neutral-200 focus:outline-none focus:border-orange-500 bg-neutral-50"
              />
            </div>
          </div>

          <div className="divide-y divide-neutral-100">
            {filteredArticles.map(article => (
              <div key={article.id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-neutral-50/70 p-3 rounded-2xl transition-colors">
                <div className="flex items-start gap-4">
                  <img
                    src={article.heroImage}
                    alt={article.imageAlt || article.title}
                    className="w-20 h-16 rounded-xl object-cover shrink-0 border border-neutral-200"
                  />
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-orange-100 text-orange-800">
                        {article.categoryName}
                      </span>
                      {article.videoUrl && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-neutral-900 text-white">
                          Video Attached
                        </span>
                      )}
                      {article.additionalImages && article.additionalImages.length > 0 && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                          +{article.additionalImages.length} Photos
                        </span>
                      )}
                      <span className="text-[11px] text-neutral-400 font-mono">
                        {new Date(article.publishedAt).toLocaleDateString()}
                      </span>
                    </div>

                    <h4 className="font-bold text-sm text-neutral-900 line-clamp-1">
                      {article.title}
                    </h4>

                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                      <span>By {article.author.name}</span>
                      <span>·</span>
                      <span>{article.readTime}</span>
                      <span>·</span>
                      <span>{article.viewsCount || 140} reads</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                  <button
                    onClick={() => handleStartEditing(article)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-700 text-xs font-semibold transition-colors border border-orange-200"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-orange-600" />
                    <span>Edit</span>
                  </button>

                  <button
                    onClick={() => onNavigateToArticle(article.slug)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-semibold transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Live</span>
                  </button>

                  <button
                    onClick={() => handleDeleteArticle(article.id)}
                    className="p-2 rounded-xl text-neutral-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                    title="Delete Article"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* WORDPRESS MEDIA LIBRARY MODAL */}
      {showMediaPicker && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-neutral-900">WordPress Media Library</h3>
                <p className="text-xs text-neutral-500">Select an uploaded image or video asset, or remove unused files</p>
              </div>
              <button type="button" onClick={() => setShowMediaPicker(null)} className="text-neutral-400 hover:text-neutral-800">
                <X className="w-5 h-5" />
              </button>
            </div>

            {mediaLibrary.length === 0 ? (
              <div className="py-12 text-center text-xs text-neutral-500">
                No uploaded files in the WordPress Media Library yet. Use the drag-and-drop uploader in the editor to add assets.
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {mediaLibrary.map(item => (
                  <div key={item.id} className="rounded-xl border border-neutral-200 overflow-hidden bg-neutral-50 flex flex-col">
                    <div className="h-32 bg-neutral-900 relative flex items-center justify-center">
                      {item.mediaType === 'video' ? (
                        <video src={item.url} className="w-full h-full object-cover" />
                      ) : (
                        <img src={item.url} alt={item.altText || item.originalName} className="w-full h-full object-cover" />
                      )}
                      <button
                        type="button"
                        onClick={async () => {
                          if (await deleteMediaLibraryItem(item.id)) {
                            setMediaLibrary(prev => prev.filter(m => m.id !== item.id));
                          }
                        }}
                        className="absolute top-1.5 right-1.5 p-1 rounded-full bg-black/75 text-white hover:bg-red-600"
                        title="Delete permanently"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="p-2.5 text-[11px] space-y-2 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="font-bold text-neutral-800 truncate">{item.originalName}</p>
                        <span className="text-[10px] text-neutral-400">{(item.sizeBytes / 1024).toFixed(0)} KB · {item.mediaType}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (item.mediaType === 'video') {
                            setVideoUrl(item.url);
                            setVideoMediaId(item.id);
                          } else if (showMediaPicker === 'additional') {
                            setAdditionalImages(prev => [
                              ...prev,
                              { url: item.url, alt: item.altText || item.originalName, caption: item.caption || '', mediaId: item.id }
                            ]);
                          } else {
                            setImageUrl(item.url);
                            setFeaturedMediaId(item.id);
                            if (item.altText) setImageAlt(item.altText);
                          }
                          setShowMediaPicker(null);
                        }}
                        className="w-full py-1.5 rounded-lg bg-neutral-900 hover:bg-black text-white font-bold text-[10px]"
                      >
                        Insert Into Article
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
