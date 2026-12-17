import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Sparkles } from 'lucide-react';

const SKIN_TONES = [
  { name: 'Fair', hex: '#FBE0D0', undertone: 'cool', warmth: 0.9 },
  { name: 'Wheaty', hex: '#E8C0A8', undertone: 'neutral', warmth: 0.7 },
  { name: 'Dusky', hex: '#B87D5A', undertone: 'warm', warmth: 0.5 },
  { name: 'Deep', hex: '#7A4B32', undertone: 'warm', warmth: 0.3 },
];

const HAIR_TONES = [
  { name: 'Black', hex: '#1A1A2E' },
  { name: 'Dark Brown', hex: '#3B2A23' },
  { name: 'Brown', hex: '#6B4A2E' },
  { name: 'Blonde', hex: '#D4A85A' },
];

function hexToRgb(hex) {
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16),
  };
}

function getLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const a = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

function contrastRatio(hex1, hex2) {
  const l1 = getLuminance(hex1);
  const l2 = getLuminance(hex2);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

function getSuitabilityScore(palette, skinTone, hairTone) {
  if (!palette?.length) return { score: 0, matches: [] };

  const skinRgb = hexToRgb(skinTone.hex);
  const skinBrightness = getLuminance(skinTone.hex);

  const matches = palette.map((c) => {
    const cRgb = hexToRgb(c.hex);
    const cBrightness = getLuminance(c.hex);

    // Contrast with skin: too close = bad, balanced = good
    const skinCR = contrastRatio(c.hex, skinTone.hex);
    const idealCR = skinBrightness > 0.5 ? 3.5 : 2.5;
    const crScore = 1 - Math.min(Math.abs(skinCR - idealCR) / idealCR, 1);

    // Color distance from skin (avoid too-similar)
    const dist = Math.sqrt(
      Math.pow(cRgb.r - skinRgb.r, 2) +
      Math.pow(cRgb.g - skinRgb.g, 2) +
      Math.pow(cRgb.b - skinRgb.b, 2)
    ) / 441.67;

    // Color distance from hair (want some pop)
    const hairRgb = hexToRgb(hairTone.hex);
    const hairDist = Math.sqrt(
      Math.pow(cRgb.r - hairRgb.r, 2) +
      Math.pow(cRgb.g - hairRgb.g, 2) +
      Math.pow(cRgb.b - hairRgb.b, 2)
    ) / 441.67;

    const score = Math.round((crScore * 0.5 + Math.min(dist, 1) * 0.3 + Math.min(hairDist, 1) * 0.2) * 100);
    return { ...c, score, skinCR: skinCR.toFixed(2), dist: dist.toFixed(2) };
  });

  const avg = Math.round(matches.reduce((s, m) => s + m.score, 0) / matches.length);
  return { score: avg, matches };
}

export default function ColorMatchEngine({ palette }) {
  const [skinIdx, setSkinIdx] = useState(1);
  const [hairIdx, setHairIdx] = useState(0);

  const skin = SKIN_TONES[skinIdx];
  const hair = HAIR_TONES[hairIdx];
  const { score, matches } = getSuitabilityScore(palette, skin, hair);

  const verdict =
    score >= 75 ? { label: 'Excellent Match', color: 'text-green-600', bg: 'bg-green-50' } :
    score >= 55 ? { label: 'Good Match', color: 'text-yellow-600', bg: 'bg-yellow-50' } :
    score >= 35 ? { label: 'Average Match', color: 'text-orange-600', bg: 'bg-orange-50' } :
                  { label: 'Needs Adjustment', color: 'text-red-600', bg: 'bg-red-50' };

  return (
    <div className="card">
      <h3 className="text-xl font-display font-bold mb-4 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-brand-pink" /> Color Match Engine
      </h3>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Selectors */}
        <div className="space-y-4">
          <div>
            <label className="label-text flex items-center gap-2">
              <User className="w-4 h-4 text-brand-pink" /> Your Skin Tone
            </label>
            <div className="flex gap-2">
              {SKIN_TONES.map((t, i) => (
                <button
                  key={t.name}
                  onClick={() => setSkinIdx(i)}
                  className={`flex-1 flex flex-col items-center gap-1 p-2 rounded-xl border-2 transition ${
                    skinIdx === i ? 'border-brand-pink bg-brand-pink/5' : 'border-transparent hover:border-brand-peach'
                  }`}
                >
                  <div className="w-8 h-8 rounded-full border border-black/10" style={{ backgroundColor: t.hex }} />
                  <span className="text-xs font-semibold">{t.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="label-text">Your Hair Tone</label>
            <div className="flex gap-2">
              {HAIR_TONES.map((t, i) => (
                <button
                  key={t.name}
                  onClick={() => setHairIdx(i)}
                  className={`flex-1 flex flex-col items-center gap-1 p-2 rounded-xl border-2 transition ${
                    hairIdx === i ? 'border-brand-purple bg-brand-purple/5' : 'border-transparent hover:border-brand-peach'
                  }`}
                >
                  <div className="w-8 h-8 rounded-full border border-black/10" style={{ backgroundColor: t.hex }} />
                  <span className="text-xs font-semibold">{t.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className={`${verdict.bg} rounded-xl p-4 border border-black/5`}>
            <div className="flex items-baseline gap-2">
              <span className={`text-4xl font-display font-extrabold ${verdict.color}`}>{score}%</span>
              <span className={`font-semibold ${verdict.color}`}>{verdict.label}</span>
            </div>
            <p className="text-xs text-brand-dark/60 mt-1">
              {score >= 75 ? 'These colors complement your tones beautifully.' :
               score >= 55 ? 'These colors work well — a few could pop more.' :
               score >= 35 ? 'These colors are okay but could be boldened.' :
               'Consider adjusting palette for your tones.'}
            </p>
          </div>
        </div>

        {/* Per-color breakdown */}
        <div className="space-y-2">
          <div className="text-sm font-semibold text-brand-dark/70 mb-2">Per-color match:</div>
          {matches.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center gap-3 bg-brand-cream rounded-lg px-3 py-2"
            >
              <div className="w-8 h-8 rounded-full border border-black/10" style={{ backgroundColor: m.hex }} />
              <div className="flex-1">
                <div className="text-sm font-semibold">{m.name}</div>
                <div className="text-[10px] text-brand-dark/50">CR vs skin: {m.skinCR}</div>
              </div>
              <div className="w-24 h-2 bg-white rounded-full overflow-hidden">
                <div
                  className={`h-full ${m.score >= 75 ? 'bg-green-500' : m.score >= 55 ? 'bg-yellow-500' : m.score >= 35 ? 'bg-orange-500' : 'bg-red-500'}`}
                  style={{ width: `${m.score}%` }}
                />
              </div>
              <span className="text-xs font-bold w-10 text-right">{m.score}%</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}