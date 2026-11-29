import React from 'react';
import { Camera, ArrowLeft, Clock, MapPin, Eye } from 'lucide-react';
import { AUTHORS } from '../../data/mockData';

interface PhotoEssayViewProps {
  onBack: () => void;
}

export const PhotoEssayView: React.FC<PhotoEssayViewProps> = ({ onBack }) => {
  const photoStories = [
    {
      title: 'Dawn on the Gulf of Guinea: The Fishermen of Jamestown',
      caption: 'Before the sun rises over Accra, traditional wooden canoes launch through breaking Atlantic surf, continuing centuries-old Ga maritime customs.',
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
      location: 'Jamestown Beach, Accra',
      photographer: 'Ama Osei-Agyeman'
    },
    {
      title: 'The Sacred Weft: Bonwire Loom Sanctuaries',
      caption: 'In the Ashanti forest belt, master weavers manipulate shuttle bobbins with millimeter precision, transferring oral folklore into dyed silk.',
      image: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1200&q=80',
      location: 'Bonwire, Ashanti Region',
      photographer: 'Nana Akua Danso'
    },
    {
      title: 'Nightfall at Makola: The Commerce That Never Sleeps',
      caption: 'Neon signage and incandescent bulbs illuminate the bustling lanes of West Africa’s most famous trade bazaar.',
      image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
      location: 'Makola Market, Central Accra',
      photographer: 'Kofi Mensah-Arthur'
    }
  ];

  return (
    <div className="bg-[#0F1014] text-white min-h-screen py-10 animate-fadeIn">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-semibold text-neutral-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        {/* Title Header */}
        <div className="border-b border-white/10 pb-8 space-y-3">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#FF5A1F]">
            <Camera className="w-4 h-4" />
            <span>VISUAL JOURNALISM · PHOTO ESSAY</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-display text-white">
            Light & Lineage: A Visual Chronicle of Modern Ghana
          </h1>
          <p className="text-sm text-neutral-300 max-w-2xl leading-relaxed font-sans">
            High-fidelity photographic journalism capturing the textures, communities, and creative expressions shaping contemporary Ghanaian life.
          </p>
        </div>

        {/* Photo narrative stack */}
        <div className="space-y-16">
          {photoStories.map((story, i) => (
            <figure key={i} className="space-y-4 rounded-3xl overflow-hidden bg-white/5 border border-white/10 p-4 sm:p-6">
              <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-black">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="pt-2 space-y-2">
                <div className="flex items-center justify-between text-xs text-orange-400 font-mono">
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {story.location}</span>
                  <span>Photo by {story.photographer}</span>
                </div>
                <h3 className="font-bold text-xl font-display text-white">{story.title}</h3>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans">{story.caption}</p>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
};
