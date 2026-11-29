import React from 'react';
import { 
  FacebookIcon, 
  YouTubeIcon, 
  InstagramIcon, 
  XIcon, 
  WhatsAppIcon 
} from './SocialIcons';
import { 
  ACTIVE_SOCIAL_HANDLES, 
  trackSocialClick, 
  SocialPlatformConfig 
} from '../../data/socialLinks';

interface SocialFollowBarProps {
  variant?: 'header' | 'footer' | 'drawer' | 'card' | 'compact';
  className?: string;
  context?: string;
}

export const SocialFollowBar: React.FC<SocialFollowBarProps> = ({
  variant = 'compact',
  className = '',
  context = 'general'
}) => {
  const renderIcon = (id: string, className: string = 'w-3.5 h-3.5') => {
    switch (id) {
      case 'facebook':
        return <FacebookIcon className={className} />;
      case 'youtube':
        return <YouTubeIcon className={className} />;
      case 'instagram':
        return <InstagramIcon className={className} />;
      case 'x':
        return <XIcon className={className} />;
      case 'whatsapp':
        return <WhatsAppIcon className={className} />;
      default:
        return null;
    }
  };

  // 1. Header Variant (Subtle, compact, premium dark background friendly)
  if (variant === 'header') {
    return (
      <div 
        className={`flex items-center gap-1 sm:gap-1.5 ${className}`}
        aria-label="Hangout GH Official Social Media Channels"
      >
        <span className="text-[10px] text-neutral-400 font-medium mr-1 hidden xl:inline">
          Follow Hangout GH:
        </span>
        {ACTIVE_SOCIAL_HANDLES.map((platform) => (
          <a
            key={platform.id}
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackSocialClick(platform.name, `header_${context}`)}
            className="w-6 h-6 rounded-md flex items-center justify-center text-neutral-300 hover:text-white hover:bg-white/10 transition-colors"
            title={`${platform.name}: ${platform.handle}`}
            aria-label={platform.ariaLabel}
          >
            {renderIcon(platform.id, 'w-3 h-3')}
          </a>
        ))}
      </div>
    );
  }

  // 2. Footer Variant (Bold, clearly labeled, distinctive badge-style with Cinematic Social Pulse animations)
  if (variant === 'footer') {
    return (
      <div className={`space-y-3 ${className}`}>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#FF5A1F] animate-pulse" />
          <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-200">
            Follow Hangout GH
          </h4>
        </div>
        <p className="text-xs text-neutral-400 max-w-sm leading-relaxed">
          Join 280,000+ pan-African followers across our verified official channels for daily breaking dispatches and multimedia stories.
        </p>
        <div 
          className="flex flex-wrap items-center gap-2.5 pt-1"
          aria-label="Hangout GH Official Social Media Profiles"
        >
          {ACTIVE_SOCIAL_HANDLES.map((platform, index) => (
            <a
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSocialClick(platform.name, `footer_${context}`)}
              className={`group relative flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-neutral-300 transition-all text-xs font-medium overflow-hidden select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 social-btn-${platform.id}`}
              style={{
                animation: 'social-entrance 420ms cubic-bezier(0.2, 0.8, 0.2, 1) backwards',
                animationDelay: `${index * 60}ms`
              }}
              aria-label={platform.ariaLabel}
              title={`${platform.name} (${platform.handle})`}
            >
              {/* Facebook: Magnetic Lift with Blue Glow */}
              {platform.id === 'facebook' && (
                <span className="relative z-10 flex items-center justify-center social-icon-facebook transition-all duration-260">
                  {renderIcon('facebook', 'w-3.5 h-3.5')}
                </span>
              )}

              {/* YouTube: Broadcast Signal Expanding Ring */}
              {platform.id === 'youtube' && (
                <div className="relative z-10 flex items-center justify-center">
                  <span className="yt-signal-ring absolute inset-[-3px] rounded-full border border-red-500/80 pointer-events-none" aria-hidden="true" />
                  <span className="relative z-10 social-icon-youtube transition-all duration-260">
                    {renderIcon('youtube', 'w-3.5 h-3.5')}
                  </span>
                </div>
              )}

              {/* Instagram: Luminous Gradient Orbit */}
              {platform.id === 'instagram' && (
                <div className="relative z-10 flex items-center justify-center">
                  <span 
                    className="ig-orbit-ring absolute inset-[-3.5px] rounded-full p-[1.5px] pointer-events-none" 
                    style={{ background: 'conic-gradient(from 0deg, #F58529, #DD2A7B, #8134AF, #515BD4, #F58529)' }} 
                    aria-hidden="true"
                  >
                    <span className="block w-full h-full bg-[#111317] rounded-full" />
                  </span>
                  <span className="relative z-10 social-icon-instagram transition-all duration-260">
                    {renderIcon('instagram', 'w-3.5 h-3.5')}
                  </span>
                </div>
              )}

              {/* X: Precision Light Sweep */}
              {platform.id === 'x' && (
                <>
                  <span className="x-sweep-beam absolute inset-0 -top-2 -bottom-2 w-14 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none z-0" aria-hidden="true" />
                  <span className="relative z-10 flex items-center justify-center social-icon-x transition-all duration-260">
                    {renderIcon('x', 'w-3.5 h-3.5')}
                  </span>
                </>
              )}

              {/* WhatsApp: Connection Ripple Wave */}
              {platform.id === 'whatsapp' && (
                <div className="relative z-10 flex items-center justify-center">
                  <span className="wa-ripple-ring absolute inset-[-3px] rounded-full border border-emerald-500/85 pointer-events-none" aria-hidden="true" />
                  <span className="relative z-10 social-icon-whatsapp transition-all duration-260">
                    {renderIcon('whatsapp', 'w-3.5 h-3.5')}
                  </span>
                </div>
              )}

              <span className="relative z-10 transition-colors group-hover:text-white">
                {platform.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    );
  }

  // 3. Mobile Navigation Drawer Variant (Touch-friendly, accessible hitboxes)
  if (variant === 'drawer') {
    return (
      <div className={`space-y-2 pt-3 border-t border-neutral-100 ${className}`}>
        <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 px-1">
          Follow Hangout GH
        </p>
        <div 
          className="grid grid-cols-5 gap-2"
          aria-label="Hangout GH Social Handles"
        >
          {ACTIVE_SOCIAL_HANDLES.map((platform) => (
            <a
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSocialClick(platform.name, `drawer_${context}`)}
              className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 hover:text-neutral-900 transition-colors"
              aria-label={platform.ariaLabel}
              title={platform.name}
            >
              {renderIcon(platform.id, 'w-4 h-4 mb-1')}
              <span className="text-[9px] font-semibold">{platform.name}</span>
            </a>
          ))}
        </div>
      </div>
    );
  }

  // 4. Contact / Card Showcase Variant (Shows direct handle, e.g. for Contact page)
  if (variant === 'card') {
    return (
      <div className={`p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-4 ${className}`}>
        <div className="border-b border-neutral-100 pb-3">
          <span className="text-[10px] font-black uppercase tracking-widest text-[#FF5A1F] block mb-1">
            VERIFIED SOCIAL CHANNELS
          </span>
          <h3 className="text-base font-bold text-neutral-900">
            Connect With Hangout GH
          </h3>
          <p className="text-xs text-neutral-500 mt-0.5">
            Follow our newsroom desks, watch video broadcasts, or message our newsdesk team directly.
          </p>
        </div>

        <div className="space-y-2.5">
          {ACTIVE_SOCIAL_HANDLES.map((platform) => (
            <a
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSocialClick(platform.name, `card_${context}`)}
              className="flex items-center justify-between p-2.5 rounded-xl border border-neutral-100 hover:border-neutral-300 hover:bg-neutral-50/80 transition-all group"
              aria-label={platform.ariaLabel}
            >
              <div className="flex items-center gap-3">
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
                  style={{ backgroundColor: platform.brandColor }}
                >
                  {renderIcon(platform.id, 'w-4 h-4')}
                </div>
                <div>
                  <span className="font-bold text-xs text-neutral-900 block group-hover:text-orange-600 transition-colors">
                    {platform.name}
                  </span>
                  <span className="text-[11px] text-neutral-500 font-mono">
                    {platform.handle}
                  </span>
                </div>
              </div>

              <span className="text-xs font-semibold text-neutral-600 group-hover:text-orange-600 flex items-center gap-1 transition-colors">
                <span>{platform.id === 'whatsapp' ? 'Chat' : platform.id === 'youtube' ? 'Subscribe' : 'Follow'}</span>
                <span className="transition-transform group-hover:translate-x-0.5">&rarr;</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    );
  }

  // 5. Default Compact Variant
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {ACTIVE_SOCIAL_HANDLES.map((platform) => (
        <a
          key={platform.id}
          href={platform.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackSocialClick(platform.name, `compact_${context}`)}
          className="p-2 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700 hover:text-black transition-colors"
          aria-label={platform.ariaLabel}
          title={platform.name}
        >
          {renderIcon(platform.id, 'w-4 h-4')}
        </a>
      ))}
    </div>
  );
};
