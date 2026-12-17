import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

function hexToHsl(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)); break;
      case g: h = ((b - r) / d + 2); break;
      case b: h = ((r - g) / d + 4); break;
    }
    h *= 60;
  }
  return { h, s: s * 100, l: l * 100 };
}

function getLuminance(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const a = [r, g, b].map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

function contrastRatio(hex1, hex2) {
  const l1 = getLuminance(hex1);
  const l2 = getLuminance(hex2);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return ((bright + 0.05) / (dark + 0.05)).toFixed(2);
}

export default function ColorWheel({ palette }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const size = 280;
    const cx = size / 2;
    const cy = size / 2;
    const radius = size / 2 - 10;

    ctx.clearRect(0, 0, size, size);

    // Draw color wheel
    for (let angle = 0; angle < 360; angle += 1) {
      const startAngle = ((angle - 0.5) * Math.PI) / 180;
      const endAngle = ((angle + 0.5) * Math.PI) / 180;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      grad.addColorStop(0, `hsl(${angle}, 100%, 50%)`);
      grad.addColorStop(1, `hsl(${angle}, 100%, 35%)`);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
    }

    // Draw white center overlay for softness
    const centerGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    centerGrad.addColorStop(0, 'rgba(255,255,255,0.85)');
    centerGrad.addColorStop(0.4, 'rgba(255,255,255,0.15)');
    centerGrad.addColorStop(1, 'rgba(0,0,0,0.15)');
    ctx.fillStyle = centerGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();

    // Plot palette colors
    palette?.forEach((c) => {
      const { h, s, l } = hexToHsl(c.hex);
      const dist = (100 - l) / 100 * radius * 0.85;
      const angleRad = (h * Math.PI) / 180;
      const x = cx + Math.cos(angleRad) * dist;
      const y = cy + Math.sin(angleRad) * dist;

      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI * 2);
      ctx.fillStyle = c.hex;
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
    });
  }, [palette]);

  return (
    <div className="card">
      <h3 className="text-xl font-display font-bold mb-4">Color Harmony Wheel</h3>
      <div className="flex flex-col md:flex-row items-center gap-6">
        <canvas ref={canvasRef} width="280" height="280" className="rounded-full shadow-md" />

        <div className="flex-1 space-y-3">
          <div className="text-sm text-brand-dark/60">
            Colors plotted by hue & saturation. Closer dots = harmonious palette.
          </div>
          <div className="space-y-2">
            {palette?.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 bg-brand-cream rounded-lg px-3 py-2"
              >
                <div className="w-6 h-6 rounded-full border border-black/10" style={{ backgroundColor: c.hex }} />
                <span className="text-sm font-semibold flex-1">{c.name}</span>
                <span className="text-xs text-brand-dark/50">{c.hex}</span>
                <span className="text-xs font-semibold text-brand-purple">
                  CR vs white: {contrastRatio(c.hex, '#FFFFFF')}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}