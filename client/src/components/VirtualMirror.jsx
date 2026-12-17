import { motion } from 'framer-motion';

export default function VirtualMirror({
  pieces,
  moodVibe,
  gender = 'Female',
  hairstyle = 'Ponytail',
}) {
  const top = pieces?.top?.hex || '#F4C2C2';
  const bottom = pieces?.bottom?.hex || '#0F7C7B';
  const footwear = pieces?.footwear?.hex || '#D4AF37';
  const outerwear = pieces?.outerwear?.hex || '';
  const acc1 = pieces?.accessories?.[0]?.hex || '#FFD700';
  const acc2 = pieces?.accessories?.[1]?.hex || '#FFE4B5';

  const isMale = gender === 'Male';
  const skinLight = '#FDE4D4';
  const skinDark = '#E8B89A';
  const hairMain = isMale ? '#1A1614' : '#2C1A14';

  return (
    <div className="card overflow-hidden relative">
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-display font-bold flex items-center gap-2">
            ✨ Virtual Mirror Try-On
            <span className="text-xs font-normal text-brand-dark/50">
              ({gender} • {hairstyle})
            </span>
          </h3>
          <span className="text-xs bg-brand-pink/10 text-brand-pink font-semibold px-3 py-1 rounded-full">
            LIVE
          </span>
        </div>

        <div className="flex justify-center">
          <motion.svg
            animate={{ y: [0, -4, 0] }}
            transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
            viewBox="0 0 360 600"
            className="w-72 h-auto drop-shadow-xl"
          >
            <defs>
              <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={skinLight} />
                <stop offset="100%" stopColor={skinDark} />
              </linearGradient>
              <linearGradient id="hairGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={hairMain} />
                <stop offset="100%" stopColor="#120B08" />
              </linearGradient>
              <linearGradient id="topGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={top} />
                <stop offset="100%" stopColor={top} stopOpacity="0.82" />
              </linearGradient>
              <linearGradient id="bottomGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={bottom} />
                <stop offset="100%" stopColor={bottom} stopOpacity="0.84" />
              </linearGradient>
              <filter id="softGlow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <ellipse cx="180" cy="570" rx="85" ry="12" fill="#00000015" />

            {/* ===== HAIR BACK ===== */}
            {!isMale && hairstyle === 'Ponytail' && (
              <path
                d="M222 92 C250 118 262 185 250 270 C244 302 230 312 222 296 C232 248 232 182 208 126 Z"
                fill="url(#hairGrad)"
              />
            )}
            {!isMale && hairstyle === 'Bun' && (
              <circle cx="180" cy="34" r="22" fill="url(#hairGrad)" />
            )}

            {/* ===== LEGS ===== */}
            {!isMale ? (
              <>
                <path d="M154 415 C150 465 152 515 157 555 L173 555 C176 515 176 465 174 415 Z" fill="url(#skinGrad)" />
                <path d="M187 415 C183 465 185 515 190 555 L206 555 C210 515 210 465 208 415 Z" fill="url(#skinGrad)" />
              </>
            ) : (
              <>
                <path d="M148 405 L172 405 L168 555 L152 555 Z" fill="url(#skinGrad)" />
                <path d="M188 405 L212 405 L208 555 L192 555 Z" fill="url(#skinGrad)" />
              </>
            )}

            {/* ===== FOOTWEAR ===== */}
            <motion.g animate={{ y: [0, -1.5, 0] }} transition={{ repeat: Infinity, duration: 2.6 }}>
              <ellipse cx="164" cy="558" rx="22" ry="11" fill={footwear} />
              <ellipse cx="196" cy="558" rx="22" ry="11" fill={footwear} />
            </motion.g>

            {/* ===== BOTTOM ===== */}
            {!isMale ? (
              <>
                <path d="M136 290 L224 290 L248 415 C204 428 156 428 112 415 Z" fill="url(#bottomGrad)" />
                <path d="M136 290 L224 290 L226 304 L134 304 Z" fill="#00000014" />
              </>
            ) : (
              <path d="M136 290 L224 290 L228 410 L190 410 L180 345 L170 410 L132 410 Z" fill="url(#bottomGrad)" />
            )}

            {/* ===== LEFT ARM ===== */}
            <path d="M114 168 C106 212 106 262 112 300 C116 314 128 314 132 300 C138 262 138 212 134 170 Z" fill="url(#skinGrad)" />

            {/* ===== RIGHT ARM (slightly bent out to hold purse) ===== */}
            <path
              d="M246 168 C254 210 256 255 254 292 C252 308 240 310 236 296 C232 260 232 215 226 170 Z"
              fill="url(#skinGrad)"
            />

            {/* ===== OUTERWEAR ===== */}
            {outerwear && (
              <g opacity="0.93">
                <path d="M126 155 C104 178 96 235 98 318 L124 324 C126 245 132 198 144 174 Z" fill={outerwear} />
                <path d="M234 155 C256 178 264 235 262 318 L236 324 C234 245 228 198 216 174 Z" fill={outerwear} />
              </g>
            )}

            {/* ===== TOP ===== */}
            {isMale ? (
              <>
                <path d="M126 150 C154 134 206 134 234 150 L240 295 C208 308 152 308 120 295 Z" fill="url(#topGrad)" />
                <path d="M158 144 L180 168 L202 144 L190 136 L180 156 L170 136 Z" fill="#ffffff" opacity="0.92" />
                <line x1="180" y1="168" x2="180" y2="293" stroke="#00000022" strokeWidth="2.2" />
                <circle cx="180" cy="196" r="2.4" fill="#00000038" />
                <circle cx="180" cy="228" r="2.4" fill="#00000038" />
                <circle cx="180" cy="260" r="2.4" fill="#00000038" />
              </>
            ) : (
              <>
                <path d="M134 150 C150 136 210 136 226 150 L220 222 C214 244 202 252 194 252 C186 252 182 244 180 236 C178 244 174 252 166 252 C158 252 146 244 140 222 Z" fill="url(#topGrad)" />
                <path d="M154 146 C166 168 194 168 206 146 C194 158 166 158 154 146 Z" fill="url(#skinGrad)" />
                <path d="M136 244 C160 254 200 254 224 244 L226 256 C200 266 160 266 134 256 Z" fill="#00000014" />
              </>
            )}

            {/* ===== NECK ===== */}
            <path d="M166 122 C166 134 164 140 158 146 C168 156 192 156 202 146 C196 140 194 134 194 122 Z" fill="url(#skinGrad)" />

            {/* ===== HEAD & FACE ===== */}
            <g>
              <path d="M136 82 C136 48 154 30 180 30 C206 30 224 48 224 82 C224 110 208 134 180 142 C152 134 136 110 136 82 Z" fill="url(#skinGrad)" />
              <ellipse cx="134" cy="94" rx="7" ry="11" fill={skinDark} />
              <ellipse cx="226" cy="94" rx="7" ry="11" fill={skinDark} />

              {/* HAIR FRONT */}
              {isMale ? (
                <>
                  {hairstyle === 'Short Fade' && (
                    <path d="M136 78 C138 42 158 26 180 26 C204 26 222 44 224 78 C212 52 196 44 180 44 C162 44 148 52 136 78 Z" fill="url(#hairGrad)" />
                  )}
                  {hairstyle === 'Quiff' && (
                    <>
                      <path d="M136 76 C138 42 158 24 184 22 C212 22 226 42 224 78 C216 54 202 44 184 42 C170 46 160 58 136 76 Z" fill="url(#hairGrad)" />
                      <path d="M152 34 C172 16 202 18 216 38 C198 26 174 26 152 34 Z" fill="url(#hairGrad)" />
                    </>
                  )}
                </>
              ) : (
                <>
                  <path d="M132 90 C130 44 152 20 180 20 C210 20 230 44 228 90 C222 60 210 44 194 42 C184 60 156 70 140 64 C136 74 134 82 132 90 Z" fill="url(#hairGrad)" />
                  {hairstyle === 'Ponytail' && <circle cx="224" cy="64" r="7" fill={acc1} opacity="0.9" />}
                </>
              )}

              {/* Eyebrows */}
              <path d="M154 78 C162 73 170 73 176 77" stroke={hairMain} strokeWidth="2.4" fill="none" strokeLinecap="round" />
              <path d="M184 77 C190 73 198 73 206 78" stroke={hairMain} strokeWidth="2.4" fill="none" strokeLinecap="round" />

              {/* Eyes */}
              <motion.g
                animate={{ scaleY: [1, 1, 0.15, 1, 1] }}
                transition={{ repeat: Infinity, duration: 4.4, times: [0, 0.45, 0.5, 0.55, 1] }}
                style={{ transformOrigin: '180px 94px' }}
              >
                <ellipse cx="164" cy="94" rx="6.5" ry="4.8" fill="#ffffff" />
                <circle cx="164" cy="94" r="3.6" fill="#3A2216" />
                <circle cx="165.2" cy="92.8" r="1.1" fill="#ffffff" />
                <path d="M157 92 C162 87 168 87 172 92" stroke={hairMain} strokeWidth="2" fill="none" strokeLinecap="round" />

                <ellipse cx="196" cy="94" rx="6.5" ry="4.8" fill="#ffffff" />
                <circle cx="196" cy="94" r="3.6" fill="#3A2216" />
                <circle cx="197.2" cy="92.8" r="1.1" fill="#ffffff" />
                <path d="M188 92 C192 87 198 87 203 92" stroke={hairMain} strokeWidth="2" fill="none" strokeLinecap="round" />
              </motion.g>

              {/* Nose */}
              <path d="M180 100 C177 107 177 111 182 113" stroke={skinDark} strokeWidth="2" fill="none" strokeLinecap="round" />

              {/* Lips */}
              {isMale ? (
                <path d="M168 126 C175 131 185 131 192 126" stroke="#8E4B54" strokeWidth="2.6" fill="none" strokeLinecap="round" />
              ) : (
                <>
                  <path d="M166 124 C172 120 176 122 180 122 C184 122 188 120 194 124 C188 133 172 133 166 124 Z" fill="#C85A6A" />
                  <ellipse cx="150" cy="110" rx="9" ry="5.5" fill="#FF8FA3" opacity="0.25" />
                  <ellipse cx="210" cy="110" rx="9" ry="5.5" fill="#FF8FA3" opacity="0.25" />
                </>
              )}
            </g>

            {/* ===== NECKLACE + EARRINGS ===== */}
            {!isMale && (
              <>
                <motion.g animate={{ rotate: [-1.5, 1.5, -1.5] }} transition={{ repeat: Infinity, duration: 3.2 }} style={{ transformOrigin: '180px 158px' }}>
                  <path d="M160 160 C170 176 190 176 200 160" stroke={acc1} strokeWidth="2.2" fill="none" />
                  <circle cx="180" cy="177" r="5" fill={acc1} filter="url(#softGlow)" />
                </motion.g>
                <circle cx="134" cy="106" r="3.2" fill={acc1} />
                <circle cx="226" cy="106" r="3.2" fill={acc1} />
              </>
            )}

            {/* ===== PURSE HELD IN RIGHT HAND (fingers wrapping strap) ===== */}
            {!isMale ? (
              <motion.g animate={{ y: [0, -1.5, 0] }} transition={{ repeat: Infinity, duration: 3 }}>
                {/* Purse handle / strap */}
                <path
                  d="M244 268 C246 252 258 250 262 264"
                  stroke={acc2}
                  strokeWidth="3.5"
                  fill="none"
                  strokeLinecap="round"
                />
                {/* Purse body hanging from hand */}
                <rect x="236" y="266" width="34" height="34" rx="7" fill={acc2} />
                <rect x="246" y="276" width="15" height="4" rx="2" fill="#ffffff55" />
                {/* Hand/fingers gripping the strap */}
                <ellipse cx="244" cy="262" rx="6.5" ry="5.5" fill="url(#skinGrad)" stroke={skinDark} strokeWidth="1" />
                <path d="M240 260 C243 258 247 258 249 260" stroke={skinDark} strokeWidth="1.2" fill="none" strokeLinecap="round" />
              </motion.g>
            ) : (
              <g>
                <rect x="106" y="302" width="17" height="21" rx="4" fill="#262626" />
                <circle cx="114.5" cy="312.5" r="5.8" fill={acc1} />
              </g>
            )}

            {/* Sparkles */}
            {[0, 1, 2].map((i) => (
              <motion.circle
                key={i}
                cx={56 + i * 124}
                cy={120 + (i % 2) * 70}
                r="2.2"
                fill={acc1}
                animate={{ opacity: [0, 1, 0], scale: [0, 1.6, 0] }}
                transition={{ repeat: Infinity, duration: 2.6, delay: i * 0.7 }}
              />
            ))}
          </motion.svg>
        </div>

        <p className="text-center text-sm text-brand-dark/60 mt-3 italic">
          {moodVibe || 'Styled live by AI • Colors matched to your palette'}
        </p>
      </div>
    </div>
  );
}