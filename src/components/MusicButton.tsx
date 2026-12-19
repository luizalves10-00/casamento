import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { CONFIG } from '../config/invite';

export function MusicButton() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!CONFIG.musica.arquivoUrl) return;
    const audio = new Audio(CONFIG.musica.arquivoUrl);
    audio.loop = true;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  if (!CONFIG.musica.arquivoUrl) {
    return null;
  }

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <button
      type="button"
      onClick={togglePlay}
      aria-label={isPlaying ? 'Pausar música' : 'Tocar música'}
      aria-pressed={isPlaying}
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: 50,
        width: '46px',
        height: '46px',
        borderRadius: '50%',
        border: '1px solid rgba(140, 155, 110, 0.45)',
        backgroundColor: 'rgba(255, 255, 255, 0.92)',
        color: 'var(--salvia-escuro)',
        boxShadow: '0 6px 20px rgba(47, 51, 43, 0.16)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
      }}
    >
      {isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
    </button>
  );
}
