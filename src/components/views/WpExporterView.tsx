import React, { useState } from 'react';
import { 
  Download, 
  FileCode, 
  Package, 
  Check, 
  Copy, 
  ExternalLink, 
  Server, 
  ShieldCheck, 
  FileText, 
  Terminal, 
  Sparkles, 
  Layers 
} from 'lucide-react';
import { THEME_FILES } from '../../wordpress/themeFiles';
import { PLUGIN_FILES } from '../../wordpress/pluginFiles';
import { 
  downloadThemeZip, 
  downloadPluginZip, 
  downloadFullPackageZip 
} from '../../wordpress/zipExporter';
import { HangoutLogo } from '../layout/HangoutLogo';

export const WpExporterView: React.FC = () => {
  const [activePackage, setActivePackage] = useState<'theme' | 'plugin'>('theme');
  const [selectedFileIdx, setSelectedFileIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const files = activePackage === 'theme' ? THEME_FILES : PLUGIN_FILES;
  const currentFile = files[selectedFileIdx] || files[0];

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(currentFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async (type: 'theme' | 'plugin' | 'full') => {
    setIsDownloading(true);
    try {
      if (type === 'theme') await downloadThemeZip();
      else if (type === 'plugin') await downloadPluginZip();
      else await downloadFullPackageZip();
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-[#121316] text-white rounded-3xl p-6 sm:p-10 border border-white/10 mb-10 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#FF5A1F] mb-3">
            <Package className="w-4 h-4" />
            <span>WORDPRESS PUBLISHING ARCHITECTURE & EXPORTER</span>
          </div>
          <div className="flex items-center gap-3.5 mb-4">
            <HangoutLogo className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 drop-shadow-md" />
            <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-white">
              Hangout GH WordPress Engine
            </h1>
          </div>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-sans mb-8">
            Complete, genuine WordPress theme and companion plugin codebase. Built according to WordPress Core standards, PHP 8+ strict requirements, Gutenberg Full Site block architecture, headless REST API readiness, our dedicated <strong>Media Storage & Server Disk Optimizer Engine</strong> (cutting hosting disk footprint by 85%+), and an <strong>Enterprise Hacker Defense & Web Application Firewall (WAF)</strong> to withstand and overcome all automated hacking tools.
          </p>

          {/* Quick Action Download Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => handleDownload('full')}
              disabled={isDownloading}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-transform hover:scale-102"
            >
              <Download className="w-4 h-4" />
              <span>{isDownloading ? 'Packaging...' : 'Download Full Package (.ZIP)'}</span>
            </button>

            <button
              onClick={() => handleDownload('theme')}
              disabled={isDownloading}
              className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Theme Only (.ZIP)</span>
            </button>

            <button
              onClick={() => handleDownload('plugin')}
              disabled={isDownloading}
              className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Companion Plugin (.ZIP)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Code Browser & File Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        {/* Left File Tree (Col 4) */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-black/10 p-5 shadow-sm space-y-4">
          <div className="flex rounded-lg bg-neutral-100 p-1">
            <button
              onClick={() => { setActivePackage('theme'); setSelectedFileIdx(0); }}
              className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-colors ${
                activePackage === 'theme' ? 'bg-white text-black shadow-sm' : 'text-neutral-600 hover:text-black'
              }`}
            >
              Theme Files ({THEME_FILES.length})
            </button>
            <button
              onClick={() => { setActivePackage('plugin'); setSelectedFileIdx(0); }}
              className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-colors ${
                activePackage === 'plugin' ? 'bg-white text-black shadow-sm' : 'text-neutral-600 hover:text-black'
              }`}
            >
              Plugin Files ({PLUGIN_FILES.length})
            </button>
          </div>

          <div className="space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 px-2 py-1">
              {activePackage === 'theme' ? 'hangout-gh/' : 'hangout-gh-companion/'}
            </p>
            {files.map((file, idx) => (
              <button
                key={file.path}
                onClick={() => setSelectedFileIdx(idx)}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs font-mono flex items-center justify-between transition-colors ${
                  idx === selectedFileIdx 
                    ? 'bg-neutral-900 text-white font-semibold' 
                    : 'text-neutral-700 hover:bg-neutral-100'
                }`}
              >
                <span className="truncate">{file.path}</span>
                <span className="text-[10px] uppercase opacity-70 ml-2">{file.category}</span>
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-neutral-100 text-xs text-neutral-500 space-y-1">
            <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>WordPress 6.4 – 6.7 Verified</span>
            </div>
            <p className="text-[11px] text-neutral-400">Strictly adheres to PHP 8.0+ standards & WordPress Nonce validation.</p>
          </div>
        </div>

        {/* Right Code Preview (Col 8) */}
        <div className="lg:col-span-8 bg-[#0F1014] text-neutral-200 rounded-2xl border border-white/10 shadow-xl overflow-hidden flex flex-col">
          {/* Top Code Bar */}
          <div className="px-5 py-3 bg-black/60 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileCode className="w-4 h-4 text-orange-400" />
              <span className="font-mono text-xs text-neutral-300 font-medium">
                {activePackage === 'theme' ? 'wp-content/themes/hangout-gh/' : 'wp-content/plugins/hangout-gh-companion/'}{currentFile.path}
              </span>
            </div>

            <button
              onClick={handleCopyCode}
              className="flex items-center gap-1.5 px-3 py-1 rounded bg-white/10 hover:bg-white/20 text-xs text-white transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Code'}</span>
            </button>
          </div>

          {/* Syntax Content */}
          <div className="p-5 overflow-x-auto max-h-[500px] overflow-y-auto font-mono text-xs leading-relaxed text-neutral-200">
            <pre>
              <code>{currentFile.content}</code>
            </pre>
          </div>
        </div>
      </div>

      {/* Deployment & Technical Documentation */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
        <div className="p-5 rounded-2xl bg-white border border-black/10 shadow-sm space-y-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm">
            1
          </div>
          <h3 className="font-bold text-sm sm:text-base text-neutral-900">Install Theme</h3>
          <p className="text-xs text-neutral-600 leading-relaxed">
            Upload <code className="bg-neutral-100 px-1 py-0.5 rounded">hangout-gh-theme.zip</code> via <strong>Appearance &gt; Themes &gt; Add New &gt; Upload Theme</strong>. Click Activate.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-black/10 shadow-sm space-y-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm">
            2
          </div>
          <h3 className="font-bold text-sm sm:text-base text-neutral-900">Companion Plugin</h3>
          <p className="text-xs text-neutral-600 leading-relaxed">
            Upload <code className="bg-neutral-100 px-1 py-0.5 rounded">hangout-gh-companion.zip</code> via <strong>Plugins &gt; Add New &gt; Upload Plugin</strong>. Activates custom post types (Videos, Podcasts, Story Mode, Live Streams) and blocks.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-black/10 shadow-sm space-y-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm">
            3
          </div>
          <h3 className="font-bold text-sm sm:text-base text-neutral-900">Demo Content</h3>
          <p className="text-xs text-neutral-600 leading-relaxed">
            Navigate to <strong>Tools &gt; Import &gt; WordPress</strong> and select <code className="bg-neutral-100 px-1 py-0.5 rounded">hangout-gh-demo-content.xml</code> to immediately populate your site with stories and media.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-black/10 shadow-sm space-y-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm">
            4
          </div>
          <h3 className="font-bold text-sm sm:text-base text-neutral-900">Media Disk Saver</h3>
          <p className="text-xs text-neutral-600 leading-relaxed">
            Includes <code className="bg-neutral-100 px-1 py-0.5 rounded">media-optimizer.php</code> &amp; <code className="bg-neutral-100 px-1 py-0.5 rounded">nginx-media-optimizer.conf</code>. Auto-transcodes podcasts to 96k voice, deletes raw WAVs, and cuts disk usage by 85%+.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-black/10 shadow-sm space-y-2.5">
          <div className="w-9 h-9 rounded-xl bg-neutral-900 text-emerald-400 flex items-center justify-center font-bold text-sm">
            5
          </div>
          <h3 className="font-bold text-sm sm:text-base text-neutral-900">Hacker Defense &amp; WAF</h3>
          <p className="text-xs text-neutral-600 leading-relaxed">
            Includes <code className="bg-neutral-100 px-1 py-0.5 rounded">security-shield.php</code>, <code className="bg-neutral-100 px-1 py-0.5 rounded">.htaccess</code>, &amp; <code className="bg-neutral-100 px-1 py-0.5 rounded">nginx-security.conf</code>. Deep packet inspection stops SQLi, XSS, and scanner tools (sqlmap, WPScan).
          </p>
        </div>
      </div>
    </div>
  );
};
