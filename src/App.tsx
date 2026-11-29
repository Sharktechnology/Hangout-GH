import React, { useState, useEffect } from 'react';
import { 
  ViewType, 
  Article, 
  VideoPost, 
  PodcastEpisode, 
  SiteSettings 
} from './types';
import { 
  ARTICLES, 
  VIDEOS, 
  PODCASTS, 
  LIVE_BROADCAST, 
  DEFAULT_SETTINGS 
} from './data/mockData';
import { getSavedSettings } from './services/storageService';
import { getLiveArticles } from './services/contentService';
import { fetchLiveArticlesFromServer } from './services/newsroomService';

// Layout Components
import { Header } from './components/layout/Header';
import { BreakingNewsBanner } from './components/layout/BreakingNewsBanner';
import { Footer } from './components/layout/Footer';
import { AudioPlayerBar } from './components/layout/AudioPlayerBar';
import { VideoPlayerModal } from './components/layout/VideoPlayerModal';
import { SearchModal } from './components/layout/SearchModal';

// Views
import { HomepageView } from './components/views/HomepageView';
import { ArticleView } from './components/views/ArticleView';
import { StoryModeView } from './components/views/StoryModeView';
import { VideoHubView } from './components/views/VideoHubView';
import { VideoSingleView } from './components/views/VideoSingleView';
import { PodcastHubView } from './components/views/PodcastHubView';
import { PodcastSingleView } from './components/views/PodcastSingleView';
import { LiveNowView } from './components/views/LiveNowView';
import { LiveCoverageView } from './components/views/LiveCoverageView';
import { CategoryArchiveView } from './components/views/CategoryArchiveView';
import { DiscoverView } from './components/views/DiscoverView';
import { PhotoEssayView } from './components/views/PhotoEssayView';
import { NewsletterLandingView } from './components/views/NewsletterLandingView';
import { AuthorProfileView } from './components/views/AuthorProfileView';
import { TopicHubView } from './components/views/TopicHubView';
import { 
  AboutView, 
  ContactView, 
  EditorialStandardsView, 
  PrivacyPolicyView, 
  TermsOfUseView, 
  NotFoundView 
} from './components/views/StaticPagesView';
import { WpAdminDrawer } from './components/views/WpAdminDrawer';
import { WpExporterView } from './components/views/WpExporterView';
import { CinematicLogoIntro } from './components/media/CinematicLogoIntro';
import { StoreHubView } from './components/views/StoreHubView';
import { JewelryLandingView } from './components/views/JewelryLandingView';
import { ProductSingleView } from './components/views/ProductSingleView';
import { CheckoutView } from './components/views/CheckoutView';
import { OrderConfirmationView } from './components/views/OrderConfirmationView';
import { DashboardView } from './components/views/DashboardView';
import { StaffLoginModal } from './components/auth/StaffLoginModal';
import { WordPressAdminBar } from './components/admin/WordPressAdminBar';
import { FrontEndQuickEditModal } from './components/admin/FrontEndQuickEditModal';
import { CartDrawer } from './components/store/CartDrawer';
import { 
  getCart, 
  addToCart, 
  updateCartQuantity, 
  removeFromCart, 
  clearCart, 
  getStoreProducts, 
  createCustomerOrder, 
  getCustomerOrders 
} from './services/storageService';
import { CartItem, CustomerOrder, StoreProduct } from './types/store';
import { fetchBackendStoreProducts } from './services/storeAttributesService';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string>('accra-cultural-capital-story-mode');
  const [selectedVideoSlug, setSelectedVideoSlug] = useState<string>('inside-accra-sound-labs');
  const [selectedPodcastSlug, setSelectedPodcastSlug] = useState<string>('the-hangout-brief-ep-42');
  const [selectedCategory, setSelectedCategory] = useState<string>('ghana-news');
  const [selectedTopicTag, setSelectedTopicTag] = useState<string>('Accra');
  const [selectedAuthorId, setSelectedAuthorId] = useState<string>('ama-agyeman');
  const [selectedProductSlug, setSelectedProductSlug] = useState<string>('hangout-gh-signature-tshirt-black');

  const [settings, setSettings] = useState<SiteSettings>(getSavedSettings());
  const [currentTrack, setCurrentTrack] = useState<PodcastEpisode | null>(null);
  const [modalVideo, setModalVideo] = useState<VideoPost | null>(null);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [adminDrawerOpen, setAdminDrawerOpen] = useState(false);
  const [adminInitialTab, setAdminInitialTab] = useState<'general' | 'social' | 'breaking' | 'modules' | 'ads' | 'subscribers' | 'storage' | 'security'>('general');
  const [logoIntroOpen, setLogoIntroOpen] = useState(false);
  
  // Store & E-Commerce State
  const [cart, setCart] = useState<CartItem[]>(getCart());
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<CustomerOrder | null>(null);
  const [storeProducts, setStoreProducts] = useState<StoreProduct[]>(getStoreProducts());

  // Live Content & Articles State
  const [liveArticles, setLiveArticles] = useState<Article[]>(getLiveArticles());

  // Staff & Private Dashboard Access State
  const [isStaffAuthenticated, setIsStaffAuthenticated] = useState<boolean>(() => {
    try {
      return localStorage.getItem('hangout_staff_authenticated') === 'true';
    } catch {
      return false;
    }
  });
  const [staffLoginOpen, setStaffLoginOpen] = useState(false);

  // Front-End Quick Editing State for Authenticated Admin
  const [quickEditArticle, setQuickEditArticle] = useState<Article | null>(null);
  const [quickEditOpen, setQuickEditOpen] = useState(false);

  const handleOpenQuickEdit = (art?: Article) => {
    setQuickEditArticle(art || currentArticle);
    setQuickEditOpen(true);
  };

  const handleStaffAuthenticated = (email: string) => {
    setIsStaffAuthenticated(true);
    try {
      localStorage.setItem('hangout_staff_authenticated', 'true');
      localStorage.setItem('hangout_staff_email', email);
    } catch {}
    setCurrentView('dashboard');
  };

  const handleStaffSignOut = () => {
    setIsStaffAuthenticated(false);
    try {
      localStorage.removeItem('hangout_staff_authenticated');
      localStorage.removeItem('hangout_staff_email');
    } catch {}
    setCurrentView('home');
  };

  const openAdminToTab = (tab: 'general' | 'social' | 'breaking' | 'modules' | 'ads' | 'subscribers' | 'storage' | 'security') => {
    setAdminInitialTab(tab);
    setAdminDrawerOpen(true);
  };

  // Global keyboard shortcuts (Search + Staff Access) & Live Data Listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // '/' to open search
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        setSearchModalOpen(true);
      }

      // Ctrl+Shift+D or Cmd+Shift+D to toggle Staff CMS Dashboard
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'D' || e.key === 'd')) {
        e.preventDefault();
        if (isStaffAuthenticated) {
          setCurrentView(prev => prev === 'dashboard' ? 'home' : 'dashboard');
        } else {
          setStaffLoginOpen(true);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // Sync cart changes across components
    const handleCartUpdate = (e: Event) => {
      const custom = e as CustomEvent;
      if (custom.detail) {
        setCart(custom.detail);
      }
    };
    window.addEventListener('hangout_cart_updated', handleCartUpdate);

    // Initial sync with backend server articles (AI published + manual)
    fetchLiveArticlesFromServer().then(serverArts => {
      if (serverArts && serverArts.length > 0) {
        setLiveArticles(serverArts);
      }
    });

    // Initial sync with backend store products database
    fetchBackendStoreProducts()
      .then(serverProds => {
        if (serverProds && serverProds.length > 0) {
          setStoreProducts(serverProds);
        }
      })
      .catch(() => {});

    // Sync live published articles across components
    const handleArticlesUpdate = (e: Event) => {
      const custom = e as CustomEvent;
      if (custom.detail) {
        setLiveArticles(custom.detail);
      }
    };
    window.addEventListener('hangout_articles_updated', handleArticlesUpdate);

    // Sync newly published AI newsroom articles instantly
    const handleArticlePublished = (e: Event) => {
      const custom = e as CustomEvent;
      if (custom.detail) {
        setLiveArticles(prev => [custom.detail, ...prev.filter(a => a.id !== custom.detail.id && a.slug !== custom.detail.slug)]);
      }
    };
    window.addEventListener('hangout_article_published', handleArticlePublished);

    // Sync demo import theme settings updates instantly
    const handleSettingsUpdated = (e: Event) => {
      const custom = e as CustomEvent;
      if (custom.detail) {
        setSettings(custom.detail);
      }
    };
    window.addEventListener('hangout_settings_updated', handleSettingsUpdated);

    // Sync demo import store products updates instantly
    const handleStoreUpdated = (e: Event) => {
      const custom = e as CustomEvent;
      if (custom.detail) {
        setStoreProducts(custom.detail);
      }
    };
    window.addEventListener('hangout_store_updated', handleStoreUpdated);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('hangout_cart_updated', handleCartUpdate);
      window.removeEventListener('hangout_articles_updated', handleArticlesUpdate);
      window.removeEventListener('hangout_article_published', handleArticlePublished);
      window.removeEventListener('hangout_settings_updated', handleSettingsUpdated);
      window.removeEventListener('hangout_store_updated', handleStoreUpdated);
    };
  }, [isStaffAuthenticated]);

  const navigateTo = (view: ViewType, param?: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Restrict private dashboard from public view
    if (view === 'dashboard' && !isStaffAuthenticated) {
      setStaffLoginOpen(true);
      return;
    }

    setCurrentView(view);

    if (view === 'category' && param) {
      setSelectedCategory(param);
    } else if (view === 'article' && param) {
      setSelectedArticleSlug(param);
    } else if (view === 'story-mode' && param) {
      setSelectedArticleSlug(param);
    } else if (view === 'video-single' && param) {
      setSelectedVideoSlug(param);
    } else if (view === 'podcast-single' && param) {
      setSelectedPodcastSlug(param);
    } else if (view === 'topic-hub' && param) {
      setSelectedTopicTag(param);
    } else if (view === 'author' && param) {
      setSelectedAuthorId(param);
    } else if (view === 'product-single' && param) {
      setSelectedProductSlug(param);
    }
  };

  const currentArticle = liveArticles.find(a => a.slug === selectedArticleSlug) || liveArticles[0] || ARTICLES[0];
  const currentVideo = VIDEOS.find(v => v.slug === selectedVideoSlug) || VIDEOS[0];
  const currentPodcast = PODCASTS.find(p => p.slug === selectedPodcastSlug) || PODCASTS[0];
  const currentProduct = storeProducts.find(p => p.slug === selectedProductSlug) || storeProducts[0];
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const handleAddToCart = (newItem: Omit<CartItem, 'id'>) => {
    const updated = addToCart(newItem);
    setCart(updated);
    setCartDrawerOpen(true);
  };

  const handleUpdateCartQty = (id: string, qty: number) => {
    const updated = updateCartQuantity(id, qty);
    setCart(updated);
  };

  const handleRemoveCartItem = (id: string) => {
    const updated = removeFromCart(id);
    setCart(updated);
  };

  const handleOrderComplete = (orderData: Omit<CustomerOrder, 'id' | 'orderNumber' | 'createdAt'>) => {
    const created = createCustomerOrder(orderData);
    clearCart();
    setCart([]);
    setCurrentOrder(created);
    navigateTo('order-confirmation');
    return created;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-neutral-900 selection:bg-[#FF5A1F] selection:text-white">
      {/* 0. WordPress Top Admin Bar (Front-End & Back-End Access - Staff Only) */}
      {isStaffAuthenticated && (
        <WordPressAdminBar
          currentView={currentView}
          currentArticle={currentArticle}
          onNavigate={navigateTo}
          onOpenAdminDrawer={() => {
            setAdminInitialTab('general');
            setAdminDrawerOpen(true);
          }}
          onOpenEditModal={handleOpenQuickEdit}
          onSignOut={handleStaffSignOut}
        />
      )}

      {/* 1. Breaking News Alert Bar */}
      <BreakingNewsBanner
        settings={settings}
        onNavigateToStory={(slug) => navigateTo('article', slug)}
      />

      {/* 2. Primary Navigation Header */}
      <Header
        settings={settings}
        currentView={currentView}
        selectedCategory={selectedCategory}
        onNavigate={navigateTo}
        onOpenAdmin={() => {
          setAdminInitialTab('general');
          setAdminDrawerOpen(true);
        }}
        onOpenAdminToTab={openAdminToTab}
        onOpenSearch={() => setSearchModalOpen(true)}
        onOpenIntro={() => setLogoIntroOpen(true)}
        cartCount={cartCount}
        onOpenCart={() => setCartDrawerOpen(true)}
        isStaffAuthenticated={isStaffAuthenticated}
      />

      {/* 3. Main View Switcher */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomepageView
            settings={settings}
            onNavigate={navigateTo}
            onSelectArticle={(slug) => navigateTo('article', slug)}
            onOpenStoryMode={(slug) => navigateTo('story-mode', slug)}
            onPlayVideo={(video) => setModalVideo(video)}
            onPlayPodcast={(podcast) => setCurrentTrack(podcast)}
            onOpenIntro={() => setLogoIntroOpen(true)}
            articles={liveArticles}
            isStaffAuthenticated={isStaffAuthenticated}
            onEditArticle={handleOpenQuickEdit}
          />
        )}

        {currentView === 'story-mode' && (
          <StoryModeView
            story={currentArticle}
            onBack={() => navigateTo('home')}
            onOpenStandardArticle={(slug) => navigateTo('article', slug)}
            onPlayAudioNarration={(track) => setCurrentTrack(track)}
          />
        )}

        {currentView === 'article' && (
          <ArticleView
            article={currentArticle}
            onBack={() => navigateTo('home')}
            onSelectArticle={(slug) => navigateTo('article', slug)}
            onOpenStoryMode={(slug) => navigateTo('story-mode', slug)}
            isStaffAuthenticated={isStaffAuthenticated}
            onEditArticle={handleOpenQuickEdit}
          />
        )}

        {currentView === 'category' && (
          <CategoryArchiveView
            categorySlug={selectedCategory}
            onBack={() => navigateTo('home')}
            onSelectArticle={(slug) => navigateTo('article', slug)}
            onOpenStoryMode={(slug) => navigateTo('story-mode', slug)}
            articles={liveArticles}
            isStaffAuthenticated={isStaffAuthenticated}
            onEditArticle={handleOpenQuickEdit}
          />
        )}

        {currentView === 'breaking-archive' && (
          <CategoryArchiveView
            categorySlug="breaking-archive"
            onBack={() => navigateTo('home')}
            onSelectArticle={(slug) => navigateTo('article', slug)}
            onOpenStoryMode={(slug) => navigateTo('story-mode', slug)}
            articles={liveArticles}
            isStaffAuthenticated={isStaffAuthenticated}
            onEditArticle={handleOpenQuickEdit}
          />
        )}

        {currentView === 'watch-hub' && (
          <VideoHubView
            onPlayVideo={(video) => setModalVideo(video)}
            onNavigateToVideoPage={(slug) => navigateTo('video-single', slug)}
          />
        )}

        {currentView === 'video-single' && (
          <VideoSingleView
            video={currentVideo}
            onBack={() => navigateTo('watch-hub')}
            onSelectVideo={(slug) => navigateTo('video-single', slug)}
          />
        )}

        {currentView === 'listen-hub' && (
          <PodcastHubView
            onPlayEpisode={(episode) => setCurrentTrack(episode)}
            onNavigateToEpisode={(slug) => navigateTo('podcast-single', slug)}
          />
        )}

        {currentView === 'podcast-single' && (
          <PodcastSingleView
            episode={currentPodcast}
            onBack={() => navigateTo('listen-hub')}
            onPlayEpisode={(episode) => setCurrentTrack(episode)}
          />
        )}

        {currentView === 'live-now' && (
          <LiveNowView
            broadcast={LIVE_BROADCAST}
            onNavigateToCoverage={() => navigateTo('live-coverage')}
          />
        )}

        {currentView === 'live-coverage' && (
          <LiveCoverageView
            broadcast={LIVE_BROADCAST}
            onBack={() => navigateTo('home')}
            onNavigateToLiveStream={() => navigateTo('live-now')}
          />
        )}

        {currentView === 'discover' && (
          <DiscoverView
            initialQuery={selectedTopicTag}
            onNavigate={navigateTo}
            onPlayVideo={(video) => setModalVideo(video)}
            onPlayPodcast={(podcast) => setCurrentTrack(podcast)}
          />
        )}

        {currentView === 'photo-essay' && (
          <PhotoEssayView
            onBack={() => navigateTo('home')}
          />
        )}

        {currentView === 'newsletter' && (
          <NewsletterLandingView />
        )}

        {currentView === 'author' && (
          <AuthorProfileView
            authorId={selectedAuthorId}
            onBack={() => navigateTo('home')}
            onSelectArticle={(slug) => navigateTo('article', slug)}
            onOpenStoryMode={(slug) => navigateTo('story-mode', slug)}
          />
        )}

        {currentView === 'topic-hub' && (
          <TopicHubView
            topicTag={selectedTopicTag}
            onBack={() => navigateTo('home')}
            onSelectArticle={(slug) => navigateTo('article', slug)}
            onOpenStoryMode={(slug) => navigateTo('story-mode', slug)}
            onPlayVideo={(video) => setModalVideo(video)}
            onPlayPodcast={(podcast) => setCurrentTrack(podcast)}
          />
        )}

        {currentView === 'about' && (
          <AboutView onBack={() => navigateTo('home')} />
        )}

        {currentView === 'contact' && (
          <ContactView onBack={() => navigateTo('home')} />
        )}

        {currentView === 'editorial-standards' && (
          <EditorialStandardsView onBack={() => navigateTo('home')} />
        )}

        {currentView === 'privacy-policy' && (
          <PrivacyPolicyView onBack={() => navigateTo('home')} />
        )}

        {currentView === 'terms-of-use' && (
          <TermsOfUseView onBack={() => navigateTo('home')} />
        )}

        {currentView === '404' && (
          <NotFoundView
            onBack={() => navigateTo('home')}
            onNavigate={navigateTo}
          />
        )}

        {currentView === 'wp-exporter' && (
          <WpExporterView />
        )}

        {/* Official Store Views */}
        {currentView === 'store' && (
          <StoreHubView
            products={storeProducts}
            onSelectProduct={(slug) => navigateTo('product-single', slug)}
            onOpenCart={() => setCartDrawerOpen(true)}
            onNavigateToJewelry={() => navigateTo('store-jewelry')}
          />
        )}

        {currentView === 'store-jewelry' && (
          <JewelryLandingView
            products={storeProducts}
            onSelectProduct={(slug) => navigateTo('product-single', slug)}
            onOpenCart={() => setCartDrawerOpen(true)}
            onBackToMainStore={() => navigateTo('store')}
          />
        )}

        {currentView === 'product-single' && (
          <ProductSingleView
            product={currentProduct}
            allProducts={storeProducts}
            onBackToStore={() => navigateTo(currentProduct.category === 'jewelry-accessories' ? 'store-jewelry' : 'store')}
            onSelectProduct={(slug) => navigateTo('product-single', slug)}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutView
            cart={cart}
            onBackToCart={() => navigateTo('store')}
            onOrderComplete={handleOrderComplete}
          />
        )}

        {currentView === 'order-confirmation' && (
          <OrderConfirmationView
            order={currentOrder || getCustomerOrders()[0]}
            onReturnToStore={() => navigateTo('store')}
            onGoHome={() => navigateTo('home')}
          />
        )}

        {currentView === 'dashboard' && (
          <DashboardView
            settings={settings}
            onNavigate={navigateTo}
            onOpenAdminDrawer={() => setAdminDrawerOpen(true)}
            onSignOut={handleStaffSignOut}
          />
        )}
      </main>

      {/* 4. Rich Editorial & Technical Footer */}
      <Footer
        settings={settings}
        onNavigate={navigateTo}
        onOpenAdmin={() => setAdminDrawerOpen(true)}
        onOpenStaffLogin={() => setStaffLoginOpen(true)}
      />

      {/* 5. Persistent Audio Player Bar */}
      <AudioPlayerBar
        currentTrack={currentTrack}
        onClose={() => setCurrentTrack(null)}
        onNavigateToEpisode={(slug) => navigateTo('podcast-single', slug)}
      />

      {/* 6. Video Player Theater Modal */}
      <VideoPlayerModal
        video={modalVideo}
        onClose={() => setModalVideo(null)}
        onNavigateToVideoPage={(slug) => navigateTo('video-single', slug)}
      />

      {/* 7. Fast Cross-Format Search Modal */}
      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onNavigate={navigateTo}
      />

      {/* 8. WordPress Admin Simulator & Settings Drawer */}
      <WpAdminDrawer
        isOpen={adminDrawerOpen}
        initialTab={adminInitialTab}
        settings={settings}
        onClose={() => setAdminDrawerOpen(false)}
        onUpdateSettings={(newSettings) => setSettings(newSettings)}
        onOpenExporter={() => {
          setAdminDrawerOpen(false);
          navigateTo('wp-exporter');
        }}
        onOpenFullDashboard={() => navigateTo('dashboard')}
      />

      {/* 9. 4K Cinematic Logo Intro Modal (16:9 Widescreen) */}
      <CinematicLogoIntro
        isOpen={logoIntroOpen}
        onClose={() => setLogoIntroOpen(false)}
      />

      {/* 10. WooCommerce Shopping Bag & Cart Drawer */}
      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setCartDrawerOpen(false);
          navigateTo('checkout');
        }}
      />

      {/* 11. Private Staff & Editorial CMS Authentication Modal */}
      <StaffLoginModal
        isOpen={staffLoginOpen}
        onClose={() => setStaffLoginOpen(false)}
        onAuthenticated={handleStaffAuthenticated}
      />

      {/* 12. Discreet Floating Staff Pill (Only visible when staff session is active) */}
      {isStaffAuthenticated && currentView !== 'dashboard' && (
        <div className="fixed bottom-4 left-4 z-40 bg-neutral-950/95 text-white px-3.5 py-2 rounded-2xl border border-white/20 shadow-2xl flex items-center gap-2.5 animate-fadeIn text-xs backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="font-mono text-[11px] text-neutral-300">Staff Active</span>
          <button
            onClick={() => setCurrentView('dashboard')}
            className="px-2.5 py-1 rounded-lg bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-[11px] transition-colors"
          >
            Dashboard
          </button>
          <button
            onClick={handleStaffSignOut}
            className="text-neutral-400 hover:text-white text-[11px] font-medium transition-colors"
          >
            Lock
          </button>
        </div>
      )}

      {/* 13. Front-End Live Quick Edit Modal (Staff Only) */}
      <FrontEndQuickEditModal
        isOpen={quickEditOpen}
        article={quickEditArticle}
        onClose={() => setQuickEditOpen(false)}
        onSaved={(updated) => {
          setQuickEditArticle(updated);
        }}
        onOpenBackendEditor={() => {
          setQuickEditOpen(false);
          navigateTo('dashboard');
        }}
      />
    </div>
  );
}
