import React, { useState } from 'react';
import { X, Ruler, CheckCircle, Info, Gem } from 'lucide-react';
import { StoreProduct } from '../../types/store';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
  product?: StoreProduct;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({
  isOpen,
  onClose,
  productName = 'Product',
  product
}) => {
  const [unit, setUnit] = useState<'inches' | 'cm'>('inches');
  const isJewelry = product?.category === 'jewelry-accessories';
  const isRing = product?.jewelryType === 'ring';
  const isNecklace = product?.jewelryType === 'necklace' || product?.jewelryType === 'pendant';
  const isBracelet = product?.jewelryType === 'bracelet';

  if (!isOpen) return null;

  const apparelSizeTable = [
    { size: 'S', chestIn: '38"', lengthIn: '27"', chestCm: '96 cm', lengthCm: '69 cm', recommendedChest: '34"–36"' },
    { size: 'M', chestIn: '41"', lengthIn: '28"', chestCm: '104 cm', lengthCm: '72 cm', recommendedChest: '37"–39"' },
    { size: 'L', chestIn: '44"', lengthIn: '29.5"', chestCm: '112 cm', lengthCm: '75 cm', recommendedChest: '40"–42"' },
    { size: 'XL', chestIn: '47"', lengthIn: '30.5"', chestCm: '120 cm', lengthCm: '78 cm', recommendedChest: '43"–45"' },
    { size: '2XL', chestIn: '50"', lengthIn: '31.5"', chestCm: '128 cm', lengthCm: '80 cm', recommendedChest: '46"–49"' },
  ];

  const ringSizeTable = [
    { usSize: 'US 6', diameterMm: '16.5 mm', circMm: '51.9 mm', ukLetter: 'L 1/2' },
    { usSize: 'US 7', diameterMm: '17.3 mm', circMm: '54.4 mm', ukLetter: 'N 1/2' },
    { usSize: 'US 8', diameterMm: '18.1 mm', circMm: '57.0 mm', ukLetter: 'P 1/2' },
    { usSize: 'US 9', diameterMm: '19.0 mm', circMm: '59.5 mm', ukLetter: 'R 1/2' },
    { usSize: 'US 10', diameterMm: '19.8 mm', circMm: '62.1 mm', ukLetter: 'T 1/2' },
    { usSize: 'US 11', diameterMm: '20.6 mm', circMm: '64.6 mm', ukLetter: 'V 1/2' },
  ];

  const necklaceLengthGuide = [
    { length: '16" (40cm)', name: 'Choker Length', drape: 'Rests tight against base of throat; visible above most high necklines.' },
    { length: '18" (45cm)', name: 'Princess / Standard', drape: 'Rests gracefully over the collarbone; the most universally versatile length.' },
    { length: '20" (50cm)', name: 'Matinee', drape: 'Falls 2 inches below the collarbone; flattering with open collars, v-necks, or sweaters.' },
    { length: '24" (60cm)', name: 'Opera', drape: 'Rests at or below the sternum; dramatic drape for ceremonial robes or evening galas.' }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-neutral-900 border border-white/10 rounded-2xl p-6 sm:p-8 text-white shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#FF5A1F]/20 border border-[#FF5A1F]/30 flex items-center justify-center text-[#FF5A1F]">
              {isJewelry ? <Gem className="w-5 h-5 text-amber-400" /> : <Ruler className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="text-lg font-bold">
                {isJewelry ? 'Jewelry Sizing & Drape Guide' : 'Size & Fit Guide'}
              </h3>
              <p className="text-xs text-neutral-400">{product?.name || productName}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* RING SIZING */}
        {isRing ? (
          <div className="space-y-4">
            <span className="text-xs text-neutral-400 font-mono">INTERNATIONAL RING SIZING TABLE</span>
            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left text-xs">
                <thead className="bg-neutral-800/80 text-neutral-300 font-mono uppercase text-[11px]">
                  <tr>
                    <th className="py-3 px-4">US Size</th>
                    <th className="py-3 px-4">Inside Diameter</th>
                    <th className="py-3 px-4">Inside Circumference</th>
                    <th className="py-3 px-4">UK / Ghana Equivalent</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {ringSizeTable.map(r => (
                    <tr key={r.usSize} className="hover:bg-white/5">
                      <td className="py-3 px-4 font-bold text-amber-400 font-mono">{r.usSize}</td>
                      <td className="py-3 px-4 font-mono">{r.diameterMm}</td>
                      <td className="py-3 px-4 font-mono">{r.circMm}</td>
                      <td className="py-3 px-4 text-neutral-300">{r.ukLetter}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 rounded-xl bg-neutral-800/50 border border-white/5 space-y-1.5 text-xs text-neutral-300">
              <strong className="text-white block">How to find your ring size:</strong>
              <p className="text-neutral-400 leading-relaxed">
                Wrap a strip of paper snugly around the base of your chosen finger. Mark the point where the paper overlaps and measure the millimeters with a ruler to find your Inside Circumference.
              </p>
            </div>
          </div>
        ) : isNecklace ? (
          <div className="space-y-4">
            <span className="text-xs text-neutral-400 font-mono">NECKLACE &amp; CHAIN DRAPE GUIDE</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {necklaceLengthGuide.map(n => (
                <div key={n.length} className="p-3.5 rounded-xl bg-neutral-800/50 border border-white/5 space-y-1">
                  <span className="font-mono font-bold text-amber-400 block">{n.length}</span>
                  <span className="font-bold text-white block">{n.name}</span>
                  <p className="text-[11px] text-neutral-400 leading-relaxed">{n.drape}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* APPAREL SIZING */
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-neutral-400 font-mono">GARMENT MEASUREMENTS TABLE</span>
              <div className="flex items-center bg-neutral-800 p-1 rounded-lg border border-white/10 text-xs font-bold">
                <button
                  onClick={() => setUnit('inches')}
                  className={`px-3 py-1 rounded-md transition-all ${
                    unit === 'inches' ? 'bg-[#FF5A1F] text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Inches (in)
                </button>
                <button
                  onClick={() => setUnit('cm')}
                  className={`px-3 py-1 rounded-md transition-all ${
                    unit === 'cm' ? 'bg-[#FF5A1F] text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Centimeters (cm)
                </button>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left text-xs">
                <thead className="bg-neutral-800/80 text-neutral-300 font-mono uppercase text-[11px]">
                  <tr>
                    <th className="py-3 px-4">Size</th>
                    <th className="py-3 px-4">Chest Width</th>
                    <th className="py-3 px-4">Body Length</th>
                    <th className="py-3 px-4">Best Fit For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-sans">
                  {apparelSizeTable.map(row => (
                    <tr key={row.size} className="hover:bg-white/5 transition-colors">
                      <td className="py-3 px-4 font-bold text-[#FF5A1F]">{row.size}</td>
                      <td className="py-3 px-4 font-mono">{unit === 'inches' ? row.chestIn : row.chestCm}</td>
                      <td className="py-3 px-4 font-mono">{unit === 'inches' ? row.lengthIn : row.lengthCm}</td>
                      <td className="py-3 px-4 text-neutral-400">{row.recommendedChest}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-neutral-800/50 border border-white/5 space-y-2">
                <div className="flex items-center gap-1.5 font-bold text-white">
                  <Info className="w-4 h-4 text-orange-400" />
                  <span>How To Measure</span>
                </div>
                <ul className="text-neutral-400 space-y-1 leading-relaxed list-disc list-inside">
                  <li><strong className="text-neutral-200">Chest:</strong> Measure flat across garment 1 inch below armholes, multiplied by 2.</li>
                  <li><strong className="text-neutral-200">Length:</strong> Measure from highest shoulder point down to bottom hem.</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-neutral-800/50 border border-white/5 space-y-2">
                <div className="flex items-center gap-1.5 font-bold text-white">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Fit Recommendation</span>
                </div>
                <p className="text-neutral-400 leading-relaxed">
                  Our 220 GSM heavyweight shirts follow a contemporary relaxed unisex streetwear silhouette.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-white text-neutral-900 font-bold text-xs hover:bg-neutral-200 transition-colors"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
