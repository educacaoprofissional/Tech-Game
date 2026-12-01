import { useRef, useEffect, useState } from 'react'
import tecnologiaEducacao from './assets/tecnologia-educacao.jpg'

interface SobrePageProps {
  onBack: () => void
  darkMode: boolean
}

const SECTIONS = [
  {
    title: 'Sobre o nosso projeto',
    emoji: '⌨',
    text: 'Este projeto apresenta um jogo educacional para o ensino de lógica de programação aos alunos e professores da Escola Luiz Gonzaga de Camargo Fleury. O site transforma os primeiros conceitos de algoritmos em desafios visuais, acessíveis e interativos, aproximando os estudantes da área de desenvolvimento de sistemas.',
    image: tecnologiaEducacao,
    imageAlt: 'Estudantes desenvolvendo um projeto de tecnologia em laboratório',
    flip: false,
  },
  {
    title: 'O desafio da aprendizagem',
    emoji: '01',
    text: 'Disciplinas de programação, lógica e matemática representam uma barreira importante para muitos estudantes de Computação. Estudos como o de Hoed, Ladeira e Leite (2018), publicado no Journal of the Brazilian Computer Society, e pesquisas apresentadas no EDUCOMP 2023 relacionam essas dificuldades ao desinteresse, ao baixo desempenho e à evasão. Por isso, novas formas de aprender precisam ser mais claras, práticas e motivadoras.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=960&h=540&fit=crop&auto=format',
    imageAlt: 'Placa de circuito eletrônico representando tecnologia e computação',
    flip: true,
  },
  {
    title: 'Como o site ensina',
    emoji: '</>',
    text: 'Em dez fases progressivas, o jogador organiza blocos de comando para conduzir um robô por circuitos, superar lacunas, coletar dados e ativar terminais. Cada puzzle exercita sequenciamento, decomposição de problemas, identificação de padrões e depuração. Um mentor virtual oferece dicas sem entregar a resposta, respeitando o ritmo de cada estudante.',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=960&h=540&fit=crop&auto=format',
    imageAlt: 'Código de programação exibido em um monitor',
    flip: false,
  },
  {
    title: 'Impacto que buscamos',
    emoji: '{}',
    text: 'Nossa meta é despertar o interesse pela tecnologia e fortalecer o raciocínio lógico, a resolução de problemas e o pensamento computacional. A experiência também ajuda o aluno a conhecer melhor a área antes de escolher um curso técnico ou superior, preparando-o para futuros desafios acadêmicos e profissionais.',
    image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=960&h=540&fit=crop&auto=format',
    imageAlt: 'Notebook com ambiente de desenvolvimento de software',
    flip: true,
  },
  {
    title: 'Nossa equipe',
    emoji: '•••',
    text: 'O projeto foi idealizado e desenvolvido por Ash, Mateus, Vinicius e Aléxia, unindo educação, tecnologia e design de experiências. Cada parte do site foi pensada para acolher quem está começando e mostrar que programar é, acima de tudo, aprender a construir soluções passo a passo.',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=960&h=540&fit=crop&auto=format',
    imageAlt: 'Equipe de tecnologia colaborando em torno de computadores',
    flip: false,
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
      className="about-section"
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

export default function SobrePage({ onBack, darkMode }: SobrePageProps) {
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
      bg.addColorStop(0, darkMode ? '#071a29' : '#edf7ff')
      bg.addColorStop(0.5, darkMode ? '#0b2434' : '#f5fcff')
      bg.addColorStop(1, darkMode ? '#0d2d2b' : '#e8f8f0')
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
      c1.addColorStop(0, darkMode ? 'rgba(25,125,180,.2)' : 'rgba(180, 225, 255, 0.35)')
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
  }, [darkMode])

  return (
    <div className="about-page relative w-full min-h-screen overflow-hidden" style={{ backgroundColor: darkMode ? '#071a29' : '#edf7ff', paddingTop: 56 }}>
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

      <div className="about-content relative z-10" style={{ maxWidth: 980, margin: '0 auto', padding: '60px 28px 80px' }}>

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
          <div style={{ fontFamily: 'Cinzel, serif', fontSize: 15, letterSpacing: '.32em', color: '#2a9d78', marginBottom: 16 }}>EDUCAÇÃO + TECNOLOGIA</div>
          <h1 style={{
            fontFamily: 'Cinzel, serif',
            fontSize: 'clamp(2rem, 6vw, 3.5rem)',
            fontWeight: 900,
            color: '#0d5a7a',
            letterSpacing: '0.06em',
            margin: '0 0 16px',
            lineHeight: 1.15,
          }}>
            Sobre o projeto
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
            Uma experiência interativa para transformar os primeiros passos na programação em descobertas.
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
            { value: '4', label: 'Desenvolvedores', emoji: '</>' },
            { value: '10', label: 'Fases progressivas', emoji: '01' },
            { value: '100%', label: 'Educacional', emoji: '{}' },
            { value: '∞', label: 'Possibilidades', emoji: '++' },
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
            Pronto para começar sua jornada na lógica de programação?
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
            Voltar ao início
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
