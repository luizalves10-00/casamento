import { useState, type KeyboardEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CONFIG } from '../config/invite';

interface BookCoverProps {
  onOpenComplete: () => void;
}

export function BookCover({ onOpenComplete }: BookCoverProps) {
  const [isOpening, setIsOpening] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        display: 'flex',
        justifyContent: 'center',
        perspective: '1200px',
        pointerEvents: isOpening ? 'none' : 'auto',
      }}
    >
      {/* Foto fixa atrás da capa: permanece parada e some suavemente logo no início da abertura */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={{ opacity: isOpening ? 0 : 1 }}
        transition={{ duration: 0.4, delay: isOpening ? 0.15 : 0, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            width: '180px',
            height: '238px',
            borderRadius: '50%',
            overflow: 'hidden',
            transform: 'translateY(18px)',
          }}
        >
          <img
            src={CONFIG.fotos.hero}
            alt={`${CONFIG.noivos.noiva} e ${CONFIG.noivos.noivo}`}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 14%',
              display: 'block',
            }}
          />
        </div>
      </motion.div>

      <motion.div
        role="button"
        tabIndex={0}
        aria-label={`${CONFIG.noivos.monograma} — ${CONFIG.capa.toqueParaAbrir}`}
        onClick={handleOpen}
        onKeyDown={handleKeyDown}
        initial={{ rotateY: 0, opacity: 1 }}
        animate={
          isOpening
            ? shouldReduceMotion
              ? { opacity: 0 }
              : { rotateY: -110, opacity: 0.92 }
            : { rotateY: 0, opacity: 1 }
        }
        transition={{
          duration: shouldReduceMotion ? 0.55 : 1.4,
          ease: 'easeInOut',
        }}
        onAnimationComplete={() => {
          if (isOpening) {
            onOpenComplete();
          }
        }}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '480px',
          height: '100dvh',
          transformOrigin: 'left center',
          transformStyle: 'preserve-3d',
          cursor: 'pointer',
          backgroundColor: '#8C9B6E',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '12px 0 36px rgba(32, 38, 22, 0.35)',
          WebkitMaskImage:
            'radial-gradient(ellipse 88px 117px at 50% calc(50% + 18px), transparent 98%, black 100%)',
          maskImage:
            'radial-gradient(ellipse 88px 117px at 50% calc(50% + 18px), transparent 98%, black 100%)',
        }}
      >
        {/* Textura de papel artesanal + nervuras em alto-relevo como na referência */}
        <svg
          aria-hidden="true"
          viewBox="0 0 480 854"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
        >
          <defs>
            <filter id="paper-grain">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.8"
                numOctaves="3"
                result="noise"
              />
              <feDiffuseLighting
                in="noise"
                lightingColor="#FFFFFF"
                surfaceScale="1.2"
              >
                <feDistantLight azimuth="45" elevation="60" />
              </feDiffuseLighting>
            </filter>
          </defs>

          {/* Granulação fina do papel */}
          <rect
            width="480"
            height="854"
            filter="url(#paper-grain)"
            opacity="0.18"
            style={{ mixBlendMode: 'overlay' }}
          />

          {/* Nervuras / ranhuras em alto-relevo (sombra escura + brilho claro) */}
          <g
            fill="none"
            strokeLinecap="round"
            style={{
              filter:
                'drop-shadow(1.5px 1.5px 1px rgba(32, 40, 18, 0.55)) drop-shadow(-1px -1px 1px rgba(255, 255, 255, 0.32))',
            }}
          >
            {/* Canto superior esquerdo */}
            <path d="M-10 40 C 60 80, 95 160, 40 270" stroke="#7A8A5C" strokeWidth="3.5" />
            <path d="M25 -10 C 85 55, 130 140, 90 250" stroke="#7A8A5C" strokeWidth="3" />
            <path d="M75 -10 C 125 45, 165 115, 140 210" stroke="#7A8A5C" strokeWidth="2.5" />

            {/* Canto superior direito */}
            <path d="M490 60 C 415 110, 385 190, 445 310" stroke="#7A8A5C" strokeWidth="3.5" />
            <path d="M445 -10 C 385 65, 345 150, 395 270" stroke="#7A8A5C" strokeWidth="3" />
            <path d="M395 -10 C 350 55, 320 120, 350 220" stroke="#7A8A5C" strokeWidth="2.5" />

            {/* Laterais médias */}
            <path d="M-15 320 C 55 370, 75 470, 15 580" stroke="#7A8A5C" strokeWidth="3.5" />
            <path d="M15 360 C 75 415, 95 505, 45 610" stroke="#7A8A5C" strokeWidth="2.5" />
            <path d="M495 340 C 425 390, 405 490, 465 600" stroke="#7A8A5C" strokeWidth="3.5" />
            <path d="M465 380 C 405 435, 385 525, 435 630" stroke="#7A8A5C" strokeWidth="2.5" />

            {/* Parte inferior */}
            <path d="M-10 660 C 55 710, 85 780, 45 865" stroke="#7A8A5C" strokeWidth="3.5" />
            <path d="M45 690 C 105 745, 130 805, 105 865" stroke="#7A8A5C" strokeWidth="3" />
            <path d="M490 660 C 425 710, 395 780, 435 865" stroke="#7A8A5C" strokeWidth="3.5" />
            <path d="M435 690 C 375 745, 350 805, 375 865" stroke="#7A8A5C" strokeWidth="3" />
          </g>
        </svg>

        {/* Iluminação e sombreamento de profundidade da capa */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 28% 22%, rgba(255, 255, 255, 0.18) 0%, transparent 55%, rgba(36, 44, 22, 0.24) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Sombra crescente durante a abertura do livro */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: isOpening ? 0.45 : 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, rgba(20, 26, 12, 0.5) 0%, rgba(20, 26, 12, 0.15) 60%, transparent 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Moldura interna sutil */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '18px',
            border: '1px solid rgba(255, 255, 255, 0.32)',
            pointerEvents: 'none',
          }}
        />

        {/* Monograma F & G no topo em baixo-relevo */}
        <span
          style={{
            fontFamily: 'var(--font-script)',
            fontSize: '2.8rem',
            color: 'rgba(54, 65, 36, 0.62)',
            textShadow: '0 1px 1px rgba(255, 255, 255, 0.25)',
            marginBottom: '22px',
            userSelect: 'none',
          }}
        >
          {CONFIG.noivos.monograma}
        </span>

        {/* Janelinha oval ornamentada com arabescos barrocos em relevo */}
        <div
          style={{
            position: 'relative',
            width: '260px',
            height: '330px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 260 330"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
              filter:
                'drop-shadow(1.5px 2px 1.5px rgba(24, 30, 14, 0.58)) drop-shadow(-1px -1px 1px rgba(255, 255, 255, 0.32))',
            }}
          >
            {/* Aro oval principal */}
            <ellipse
              cx="130"
              cy="165"
              rx="92"
              ry="122"
              stroke="#5A693F"
              strokeWidth="5.5"
            />
            <ellipse
              cx="130"
              cy="165"
              rx="99"
              ry="129"
              stroke="#6E7D52"
              strokeWidth="2"
            />

            {/* Coroa de arabescos superior */}
            <path
              d="M130 14 C122 24, 122 34, 130 40 C138 34, 138 24, 130 14 Z"
              fill="#5A693F"
            />
            <path
              d="M130 38 C110 26, 94 34, 98 46 C102 54, 114 48, 118 42 M130 38 C150 26, 166 34, 162 46 C158 54, 146 48, 142 42"
              stroke="#5A693F"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M94 48 C78 44, 68 56, 76 66 C82 72, 92 64, 94 58 M166 48 C182 44, 192 56, 184 66 C178 72, 168 64, 166 58"
              stroke="#5A693F"
              strokeWidth="2.6"
              strokeLinecap="round"
            />

            {/* Coroa de arabescos inferior */}
            <path
              d="M130 316 C122 306, 122 296, 130 290 C138 296, 138 306, 130 316 Z"
              fill="#5A693F"
            />
            <path
              d="M130 292 C110 304, 94 296, 98 284 C102 276, 114 282, 118 288 M130 292 C150 304, 166 296, 162 284 C158 276, 146 282, 142 288"
              stroke="#5A693F"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M94 282 C78 286, 68 274, 76 264 C82 258, 92 266, 94 272 M166 282 C182 286, 192 274, 184 264 C178 258, 168 266, 166 272"
              stroke="#5A693F"
              strokeWidth="2.6"
              strokeLinecap="round"
            />

            {/* Arabescos laterais esquerdo e direito */}
            <path
              d="M16 165 C26 155, 34 155, 38 165 C34 175, 26 175, 16 165 Z"
              fill="#5A693F"
            />
            <path
              d="M36 150 C24 138, 28 122, 40 126 M36 180 C24 192, 28 208, 40 204"
              stroke="#5A693F"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d="M244 165 C234 155, 226 155, 222 165 C226 175, 234 175, 244 165 Z"
              fill="#5A693F"
            />
            <path
              d="M224 150 C236 138, 232 122, 220 126 M224 180 C236 192, 232 208, 220 204"
              stroke="#5A693F"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Texto discreto "Toque para abrir" com pulso suave */}
        <motion.p
          animate={
            shouldReduceMotion
              ? undefined
              : { opacity: [0.65, 1, 0.65] }
          }
          transition={{
            duration: 2.4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            marginTop: '28px',
            fontFamily: 'var(--font-serif)',
            fontSize: '0.82rem',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: '#FFFFFF',
          }}
        >
          {CONFIG.capa.toqueParaAbrir}
        </motion.p>
      </motion.div>
    </div>
  );
}
