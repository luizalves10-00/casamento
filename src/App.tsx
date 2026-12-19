import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { Gift, Globe, MapPin, MessageCircle } from 'lucide-react';
import { BookCover } from './components/BookCover';
import { Countdown } from './components/Countdown';
import { MusicButton } from './components/MusicButton';
import { Passarinho } from './components/Passarinho';
import { CONFIG } from './config/invite';

function RevealSection({
  children,
  delay = 0,
  style,
}: {
  children: ReactNode;
  delay?: number;
  style?: React.CSSProperties;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: 'easeOut' }}
      style={style}
    >
      {children}
    </motion.section>
  );
}

interface PillButtonProps {
  href: string;
  icon: ReactNode;
  label: string;
}

function PillButton({ href, icon, label }: PillButtonProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileTap={{ scale: 0.97 }}
      style={{
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        width: '100%',
        maxWidth: '320px',
        minHeight: '48px',
        margin: '0 auto',
        padding: '0 44px',
        borderRadius: '999px',
        border: '1px solid var(--salvia)',
        backgroundColor: 'rgba(255, 255, 255, 0.78)',
        color: 'var(--texto-principal)',
        textDecoration: 'none',
        fontSize: '0.84rem',
        fontWeight: 600,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        boxShadow: '0 4px 14px rgba(140, 155, 110, 0.1)',
      }}
    >
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '18px',
          display: 'flex',
          alignItems: 'center',
          color: 'var(--salvia-escuro)',
        }}
      >
        {icon}
      </span>
      <span style={{ width: '100%', textAlign: 'center' }}>{label}</span>
    </motion.a>
  );
}

export function App() {
  const [coverRemoved, setCoverRemoved] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const midPhotoRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: midPhotoRef,
    offset: ['start end', 'end start'],
  });
  const midPhotoY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-18, 18]
  );

  // Bloqueia rolagem enquanto a capa está fechada; desbloqueia ao abrir
  useEffect(() => {
    if (!coverRemoved) {
      document.body.classList.add('scroll-locked');
    } else {
      document.body.classList.remove('scroll-locked');
    }
    return () => document.body.classList.remove('scroll-locked');
  }, [coverRemoved]);

  // Preload da foto hero para entrada fluida
  useEffect(() => {
    const img = new Image();
    img.src = CONFIG.fotos.hero;
  }, []);

  const whatsappUrl = `https://wa.me/${CONFIG.acoes.whatsappNumero.replace(
    /\D/g,
    ''
  )}?text=${encodeURIComponent(CONFIG.acoes.whatsappMensagemPadrao)}`;

  return (
    <>
      {!coverRemoved && (
        <BookCover onOpenComplete={() => setCoverRemoved(true)} />
      )}

      <main className="invite-shell">
        {coverRemoved && CONFIG.capa.mostrarPassarinho && <Passarinho />}

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
          animate={
            coverRemoved
              ? { opacity: 1, scale: 1 }
              : { opacity: 0.96, scale: 0.98 }
          }
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          {/* 1. HERO: monograma + frase no topo, foto com degradê, nomes e "CONVIDAM VOCÊ" */}
          <section
            style={{
              paddingTop: '28px',
              textAlign: 'center',
            }}
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={coverRemoved ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{ padding: '0 20px 14px' }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-script)',
                  fontSize: '2.3rem',
                  color: '#4F5D3A',
                  lineHeight: 1.1,
                }}
              >
                {CONFIG.noivos.monograma}
              </div>
              <p
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: '#5A6450',
                  marginTop: '10px',
                }}
              >
                UM DIA QUE SERÁ INESQUECÍVEL
              </p>
            </motion.div>

            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '58dvh',
                minHeight: '390px',
                maxHeight: '540px',
                overflow: 'hidden',
              }}
            >
              <img
                src={CONFIG.fotos.hero}
                alt={`Foto de ${CONFIG.noivos.noiva} e ${CONFIG.noivos.noivo}`}
                width={900}
                height={1200}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center 12%',
                  display: 'block',
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, var(--fundo-topo) 0%, transparent 14%, transparent 72%, var(--fundo-topo) 100%)',
                }}
              />
            </div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={coverRemoved ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.65, delay: 0.25 }}
              style={{
                marginTop: '-58px',
                position: 'relative',
                zIndex: 2,
                padding: '0 20px 16px',
              }}
            >
              <h1
                style={{
                  fontFamily: 'var(--font-script)',
                  fontWeight: 400,
                  fontSize: 'clamp(3.1rem, 13vw, 4rem)',
                  lineHeight: 0.98,
                  color: '#4F5D3A',
                  display: 'inline-flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <span>{CONFIG.noivos.noiva}</span>
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic',
                    fontSize: '1.25rem',
                    color: '#5A6450',
                    margin: '2px 0',
                  }}
                >
                  &amp;
                </span>
                <span>{CONFIG.noivos.noivo}</span>
              </h1>
              <p
                style={{
                  fontSize: '0.74rem',
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: '#5A6450',
                  marginTop: '12px',
                }}
              >
                CONVIDAM VOCÊ
              </p>
            </motion.div>
          </section>

          {/* 2. Versículo / frase */}
          <RevealSection
            delay={0.15}
            style={{ padding: '12px 28px 28px', textAlign: 'center' }}
          >
            <p
              style={{
                fontSize: '1.12rem',
                fontStyle: 'italic',
                color: 'var(--texto-suave)',
              }}
            >
              {CONFIG.versiculo.texto}
            </p>
            <p
              style={{
                fontSize: '0.78rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--salvia-escuro)',
                marginTop: '6px',
              }}
            >
              {CONFIG.versiculo.referencia}
            </p>
          </RevealSection>

          {/* 3. Pais da noiva e do noivo (oculto se vazio) */}
          {(CONFIG.pais.noiva.length > 0 || CONFIG.pais.noivo.length > 0) && (
            <RevealSection
              style={{ padding: '14px 24px 26px', textAlign: 'center' }}
            >
              <p
                style={{
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--salvia-escuro)',
                  marginBottom: '18px',
                }}
              >
                {CONFIG.pais.titulo}
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '16px',
                  fontSize: '1.02rem',
                  color: 'var(--texto-principal)',
                }}
              >
                <div>
                  {CONFIG.pais.noiva.map((nome) => (
                    <p key={nome}>{nome}</p>
                  ))}
                </div>
                <div>
                  {CONFIG.pais.noivo.map((nome) => (
                    <p key={nome}>{nome}</p>
                  ))}
                </div>
              </div>
            </RevealSection>
          )}

          {/* 4. Nomes "Fernanda e Gustavo" em script com "e" desencontrado */}
          <RevealSection
            style={{ padding: '12px 20px 10px', textAlign: 'center' }}
          >
            <h1
              style={{
                fontFamily: 'var(--font-script)',
                fontWeight: 400,
                fontSize: 'clamp(3.1rem, 13vw, 4rem)',
                lineHeight: 1.05,
                color: 'var(--salvia-escuro)',
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <span>{CONFIG.noivos.noiva}</span>
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: '1.5rem',
                  color: 'var(--texto-suave)',
                  margin: '-6px 0 -4px',
                }}
              >
                e
              </span>
              <span>{CONFIG.noivos.noivo}</span>
            </h1>
          </RevealSection>

          {/* 5. "CONVIDAM PARA O SEU CASAMENTO" */}
          <RevealSection
            style={{ padding: '8px 24px 32px', textAlign: 'center' }}
          >
            <p
              style={{
                fontSize: '0.78rem',
                fontWeight: 600,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: 'var(--texto-suave)',
              }}
            >
              {CONFIG.convite.chamada}
            </p>
          </RevealSection>

          {/* 6. Segunda foto com degradê nas duas bordas e leve parallax */}
          <section
            ref={midPhotoRef}
            style={{
              position: 'relative',
              width: '100%',
              height: '520px',
              overflow: 'hidden',
              margin: '8px 0 24px',
            }}
          >
            <motion.img
              src={CONFIG.fotos.meio}
              alt={`${CONFIG.noivos.noiva} e ${CONFIG.noivos.noivo}`}
              loading="lazy"
              width={900}
              height={1100}
              style={{
                y: midPhotoY,
                width: '100%',
                height: '108%',
                objectFit: 'cover',
                objectPosition: 'center 12%',
                display: 'block',
                marginTop: '-2%',
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, var(--fundo-base) 0%, transparent 12%, transparent 86%, var(--fundo-base) 100%)',
                pointerEvents: 'none',
              }}
            />
          </section>

          {/* 7. DATA */}
          <RevealSection
            style={{ padding: '12px 28px 24px', textAlign: 'center' }}
          >
            <p
              style={{
                fontSize: '0.74rem',
                fontWeight: 600,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'var(--salvia-escuro)',
                marginBottom: '16px',
              }}
            >
              {CONFIG.convite.subtituloData}
            </p>

            <div
              style={{
                borderTop: '1px solid var(--linha-fina)',
                borderBottom: '1px solid var(--linha-fina)',
                padding: '18px 0',
                maxWidth: '300px',
                margin: '0 auto',
              }}
            >
              <div
                style={{
                  fontSize: '2.2rem',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  color: 'var(--texto-principal)',
                }}
              >
                {CONFIG.data.dia} | {CONFIG.data.mes} | {CONFIG.data.ano}
              </div>
              <div
                style={{
                  fontSize: '1.05rem',
                  color: 'var(--texto-suave)',
                  marginTop: '4px',
                  letterSpacing: '0.06em',
                }}
              >
                {CONFIG.data.diaSemana} · {CONFIG.data.horario}
              </div>
            </div>
          </RevealSection>

          {/* 8. LOCAL */}
          <RevealSection
            style={{ padding: '8px 28px 28px', textAlign: 'center' }}
          >
            <h2
              style={{
                fontSize: '1.5rem',
                fontWeight: 600,
                color: 'var(--salvia-escuro)',
                marginBottom: '6px',
              }}
            >
              {CONFIG.local.nome}
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--texto-suave)' }}>
              {CONFIG.local.enderecoLinha1}
            </p>
            <p style={{ fontSize: '1rem', color: 'var(--texto-suave)' }}>
              {CONFIG.local.enderecoLinha2}
            </p>
          </RevealSection>

          {/* 9. BOTÕES DE AÇÃO */}
          <RevealSection
            style={{ padding: '8px 24px 36px', textAlign: 'center' }}
          >
            <p
              style={{
                fontSize: '0.74rem',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--salvia-escuro)',
                marginBottom: '16px',
              }}
            >
              {CONFIG.acoes.titulo}
            </p>

            <div style={{ display: 'grid', gap: '12px' }}>
              <PillButton
                href={CONFIG.local.googleMapsUrl}
                icon={<MapPin size={18} />}
                label="Localização"
              />
              <PillButton
                href={whatsappUrl}
                icon={<MessageCircle size={18} />}
                label="Confirmação de Presença"
              />
              {CONFIG.acoes.listaPresentesUrl && (
                <PillButton
                  href={CONFIG.acoes.listaPresentesUrl}
                  icon={<Gift size={18} />}
                  label="Lista de Presentes"
                />
              )}
              {CONFIG.acoes.siteCasamentoUrl && (
                <PillButton
                  href={CONFIG.acoes.siteCasamentoUrl}
                  icon={<Globe size={18} />}
                  label="Site do Casamento"
                />
              )}
            </div>
          </RevealSection>

          {/* 10. CONTAGEM REGRESSIVA OPCIONAL */}
          {CONFIG.contagemRegressiva.ativo && (
            <RevealSection style={{ padding: '0 24px 40px' }}>
              <Countdown />
            </RevealSection>
          )}

          {/* 11. FOTO FINAL COM DEGRADÊ SUPERIOR E DESPEDIDA */}
          <section
            style={{
              position: 'relative',
              width: '100%',
              height: '520px',
              overflow: 'hidden',
            }}
          >
            <img
              src={CONFIG.fotos.final}
              alt={`${CONFIG.noivos.noiva} e ${CONFIG.noivos.noivo}`}
              loading="lazy"
              width={900}
              height={1100}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 10%',
                display: 'block',
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, var(--fundo-topo) 0%, transparent 14%, transparent 72%, rgba(34, 38, 30, 0.62) 100%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '32px',
                left: 0,
                right: 0,
                textAlign: 'center',
                color: '#FFFFFF',
                padding: '0 20px',
              }}
            >
              <p
                style={{
                  fontSize: '0.74rem',
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  marginBottom: '4px',
                  opacity: 0.92,
                }}
              >
                {CONFIG.rodape.despedida}
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-script)',
                  fontSize: '2.7rem',
                  lineHeight: 1.1,
                  textShadow: '0 2px 12px rgba(0, 0, 0, 0.35)',
                }}
              >
                {CONFIG.noivos.noiva} &amp; {CONFIG.noivos.noivo}
              </p>
            </div>
          </section>
        </motion.div>
      </main>

      {/* 12. BOTÃO FLUTUANTE OPCIONAL DE MÚSICA */}
      <MusicButton />
    </>
  );
}

export default App;
