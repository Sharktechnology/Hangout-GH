import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  FileText, 
  ExternalLink, 
  HelpCircle, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { StoryTimelineEvent, TimelineEventStatus } from '../../types';

interface StorySphereTimelineProps {
  timeline: StoryTimelineEvent[];
}

export const StorySphereTimeline: React.FC<StorySphereTimelineProps> = ({ timeline }) => {
  const [filter, setFilter] = useState<'all' | TimelineEventStatus>('all');

  const filteredEvents = filter === 'all'
    ? timeline
    : timeline.filter(e => e.status === filter);

  const getStatusBadge = (status: TimelineEventStatus) => {
    switch (status) {
      case 'confirmed':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-emerald-950/80 text-emerald-400 border border-emerald-800">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>CONFIRMED FACT</span>
          </span>
        );
      case 'developing':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-amber-950/80 text-amber-400 border border-amber-800 animate-pulse-subtle">
            <Clock className="w-3 h-3 text-amber-400" />
            <span>DEVELOPING UPDATE</span>
          </span>
        );
      case 'official-statement':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-blue-950/80 text-blue-400 border border-blue-800">
            <FileText className="w-3 h-3 text-blue-400" />
            <span>OFFICIAL DOCUMENT</span>
          </span>
        );
      case 'correction':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-rose-950/80 text-rose-400 border border-rose-800">
            <AlertCircle className="w-3 h-3 text-rose-400" />
            <span>EDITORIAL CORRECTION</span>
          </span>
        );
    }
  };

  return (
    <div className="bg-[#12141C] text-white rounded-3xl p-6 sm:p-10 border border-white/10 shadow-xl space-y-8">
      {/* Timeline Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#FF5A1F] mb-1">
            <ShieldCheck className="w-4 h-4 text-[#FF5A1F]" />
            <span>VERIFIED FACT-CHECKED CHRONOLOGY</span>
          </div>
          <h3 className="text-xl sm:text-3xl font-black font-display text-white">
            Chronological Story Arc & Verified Developments
          </h3>
          <p className="text-xs text-neutral-400 mt-1 max-w-xl">
            Each entry is reviewed by Hangout GH senior researchers with primary source citations.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
              filter === 'all'
                ? 'bg-[#FF5A1F] text-white'
                : 'bg-white/5 hover:bg-white/10 text-neutral-400'
            }`}
          >
            All ({timeline.length})
          </button>
          <button
            onClick={() => setFilter('confirmed')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
              filter === 'confirmed'
                ? 'bg-emerald-600 text-white'
                : 'bg-white/5 hover:bg-white/10 text-neutral-400'
            }`}
          >
            Confirmed Facts
          </button>
          <button
            onClick={() => setFilter('developing')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
              filter === 'developing'
                ? 'bg-amber-600 text-white'
                : 'bg-white/5 hover:bg-white/10 text-neutral-400'
            }`}
          >
            Developing
          </button>
          <button
            onClick={() => setFilter('official-statement')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
              filter === 'official-statement'
                ? 'bg-blue-600 text-white'
                : 'bg-white/5 hover:bg-white/10 text-neutral-400'
            }`}
          >
            Official Records
          </button>
        </div>
      </div>

      {/* Timeline Stream */}
      <div className="relative pl-6 sm:pl-8 border-l-2 border-white/15 space-y-10">
        {filteredEvents.map((event, index) => (
          <div key={event.id} className="relative group">
            {/* Timeline Dot Node */}
            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#12141C] border-2 border-[#FF5A1F] group-hover:scale-125 group-hover:bg-[#FF5A1F] transition-all shadow-[0_0_10px_rgba(255,90,31,0.5)]" />

            <div className="bg-white/5 hover:bg-white/8 p-5 sm:p-6 rounded-2xl border border-white/10 space-y-3 transition-all">
              {/* Header: Date + Status Badge */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#FF5A1F]">
                    {event.displayDate}
                  </span>
                  <span className="text-white/20">·</span>
                  <span className="font-mono text-[11px] text-neutral-400">
                    {event.timestamp}
                  </span>
                </div>

                <div>
                  {getStatusBadge(event.status)}
                </div>
              </div>

              {/* Title & Body */}
              <h4 className="text-base sm:text-lg font-bold font-display text-white group-hover:text-orange-300 transition-colors">
                {event.title}
              </h4>

              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans">
                {event.body}
              </p>

              {/* Verified Source Citation */}
              {event.sourceLabel && (
                <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-1.5 text-neutral-400">
                    <span className="font-semibold text-neutral-300">Verified Source:</span>
                    <span className="italic">{event.sourceLabel}</span>
                  </div>

                  {event.sourceUrl && (
                    <a
                      href={event.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-orange-400 hover:text-orange-300 font-semibold flex items-center gap-1 text-[11px]"
                    >
                      <span>View Primary Documentation</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
