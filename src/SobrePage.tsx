import { useRef, useEffect, useState } from 'react'

interface SobrePageProps {
  onBack: () => void
}

const SECTIONS = [
  {
    title: 'O que é o Quiz Educacional?',
    emoji: '📚',
    text: 'O Quiz Educacional é uma plataforma interativa criada para tornar o aprendizado mais dinâmico, divertido e eficiente. Por meio de quizzes temáticos, desafios e jogos educativos, estudantes podem testar e ampliar seus conhecimentos em diversas áreas do saber — do ensino fundamental ao preparatório para vestibulares.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=640&h=360&fit=crop&auto=format',
    imageAlt: 'Estudante lendo livros em biblioteca',
    flip: false,
  },
  {
    title: 'Como funciona o jogo?',
    emoji: '🎮',
    text: 'Nossa mecânica de jogo 2D inspirada em plataformers clássicos coloca o jogador no controle de um personagem que precisa completar fases usando blocos de comandos lógicos. O aluno monta um programa com ações como "Andar Frente", "Pular" e "Andar Trás", aprendendo lógica de programação enquanto avança pelas fases. Uma forma divertida de desenvolver o raciocínio computacional!',
    image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=640&h=360&fit=crop&auto=format',
    imageAlt: 'Programação lógica com blocos coloridos',
    flip: true,
  },
  {
    title: 'Para quem é feito?',
    emoji: '🎓',
    text: 'O Quiz Educacional foi desenvolvido para estudantes do ensino fundamental e médio, professores que buscam ferramentas inovadoras de avaliação, e também para adultos que desejam revisar conteúdos de forma leve e envolvente. A plataforma é acessível, responsiva e pensada para funcionar em qualquer dispositivo.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=640&h=360&fit=crop&auto=format',
    imageAlt: 'Sala de aula com alunos estudando',
    flip: false,
  },
  {
    title: 'Nossa equipe',
    emoji: '🏆',
    text: 'O projeto foi idealizado e desenvolvido por Ash, Mateus, Vinicius e Aléxia — estudantes apaixonados por tecnologia e educação. Acreditamos que aprender deve ser uma experiência prazerosa, e trabalhamos para criar um ambiente onde o conhecimento e a diversão caminhem juntos. Cada detalhe da plataforma foi pensado para engajar e motivar o estudante.',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=640&h=360&fit=crop&auto=format',
    imageAlt: 'Equipe de jovens colaborando em projeto',
    flip: true,
  },
]

function SectionCard({ section, index }: { section: typeof SECTIONS[0], index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 36,
        alignItems: 'center',
        marginBottom: 72,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.7s ease ${index * 0.1}s, transform 0.7s ease ${index * 0.1}s`,
      }}
    >
      {/* Text block */}
      <div style={{ order: section.flip ? 2 : 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
          <span style={{ fontSize: 28 }}>{section.emoji}</span>
          <h2 style={{
            fontFamily: 'Cinzel, serif',
            fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
            fontWeight: 800,
            color: '#0d5a7a',
            letterSpacing: '0.04em',
            margin: 0,
          }}>
            {section.title}
          </h2>
        </div>
        <div style={{
          width: 48, height: 2,
          background: 'linear-gradient(90deg, #2ecc8a, #3cb8e8)',
          borderRadius: 2, marginBottom: 16,
        }} />
        <p style={{
          fontFamily: 'Crimson Text, Georgia, serif',
          fontSize: 'clamp(1rem, 1.8vw, 1.1rem)',
          lineHeight: 1.85,
          color: 'rgba(13,60,90,0.78)',
          margin: 0,
        }}>
          {section.text}
        </p>
      </div>

      {/* Image block */}
      <div style={{ order: section.flip ? 1 : 2, position: 'relative' }}>
        <div style={{
          borderRadius: 16,
          overflow: 'hidden',
          boxShadow: '0 8px 40px rgba(13,90,122,0.14)',
          border: '1px solid rgba(91,200,245,0.25)',
          background: '#c8e8f0',
          aspectRatio: '16/9',
        }}>
          <img
            src={section.image}
            alt={section.imageAlt}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
        {/* Decorative dot accent */}
        <div style={{
          position: 'absolute',
          bottom: -10, right: section.flip ? 'auto' : -10, left: section.flip ? -10 : 'auto',
          width: 48, height: 48,
          background: 'rgba(46,204,138,0.15)',
          borderRadius: '50%',
          border: '2px solid rgba(46,204,138,0.3)',
        }} />
      </div>
    </div>
  )
}

export default function SobrePage({ onBack }: SobrePageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [heroVisible, setHeroVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 80)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let raf: number
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight * 2.5
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const bg = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
      bg.addColorStop(0, '#edf7ff')
      bg.addColorStop(0.5, '#f5fcff')
      bg.addColorStop(1, '#e8f8f0')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.globalAlpha = 0.12
      const dotSpacing = 32
      for (let x = dotSpacing; x < canvas.width; x += dotSpacing) {
        for (let y = dotSpacing; y < canvas.height; y += dotSpacing) {
          ctx.beginPath()
          ctx.arc(x, y, 1.2, 0, Math.PI * 2)
          ctx.fillStyle = '#90c8e8'
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1

      const c1 = ctx.createRadialGradient(0, 0, 0, 0, 0, canvas.width * 0.5)
      c1.addColorStop(0, 'rgba(180, 225, 255, 0.35)')
      c1.addColorStop(1, 'transparent')
      ctx.fillStyle = c1
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="relative w-full min-h-screen overflow-hidden" style={{ backgroundColor: '#edf7ff', paddingTop: 56 }}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full"
        style={{ height: '100%', minHeight: '100vh' }}
      />

      {/* Notebook lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 28 }, (_, i) => (
          <div
            key={i}
            className="absolute w-full"
            style={{ top: `${(i + 1) * 3.5}%`, height: '1px', background: 'rgba(160,210,240,0.1)' }}
          />
        ))}
      </div>

      <div className="relative z-10" style={{ maxWidth: 980, margin: '0 auto', padding: '60px 28px 80px' }}>

        {/* Hero */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: 80,
            opacity: heroVisible ? 1 : 0,
            transform: heroVisible ? 'none' : 'translateY(24px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <div style={{ fontSize: 52, marginBottom: 16 }}>🏫</div>
          <h1 style={{
            fontFamily: 'Cinzel, serif',
            fontSize: 'clamp(2rem, 6vw, 3.5rem)',
            fontWeight: 900,
            color: '#0d5a7a',
            letterSpacing: '0.06em',
            margin: '0 0 16px',
            lineHeight: 1.15,
          }}>
            Sobre o Quiz Educacional
          </h1>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            justifyContent: 'center', marginBottom: 20,
          }}>
            <div style={{ flex: 1, maxWidth: 80, height: 1, background: 'rgba(91,200,245,0.35)' }} />
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <circle cx="5" cy="5" r="4" fill="rgba(46,180,138,0.6)" />
              <circle cx="5" cy="5" r="2" fill="rgba(91,200,245,0.9)" />
            </svg>
            <div style={{ flex: 1, maxWidth: 80, height: 1, background: 'rgba(91,200,245,0.35)' }} />
          </div>
          <p style={{
            fontFamily: 'Crimson Text, Georgia, serif',
            fontSize: 'clamp(1rem, 2.2vw, 1.2rem)',
            fontStyle: 'italic',
            color: 'rgba(13,80,110,0.6)',
            maxWidth: 560,
            margin: '0 auto',
            lineHeight: 1.7,
          }}>
            Aprendizado dinâmico, divertido e acessível para todos os estudantes.
          </p>
        </div>

        {/* Sections */}
        {SECTIONS.map((section, i) => (
          <SectionCard key={section.title} section={section} index={i} />
        ))}

        {/* Stats banner */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: 20,
          background: 'rgba(245,252,255,0.85)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(91,200,245,0.25)',
          borderRadius: 16,
          padding: '36px 32px',
          marginBottom: 64,
          boxShadow: '0 8px 32px rgba(13,90,122,0.08)',
        }}>
          {[
            { value: '4', label: 'Desenvolvedores', emoji: '👩‍💻' },
            { value: '10+', label: 'Fases no jogo', emoji: '🎮' },
            { value: '100%', label: 'Gratuito', emoji: '🆓' },
            { value: '∞', label: 'Conhecimento', emoji: '📖' },
          ].map(stat => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 24, marginBottom: 4 }}>{stat.emoji}</div>
              <div style={{
                fontFamily: 'Cinzel, serif',
                fontSize: 'clamp(1.6rem, 4vw, 2.2rem)',
                fontWeight: 900,
                color: '#0d5a7a',
                lineHeight: 1.1,
              }}>
                {stat.value}
              </div>
              <div style={{
                fontFamily: 'Cinzel, serif',
                fontSize: '0.6rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(13,90,122,0.45)',
                marginTop: 4,
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <p style={{
            fontFamily: 'Crimson Text, Georgia, serif',
            fontSize: '1.15rem',
            fontStyle: 'italic',
            color: 'rgba(13,80,110,0.55)',
            marginBottom: 24,
          }}>
            Pronto para começar sua jornada de aprendizado?
          </p>
          <button
            onClick={onBack}
            style={{
              fontFamily: 'Cinzel, serif',
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: '#fff',
              background: 'linear-gradient(135deg, #26b87a, #2ecc8a)',
              border: 'none',
              borderRadius: 12,
              padding: '14px 36px',
              cursor: 'pointer',
              boxShadow: '0 4px 18px rgba(46,204,138,0.35)',
              transition: 'all .2s',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement
              el.style.filter = 'brightness(1.08)'
              el.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement
              el.style.filter = 'none'
              el.style.transform = 'none'
            }}
          >
            ✏️ &nbsp; Jogar agora
          </button>
        </div>

        {/* Footer */}
        <p style={{
          textAlign: 'center',
          fontFamily: 'Cinzel, serif',
          fontSize: '0.55rem',
          letterSpacing: '0.28em',
          color: 'rgba(13,74,110,0.28)',
          marginTop: 56,
        }}>
          VERSÃO 1.0.0 &nbsp;•&nbsp; © 2026 QUIZ EDUCACIONAL &nbsp;•&nbsp; ASH · MATEUS · VINICIUS · ALÉXIA
        </p>
      </div>
    </div>
  )
}