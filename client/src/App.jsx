import { useState, useRef } from 'react';
import { Shirt, Sparkles, CloudSun, Heart, Copy, Check, Loader2, Palette, History, Trash2, MessageCircle, Send, Download, X, Users, Scissors } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import html2canvas from 'html2canvas';
import { generateOutfit } from './utils/api';
import ColorWheel from './components/ColorWheel';
import VirtualMirror from './components/VirtualMirror';
import ColorMatchEngine from './components/ColorMatchEngine';

const OCCASIONS = ['Wedding', 'Office', 'Casual Outing', 'Date Night', 'Party', 'Interview', 'Beach Day', 'Festival'];
const WEATHERS = ['Hot & Sunny', 'Warm & Humid', 'Cool & Breezy', 'Cold & Rainy', 'Cold & Dry'];
const MOODS = ['Confident', 'Relaxed', 'Playful', 'Romantic', 'Bold', 'Minimal', 'Energetic'];
const GENDERS = ['Female', 'Male'];
const HAIRSTYLES = { Female: ['Ponytail', 'Bun'], Male: ['Short Fade', 'Quiff'] };

export default function App() {
  const [occasion, setOccasion] = useState('Wedding');
  const [weather, setWeather] = useState('Warm & Humid');
  const [mood, setMood] = useState('Confident');
  const [gender, setGender] = useState('Female');
  const [hairstyle, setHairstyle] = useState('Ponytail');
  const [loading, setLoading] = useState(false);
  const [outfit, setOutfit] = useState(null);
  const [error, setError] = useState('');
  const [copiedHex, setCopiedHex] = useState('');
  const [downloading, setDownloading] = useState(false);
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem('stylesense-history') || '[]'); } catch { return []; }
  });
  const [chatQ, setChatQ] = useState('');
  const [chatA, setChatA] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const moodRef = useRef(null);

  const hairOptions = HAIRSTYLES[gender];

  const changeGender = (g) => {
    setGender(g);
    setHairstyle(HAIRSTYLES[g][0]);
  };

  const saveHistory = (data, meta) => {
    const updated = [{ id: Date.now(), meta, outfit: data }, ...history].slice(0, 8);
    setHistory(updated);
    localStorage.setItem('stylesense-history', JSON.stringify(updated));
  };

  const deleteOne = (id) => {
    const updated = history.filter((e) => e.id !== id);
    setHistory(updated);
    localStorage.setItem('stylesense-history', JSON.stringify(updated));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('stylesense-history');
  };

  const handleGenerate = async () => {
    setLoading(true); setError(''); setOutfit(null); setChatA('');
    try {
      const data = await generateOutfit({ occasion, weather, mood, personType: gender });
      setOutfit(data);
      saveHistory(data, { occasion, weather, mood, personType: gender });
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const copyHex = (hex) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(''), 1500);
  };

  const handleSurprise = () => {
    const rg = GENDERS[Math.floor(Math.random() * GENDERS.length)];
    const opts = HAIRSTYLES[rg];
    setOccasion(OCCASIONS[Math.floor(Math.random() * OCCASIONS.length)]);
    setWeather(WEATHERS[Math.floor(Math.random() * WEATHERS.length)]);
    setMood(MOODS[Math.floor(Math.random() * MOODS.length)]);
    setGender(rg);
    setHairstyle(opts[Math.floor(Math.random() * opts.length)]);
  };

  const askStylist = async () => {
    if (!chatQ.trim() || !outfit) return;
    setChatLoading(true); setChatA('');
    try {
      const res = await fetch('https://stylesense-ai-server.onrender.com/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ outfit, question: chatQ }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Chat failed');
      setChatA(data.answer);
    } catch (err) {
      setChatA('Sorry, could not get answer: ' + err.message);
    } finally {
      setChatLoading(false);
    }
  };

  const downloadMoodboard = async () => {
    if (!moodRef.current || !outfit) return;
    setDownloading(true);
    try {
      const canvas = await html2canvas(moodRef.current, { backgroundColor: '#FFF5F0', scale: 2, useCORS: true });
      const link = document.createElement('a');
      link.download = `stylesense-${(outfit.outfitName || 'outfit').replace(/[^a-z0-9]/gi, '-').toLowerCase()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (e) {
      console.error('Download failed:', e);
      setError('Could not download moodboard. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <header className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-4">
            <Sparkles className="w-4 h-4 text-brand-pink" />
            <span className="text-sm font-semibold text-brand-dark/70">AI Fashion Stylist</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-display font-extrabold text-brand-dark mb-3">
            StyleSense <span className="text-brand-pink">AI</span>
          </h1>
          <p className="text-brand-dark/60 max-w-xl mx-auto">
            Tell us your gender, occasion, weather, and mood — get a complete outfit with a color palette.
          </p>
        </header>

        <div className="card mb-8">
          <div className="mb-6">
            <label className="label-text flex items-center gap-2">
              <Users className="w-4 h-4 text-brand-pink" /> Gender
            </label>
            <div className="flex flex-wrap gap-2">
              {GENDERS.map((g) => (
                <button key={g} onClick={() => changeGender(g)}
                  className={`px-5 py-2 rounded-xl text-sm font-semibold border-2 transition ${gender === g ? 'bg-brand-pink text-white border-brand-pink shadow-md' : 'bg-white text-brand-dark/70 border-brand-peach/40 hover:border-brand-pink'}`}>
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="label-text flex items-center gap-2">
              <Scissors className="w-4 h-4 text-brand-purple" /> Hairstyle
            </label>
            <div className="flex flex-wrap gap-2">
              {hairOptions.map((h) => (
                <button key={h} onClick={() => setHairstyle(h)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold border-2 transition ${hairstyle === h ? 'bg-brand-purple text-white border-brand-purple shadow-md' : 'bg-white text-brand-dark/70 border-brand-peach/40 hover:border-brand-purple'}`}>
                  {h}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="label-text flex items-center gap-2"><Shirt className="w-4 h-4 text-brand-pink" /> Occasion</label>
              <select className="input-field" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
                {OCCASIONS.map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label className="label-text flex items-center gap-2"><CloudSun className="w-4 h-4 text-brand-pink" /> Weather</label>
              <select className="input-field" value={weather} onChange={(e) => setWeather(e.target.value)}>
                {WEATHERS.map((w) => <option key={w}>{w}</option>)}
              </select>
            </div>
            <div>
              <label className="label-text flex items-center gap-2"><Heart className="w-4 h-4 text-brand-pink" /> Mood</label>
              <select className="input-field" value={mood} onChange={(e) => setMood(e.target.value)}>
                {MOODS.map((m) => <option key={m}>{m}</option>)}
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button onClick={handleGenerate} disabled={loading} className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-60">
              {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Styling...</> : <><Sparkles className="w-5 h-5" /> Generate Outfit</>}
            </button>
            <button onClick={handleSurprise} className="px-6 py-3 rounded-xl border-2 border-brand-purple/30 text-brand-purple font-semibold hover:bg-brand-purple/5 transition">
              Surprise Me
            </button>
          </div>
        </div>

        {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6">{error}</div>}

        <AnimatePresence>
          {outfit && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-6">
              <div ref={moodRef} className="space-y-6 p-4 rounded-2xl bg-brand-cream">
                <div className="card flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-display font-bold text-brand-dark mb-2">{outfit.outfitName}</h2>
                    <p className="text-brand-dark/70">{outfit.summary}</p>
                  </div>
                  <button onClick={downloadMoodboard} disabled={downloading} className="btn-primary flex items-center gap-2 whitespace-nowrap disabled:opacity-60">
                    {downloading ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</> : <><Download className="w-4 h-4" /> Download PNG</>}
                  </button>
                </div>

                <VirtualMirror pieces={outfit.pieces} moodVibe={outfit.moodVibe} gender={gender} hairstyle={hairstyle} />

                <div className="card">
                  <h3 className="text-xl font-display font-bold mb-4 flex items-center gap-2">
                    <Palette className="w-5 h-5 text-brand-pink" /> Color Palette
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                    {outfit.colorPalette?.map((c, i) => (
                      <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.08 }} onClick={() => copyHex(c.hex)} className="cursor-pointer">
                        <div className="h-24 rounded-xl shadow-md border border-black/5" style={{ backgroundColor: c.hex }} />
                        <div className="mt-2 text-sm font-semibold text-brand-dark">{c.name}</div>
                        <div className="text-xs text-brand-dark/50 flex items-center gap-1">
                          {copiedHex === c.hex ? <><Check className="w-3 h-3 text-green-600" /> Copied!</> : <><Copy className="w-3 h-3" /> {c.hex}</>}
                        </div>
                        <div className="text-[10px] uppercase tracking-wider text-brand-purple font-semibold mt-1">{c.role}</div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="mt-4 text-sm text-brand-dark/60"><strong>Harmony:</strong> {outfit.colorHarmony}</div>
                </div>

                <ColorWheel palette={outfit.colorPalette} />
                <ColorMatchEngine palette={outfit.colorPalette} />

                <div className="grid md:grid-cols-2 gap-4">
                  {['top', 'bottom', 'footwear', 'outerwear'].map((key) => {
                    const piece = outfit.pieces?.[key];
                    if (!piece) return null;
                    return (
                      <div key={key} className="card flex items-center gap-4">
                        <div className="w-16 h-16 rounded-xl flex-shrink-0 border border-black/5" style={{ backgroundColor: piece.hex }} />
                        <div>
                          <div className="text-xs uppercase tracking-wider text-brand-dark/50 font-semibold">{key}</div>
                          <div className="font-semibold text-brand-dark">{piece.item}</div>
                          <div className="text-sm text-brand-dark/60">{piece.color}{piece.fabric ? ` • ${piece.fabric}` : ''}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {outfit.pieces?.accessories?.length > 0 && (
                  <div className="card">
                    <h3 className="text-xl font-display font-bold mb-3">Accessories</h3>
                    <div className="flex flex-wrap gap-3">
                      {outfit.pieces.accessories.map((a, i) => (
                        <div key={i} className="flex items-center gap-2 bg-brand-cream px-3 py-2 rounded-lg">
                          <div className="w-6 h-6 rounded-full border border-black/10" style={{ backgroundColor: a.hex }} />
                          <span className="text-sm font-semibold">{a.item}</span>
                          <span className="text-xs text-brand-dark/50">{a.color}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="card">
                  <div className="mb-4">
                    <span className="text-sm font-semibold text-brand-purple">Mood Vibe: </span>
                    <span className="text-brand-dark/70">{outfit.moodVibe}</span>
                  </div>
                  <h3 className="text-lg font-display font-bold mb-2">Styling Tips</h3>
                  <ul className="space-y-1">
                    {outfit.stylingTips?.map((tip, i) => (
                      <li key={i} className="text-brand-dark/70 text-sm flex gap-2">
                        <span className="text-brand-pink">•</span> {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-display font-bold mb-3 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-brand-pink" /> Ask Stylist
                </h3>
                <div className="flex gap-2">
                  <input type="text" value={chatQ} onChange={(e) => setChatQ(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && askStylist()}
                    placeholder="e.g., Can I swap heels for flats?" className="input-field flex-1" />
                  <button onClick={askStylist} disabled={chatLoading} className="btn-primary px-5 flex items-center gap-1 disabled:opacity-60">
                    {chatLoading ? '...' : <><Send className="w-4 h-4" /> Ask</>}
                  </button>
                </div>
                {chatA && (
                  <div className="mt-3 p-3 bg-brand-cream rounded-xl text-sm text-brand-dark/80 border border-brand-peach/40">
                    <strong className="text-brand-purple">Stylist:</strong> {chatA}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {history.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-display font-bold flex items-center gap-2">
                <History className="w-6 h-6 text-brand-pink" /> Recent Looks
              </h2>
              <button onClick={clearHistory} className="text-sm text-brand-dark/50 hover:text-red-600 flex items-center gap-1">
                <Trash2 className="w-4 h-4" /> Clear All
              </button>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {history.map((entry) => (
                <div key={entry.id} className="relative">
                  <button onClick={() => setOutfit(entry.outfit)} className="card text-left hover:shadow-xl transition w-full">
                    <div className="font-display font-bold text-brand-dark mb-1 truncate pr-6">{entry.outfit.outfitName}</div>
                    <div className="text-xs text-brand-dark/50 mb-3">{entry.meta.occasion} • {entry.meta.mood}</div>
                    <div className="flex gap-1">
                      {entry.outfit.colorPalette?.slice(0, 5).map((c, i) => (
                        <div key={i} className="w-6 h-6 rounded-full border border-black/5" style={{ backgroundColor: c.hex }} />
                      ))}
                    </div>
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); deleteOne(entry.id); }}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white border border-brand-peach/40 text-brand-dark/50 hover:bg-red-50 hover:text-red-600 hover:border-red-300 flex items-center justify-center transition shadow-sm"
                    title="Delete this look">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
