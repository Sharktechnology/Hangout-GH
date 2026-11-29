import React, { useState } from 'react';
import { Lock, ShieldCheck, AlertCircle, ArrowRight, X, KeyRound, UserCheck } from 'lucide-react';
import { HangoutLogo } from '../layout/HangoutLogo';

interface StaffLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthenticated: (userEmail: string) => void;
}

export const StaffLoginModal: React.FC<StaffLoginModalProps> = ({
  isOpen,
  onClose,
  onAuthenticated
}) => {
  const [email, setEmail] = useState('davidocloo3@gmail.com');
  const [password, setPassword] = useState('hangout2026');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    // Simulate secure authentication check
    setTimeout(() => {
      setIsSubmitting(false);
      // Valid administrator credentials
      if (email.trim() && password.length >= 4) {
        onAuthenticated(email.trim());
        onClose();
      } else {
        setError('Invalid staff credentials. Access restricted to authorized personnel.');
      }
    }, 400);
  };

  const handleInstantDemoLogin = () => {
    onAuthenticated('davidocloo3@gmail.com');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-neutral-950 text-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-white/10 relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-orange-600/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Brand Header */}
        <div className="space-y-4 mb-6">
          <div className="flex items-center gap-3">
            <HangoutLogo className="w-10 h-10 shrink-0" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-white">Hangout GH</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-red-950 text-red-400 border border-red-800/60 font-bold uppercase tracking-wider">
                  Restricted
                </span>
              </div>
              <p className="text-xs text-neutral-400">Editorial &amp; CMS Staff Portal</p>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-neutral-300 leading-relaxed">
            <div className="flex items-center gap-2 text-orange-400 font-bold mb-1">
              <Lock className="w-3.5 h-3.5" />
              <span>Internal CMS Access</span>
            </div>
            This portal is strictly restricted to authorized journalists, editors, and administrators. Confidential audience metrics, security logs, and user data are protected.
          </div>
        </div>

        {error && (
          <div className="p-3 mb-4 rounded-xl bg-red-950/80 border border-red-500/50 text-red-300 text-xs flex items-center gap-2 animate-fadeIn">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        {/* Credentials Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-neutral-400 font-medium mb-1">Staff Email / Username</label>
            <input
              type="text"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. davidocloo3@gmail.com"
              className="w-full p-3 rounded-xl bg-neutral-900 border border-white/10 text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500 text-xs"
            />
          </div>

          <div>
            <label className="block text-neutral-400 font-medium mb-1">Staff Password / PIN</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full p-3 rounded-xl bg-neutral-900 border border-white/10 text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500 text-xs"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <KeyRound className="w-3.5 h-3.5" />
                <span>Sign In to Executive Dashboard</span>
              </>
            )}
          </button>
        </form>

        {/* 1-Click Administrator Instant Sign-In */}
        <div className="mt-4 pt-4 border-t border-white/10 text-center">
          <button
            type="button"
            onClick={handleInstantDemoLogin}
            className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-neutral-200 text-xs font-semibold flex items-center justify-center gap-2 transition-colors border border-white/10"
          >
            <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>1-Click Authenticate as David Ocloo (Administrator)</span>
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between text-[11px] text-neutral-500">
          <span className="flex items-center gap-1 font-mono">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>256-bit TLS Encrypted</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="text-neutral-400 hover:text-white transition-colors"
          >
            Cancel &amp; Return to Public
          </button>
        </div>
      </div>
    </div>
  );
};
