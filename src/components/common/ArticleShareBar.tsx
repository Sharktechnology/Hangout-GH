import React, { useState } from 'react';
import { 
  Check, 
  Link2, 
  Share2 
} from 'lucide-react';
import { 
  FacebookIcon, 
  XIcon, 
  WhatsAppIcon, 
  LinkedInIcon 
} from './SocialIcons';
import { trackSocialClick } from '../../data/socialLinks';

interface ArticleShareBarProps {
  url?: string;
  title: string;
  excerpt?: string;
  variant?: 'inline' | 'floating' | 'banner';
  className?: string;
}

export const ArticleShareBar: React.FC<ArticleShareBarProps> = ({
  url,
  title,
  excerpt = '',
  variant = 'inline',
  className = ''
}) => {
  const [copied, setCopied] = useState(false);

  const getShareUrl = () => {
    if (url) return url;
    if (typeof window !== 'undefined') return window.location.href;
    return 'https://hangout.gh';
  };

  const shareTargetUrl = getShareUrl();
  const encodedUrl = encodeURIComponent(shareTargetUrl);
  const encodedTitle = encodeURIComponent(title);
  const encodedSummary = encodeURIComponent(excerpt || title);

  const shareLinks = [
    {
      id: 'facebook',
      name: 'Facebook',
      shareUrl: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: <FacebookIcon className="w-3.5 h-3.5" />,
      colorClass: 'hover:bg-[#1877F2] hover:text-white',
      ariaLabel: 'Share this report on Facebook (opens in new tab)'
    },
    {
      id: 'x',
      name: 'X',
      shareUrl: `https://x.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}&via=hangoutghcom`,
      icon: <XIcon className="w-3.5 h-3.5" />,
      colorClass: 'hover:bg-black hover:text-white',
      ariaLabel: 'Post this report on X / Twitter (opens in new tab)'
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      shareUrl: `https://api.whatsapp.com/send?text=${encodeURIComponent(`${title}\n\n${shareTargetUrl}`)}`,
      icon: <WhatsAppIcon className="w-3.5 h-3.5" />,
      colorClass: 'hover:bg-[#25D366] hover:text-white',
      ariaLabel: 'Share this report with contacts on WhatsApp (opens in new tab)'
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      shareUrl: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}&title=${encodedTitle}&summary=${encodedSummary}`,
      icon: <LinkedInIcon className="w-3.5 h-3.5" />,
      colorClass: 'hover:bg-[#0A66C2] hover:text-white',
      ariaLabel: 'Share this report on LinkedIn (opens in new tab)'
    }
  ];

  const handleCopy = () => {
    try {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(shareTargetUrl);
        setCopied(true);
        trackSocialClick('copy_link', 'article_share');
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // Fallback
    }
  };

  if (variant === 'banner') {
    return (
      <div className={`p-5 rounded-2xl bg-neutral-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4 ${className}`}>
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-[#FF5A1F] block mb-1">
            AMPLIFY AFRICAN JOURNALISM
          </span>
          <h4 className="text-sm font-bold text-white">
            Share this dispatch across your network
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {shareLinks.map(link => (
            <a
              key={link.id}
              href={link.shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSocialClick(link.id, 'article_banner_share')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 ${link.colorClass} text-xs font-semibold transition-colors`}
              aria-label={link.ariaLabel}
            >
              {link.icon}
              <span className="hidden sm:inline">{link.name}</span>
            </a>
          ))}

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-neutral-200 transition-colors"
            title="Copy story URL"
            aria-label="Copy article link to clipboard"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Link2 className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy Link'}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-1.5 ${className}`} aria-label="Share this story">
      <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 mr-1 hidden sm:inline">
        Share:
      </span>

      {shareLinks.map(link => (
        <a
          key={link.id}
          href={link.shareUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackSocialClick(link.id, 'article_inline_share')}
          className={`p-2 rounded-lg border border-neutral-200 bg-white text-neutral-700 ${link.colorClass} transition-colors shadow-sm`}
          aria-label={link.ariaLabel}
          title={`Share on ${link.name}`}
        >
          {link.icon}
        </a>
      ))}

      <button
        onClick={handleCopy}
        className="p-2 rounded-lg border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 transition-colors shadow-sm"
        title="Copy article link"
        aria-label="Copy article link to clipboard"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Link2 className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
};
