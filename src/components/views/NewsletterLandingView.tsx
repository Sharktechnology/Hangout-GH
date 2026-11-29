import React, { useState } from 'react';
import { Mail, Check, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { addSubscriber, unsubscribe } from '../../services/storageService';
import { verifyHoneypot, inspectAndSanitizeInput } from '../../services/securityService';

export const NewsletterLandingView: React.FC = () => {
  const [email, setEmail] = useState('');
  const [botTrap, setBotTrap] = useState('');
  const [selectedEditions, setSelectedEditions] = useState<string[]>([
    'Hangout Daily Brief',
    'Hangout Africa and Diaspora'
  ]);
  const [consent, setConsent] = useState(true);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isUnsubscribing, setIsUnsubscribing] = useState(false);

  const EDITIONS = [
    {
      id: 'Hangout Daily Brief',
      title: 'Hangout Daily Brief',
      schedule: 'Monday – Friday, 06:00 GMT',
      description: 'The definitive morning news briefing covering politics, economic data, and breaking stories across Ghana and the African continent.'
    },
    {
      id: 'Hangout Entertainment Weekly',
      title: 'Hangout Entertainment Weekly',
      schedule: 'Every Thursday, 17:00 GMT',
      description: 'Afrobeats releases, box office reviews, red carpets, celebrity interviews, and fashion dispatches from Accra, Lagos, London, and Atlanta.'
    },
    {
      id: 'Hangout Business Brief',
      title: 'Hangout Business Brief',
      schedule: 'Every Tuesday, 07:00 GMT',
      description: 'Fintech rounds, AfCFTA trade pacts, sovereign bonds, green energy ventures, and commodity market intelligence.'
    },
    {
      id: 'Hangout Africa and Diaspora',
      title: 'Hangout Africa and Diaspora',
      schedule: 'Every Saturday, 09:00 GMT',
      description: 'Stories uniting the global Black diaspora: reverse migration, cultural institutions, dual-citizenship policies, and shared heritage.'
    },
    {
      id: 'Hangout Weekend Reads',
      title: 'Hangout Weekend Reads',
      schedule: 'Every Sunday, 08:00 GMT',
      description: 'Curated long-form narrative investigations, author profiles, architectural features, and signature Hangout Story Mode releases.'
    }
  ];

  const toggleEdition = (id: string) => {
    if (selectedEditions.includes(id)) {
      setSelectedEditions(selectedEditions.filter(e => e !== id));
    } else {
      setSelectedEditions([...selectedEditions, id]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!verifyHoneypot(botTrap, 'Newsletter Form')) {
      setStatusMessage({ type: 'error', text: 'Bot signature trapped by WAF Honeypot canary.' });
      return;
    }
    if (!consent) {
      setStatusMessage({ type: 'error', text: 'Please accept the privacy terms to subscribe.' });
      return;
    }
    if (selectedEditions.length === 0) {
      setStatusMessage({ type: 'error', text: 'Please select at least one newsletter edition.' });
      return;
    }

    const emailCheck = inspectAndSanitizeInput(email, 'newsletter');
    if (!emailCheck.safe) {
      setStatusMessage({ type: 'error', text: 'Suspicious payload detected by WAF Deep Packet Inspection.' });
      return;
    }

    const result = addSubscriber(emailCheck.sanitized, selectedEditions);
    if (result.success) {
      setStatusMessage({ type: 'success', text: result.message });
      setEmail('');
    } else {
      setStatusMessage({ type: 'error', text: result.message });
    }
  };

  const handleUnsubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    unsubscribe(email);
    setStatusMessage({ type: 'success', text: `You have been safely unsubscribed from all Hangout GH newsletters.` });
    setEmail('');
    setIsUnsubscribing(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn space-y-12">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-black uppercase tracking-widest text-orange-600">
          HANGOUT GH NEWSLETTER EDITIONS
        </span>
        <h1 className="text-3xl sm:text-5xl font-black font-display text-neutral-950 tracking-tight">
          Authoritative African Journalism in Your Inbox
        </h1>
        <p className="text-sm text-neutral-600 leading-relaxed font-sans">
          Join 45,000+ diplomats, founders, creative executives, and diaspora leaders who rely on Hangout GH for daily intelligence and cultural perspective.
        </p>
      </div>

      {/* Subscription Form Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-black/10 shadow-sm space-y-8">
        {statusMessage && (
          <div className={`p-4 rounded-xl text-xs font-semibold flex items-center gap-2 ${
            statusMessage.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-red-50 text-red-800 border border-red-200'
          }`}>
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusMessage.text}</span>
          </div>
        )}

        {!isUnsubscribing ? (
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Newsletter Editions Selector */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                1. Select Your Preferred Newsletter Editions:
              </h3>

              <div className="space-y-3">
                {EDITIONS.map(ed => {
                  const isChecked = selectedEditions.includes(ed.id);
                  return (
                    <label
                      key={ed.id}
                      onClick={() => toggleEdition(ed.id)}
                      className={`block p-4 rounded-2xl border transition-all cursor-pointer ${
                        isChecked 
                          ? 'border-orange-500 bg-orange-50/50 shadow-sm' 
                          : 'border-neutral-200 hover:border-neutral-300 bg-neutral-50/50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-neutral-950">{ed.title}</span>
                            <span className="text-[10px] font-mono text-neutral-500 bg-white px-2 py-0.5 rounded border border-neutral-200">
                              {ed.schedule}
                            </span>
                          </div>
                          <p className="text-xs text-neutral-600 leading-relaxed">{ed.description}</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {}}
                          className="w-4 h-4 accent-orange-600 mt-1"
                        />
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Email Input & Consent */}
            <div className="space-y-4 pt-4 border-t border-neutral-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                2. Enter Your Email & Confirm Consent:
              </h3>

              <div className="flex flex-col sm:flex-row gap-3">
                {/* Invisible bot honeypot */}
                <input
                  type="text"
                  name="waf_newsletter_hp"
                  value={botTrap}
                  onChange={(e) => setBotTrap(e.target.value)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@organization.com"
                  required
                  className="flex-1 text-sm p-3 rounded-xl border border-neutral-300 focus:outline-none focus:border-orange-500"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-transform hover:scale-102 flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Subscribe Free</span>
                </button>
              </div>

              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-neutral-600">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="w-4 h-4 accent-orange-600 mt-0.5"
                />
                <span>
                  I agree to receive editorial newsletters from Hangout GH. We respect your inbox and never sell or share subscriber data under the Ghana Data Protection Act 2012 (Act 843) and international privacy laws.
                </span>
              </label>
            </div>
          </form>
        ) : (
          <form onSubmit={handleUnsubscribe} className="space-y-4">
            <h3 className="font-bold text-base text-neutral-900">Unsubscribe from Hangout GH Newsletters</h3>
            <p className="text-xs text-neutral-600">
              Enter your email address below to immediately remove your subscription records from our database.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email to unsubscribe"
                required
                className="flex-1 text-xs p-2.5 rounded-lg border border-neutral-300"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-neutral-900 hover:bg-black text-white text-xs font-semibold rounded-lg"
              >
                Confirm Unsubscribe
              </button>
            </div>
          </form>
        )}

        <div className="pt-6 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Spam-Free Guarantee · Instant 1-Click Unsubscribe</span>
          </div>

          <button
            onClick={() => setIsUnsubscribing(!isUnsubscribing)}
            className="text-neutral-500 hover:text-black underline text-[11px]"
          >
            {isUnsubscribing ? 'Return to Subscribe' : 'Manage Existing Subscription / Unsubscribe'}
          </button>
        </div>
      </div>
    </div>
  );
};
