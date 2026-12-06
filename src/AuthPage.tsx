import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile
} from 'firebase/auth'
import { auth } from './firebase'
import { useState, useRef, useEffect } from 'react'

interface AuthPageProps {
  initialTab?: 'login' | 'cadastro'
  onBack: () => void
  onSuccess: () => void
  darkMode: boolean
}

export default function AuthPage({ initialTab = 'login', darkMode, onSuccess }: AuthPageProps) {
  const [tab, setTab] = useState<'login' | 'cadastro'>(initialTab)
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [nome, setNome] = useState('')
  const [visible, setVisible] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 60)
    return () => clearTimeout(t)
  }, [])

  // Reset fields when switching tabs
  useEffect(() => {
    setEmail('')
    setSenha('')
    setNome('')
    setShowPass(false)
  }, [tab])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let raf: number
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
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

      ctx.globalAlpha = 0.15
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
      c1.addColorStop(0, darkMode ? 'rgba(25,125,180,.2)' : 'rgba(180, 225, 255, 0.38)')
      c1.addColorStop(1, 'transparent')
      ctx.fillStyle = c1
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const c2 = ctx.createRadialGradient(canvas.width, canvas.height, 0, canvas.width, canvas.height, canvas.width * 0.5)
      c2.addColorStop(0, darkMode ? 'rgba(30,160,115,.17)' : 'rgba(160, 240, 200, 0.3)')
      c2.addColorStop(1, 'transparent')
      ctx.fillStyle = c2
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [darkMode])


  const [loading, setLoading] = useState(false)
  const [mensagem, setMensagem] = useState('')

  const autenticar = async () => {
    if (loading) return

    if (!email.trim() || !senha) {
      setMensagem('Preencha o e-mail e a senha.')
      return
    }

    if (tab === 'cadastro' &&
        (!nome.trim() || senha.length < 8)) {
      setMensagem('Informe seu nome e uma senha de pelo menos 8 caracteres.')
      return
    }

    setLoading(true)
    setMensagem('')

    try {
      if (tab === 'cadastro') {
        const conta = await createUserWithEmailAndPassword(
          auth, email.trim(), senha
        )
        await updateProfile(conta.user, {
          displayName: nome.trim()
        })
      } else {
        await signInWithEmailAndPassword(
          auth, email.trim(), senha
        )
      }

      onSuccess()
    } catch (error) {
      console.error('TECH-GAME - Erro:', error)
      const code = (error as { code?: string }).code

      const mensagens: Record<string, string> = {
        'auth/email-already-in-use': 'Não foi possível criar a conta. Tente fazer login.',
        'auth/invalid-email': 'Informe um e-mail válido.',
        'auth/weak-password': 'Escolha uma senha mais forte.',
        'auth/invalid-credential': 'E-mail ou senha incorretos.',
        'auth/wrong-password': 'E-mail ou senha incorretos.',
        'auth/user-not-found': 'E-mail ou senha incorretos.',
        'auth/too-many-requests': 'Muitas tentativas. Tente novamente mais tarde.',
        'auth/network-request-failed': 'Verifique sua conexão com a internet.'
      }

      setMensagem(
        mensagens[code || ''] ||
        'Não foi possível concluir a autenticação.'
      )
    } finally {
      setLoading(false)
    }
  }

  const recuperarSenha = async () => {
    if (loading) return

    if (!email.trim()) {
      setMensagem('Digite seu e-mail para recuperar a senha.')
      return
    }

    setLoading(true)

    try {
      await sendPasswordResetEmail(auth, email.trim())
      setMensagem('Se a conta existir, você receberá um e-mail de recuperação.')
    } catch (error) {
      console.error('TECH-GAME - Erro:', error)
      const code = (error as { code?: string }).code
      setMensagem(code === 'auth/user-not-found'
        ? 'Se a conta existir, você receberá um e-mail de recuperação.'
        : 'Não foi possível solicitar a recuperação. Confira o e-mail e tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '12px 16px',
    fontFamily: 'Crimson Text, Georgia, serif',
    fontSize: '1rem',
    color: '#0d4a6e',
    background: 'rgba(255,255,255,0.75)',
    border: '1.5px solid rgba(91,200,245,0.35)',
    borderRadius: 10,
    outline: 'none',
    transition: 'border-color .2s, box-shadow .2s',
    backdropFilter: 'blur(6px)',
    boxSizing: 'border-box',
  }

  const labelStyle: React.CSSProperties = {
    fontFamily: 'Cinzel, serif',
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: '0.22em',
    textTransform: 'uppercase' as const,
    color: 'rgba(13,90,122,0.7)',
    marginBottom: 6,
    display: 'block',
  }

  return (
    <div className="auth-page relative w-full min-h-screen overflow-hidden" style={{ backgroundColor: darkMode ? '#071a29' : '#edf7ff', paddingTop: 56 }}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Notebook lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 18 }, (_, i) => (
          <div
            key={i}
            className="absolute w-full"
            style={{ top: `${(i + 1) * 5.5}%`, height: '1px', background: 'rgba(160,210,240,0.12)' }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-16">
        <div
          style={{
            width: '100%',
            maxWidth: 440,
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(32px)',
            transition: 'opacity 0.55s ease, transform 0.55s ease',
          }}
        >
          {/* Card */}
          <div className="auth-card" style={{
            background: 'rgba(245, 252, 255, 0.88)',
            backdropFilter: 'blur(18px)',
            border: '1px solid rgba(91,200,245,0.3)',
            borderRadius: 18,
            boxShadow: '0 12px 48px rgba(13,90,122,0.1), 0 2px 8px rgba(91,200,245,0.1)',
            overflow: 'hidden',
          }}>

            {/* Tab bar */}
            <div style={{
              display: 'flex',
              borderBottom: '1px solid rgba(91,200,245,0.2)',
              background: 'rgba(237,247,255,0.6)',
            }}>
              {(['login', 'cadastro'] as const).map(t => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  style={{
                    flex: 1,
                    padding: '16px 0',
                    fontFamily: 'Cinzel, serif',
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.25em',
                    textTransform: 'uppercase',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    color: tab === t ? '#0d5a7a' : 'rgba(13,90,122,0.4)',
                    borderBottom: tab === t ? '2.5px solid #2ecc8a' : '2.5px solid transparent',
                    transition: 'all .2s',
                  }}
                >
                  {t === 'login' ? '🔑  Login' : '✏️  Cadastro'}
                </button>
              ))}
            </div>

            {/* Form body */}
            <div className="auth-card-body" style={{ padding: '32px 36px 36px' }}>

              {/* Header text */}
              <div style={{ textAlign: 'center', marginBottom: 28 }}>
                <div style={{ fontSize: 36, marginBottom: 8 }}>
                  {tab === 'login' ? '📚' : '🎓'}
                </div>
                <h2 style={{
                  fontFamily: 'Cinzel, serif',
                  fontSize: 'clamp(1.1rem, 3vw, 1.4rem)',
                  fontWeight: 900,
                  color: '#0d5a7a',
                  letterSpacing: '0.06em',
                  margin: 0,
                }}>
                  {tab === 'login' ? 'Bem-vindo de volta!' : 'Crie sua conta'}
                </h2>
                <p style={{
                  fontFamily: 'Crimson Text, Georgia, serif',
                  fontSize: '0.95rem',
                  color: 'rgba(13,80,110,0.55)',
                  fontStyle: 'italic',
                  marginTop: 6,
                  marginBottom: 0,
                }}>
                  {tab === 'login'
                    ? 'Entre para continuar sua jornada de aprendizado'
                    : 'Junte-se a nós e comece a aprender'}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

                {/* Nome field (cadastro only) */}
                {tab === 'cadastro' && (
                  <div>
                    <label style={labelStyle}>Nome completo</label>
                    <input
                      type="text"
                      placeholder="Ex: Ana Silva"
                      value={nome}
                      onChange={e => setNome(e.target.value)}
                      style={inputStyle}
                      onFocus={e => {
                        (e.target as HTMLInputElement).style.borderColor = 'rgba(91,200,245,0.8)'
                        ;(e.target as HTMLInputElement).style.boxShadow = '0 0 0 3px rgba(91,200,245,0.12)'
                      }}
                      onBlur={e => {
                        (e.target as HTMLInputElement).style.borderColor = 'rgba(91,200,245,0.35)'
                        ;(e.target as HTMLInputElement).style.boxShadow = 'none'
                      }}
                    />
                  </div>
                )}

                {/* Email field */}
                <div>
                  <label style={labelStyle}>E-mail</label>
                  <input
                    type="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    style={inputStyle}
                    onFocus={e => {
                      (e.target as HTMLInputElement).style.borderColor = 'rgba(91,200,245,0.8)'
                      ;(e.target as HTMLInputElement).style.boxShadow = '0 0 0 3px rgba(91,200,245,0.12)'
                    }}
                    onBlur={e => {
                      (e.target as HTMLInputElement).style.borderColor = 'rgba(91,200,245,0.35)'
                      ;(e.target as HTMLInputElement).style.boxShadow = 'none'
                    }}
                  />
                </div>

                {/* Senha field */}
                <div>
                  <label style={labelStyle}>Senha</label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type={showPass ? 'text' : 'password'}
                      placeholder={tab === 'cadastro' ? 'Mínimo 8 caracteres' : '••••••••'}
                      value={senha}
                      onChange={e => setSenha(e.target.value)}
                      style={{ ...inputStyle, paddingRight: 44 }}
                      onFocus={e => {
                        (e.target as HTMLInputElement).style.borderColor = 'rgba(91,200,245,0.8)'
                        ;(e.target as HTMLInputElement).style.boxShadow = '0 0 0 3px rgba(91,200,245,0.12)'
                      }}
                      onBlur={e => {
                        (e.target as HTMLInputElement).style.borderColor = 'rgba(91,200,245,0.35)'
                        ;(e.target as HTMLInputElement).style.boxShadow = 'none'
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(v => !v)}
                      style={{
                        position: 'absolute', right: 12, top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none', border: 'none', cursor: 'pointer',
                        color: 'rgba(13,90,122,0.5)', padding: 2,
                        display: 'flex', alignItems: 'center',
                      }}
                    >
                      {showPass ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                          <line x1="1" y1="1" x2="23" y2="23"/>
                        </svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                          <circle cx="12" cy="12" r="3"/>
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                {/* Forgot password (login only) */}
                {tab === 'login' && (
                  <div style={{ textAlign: 'right', marginTop: -8 }}>
                    <button
                      style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        fontFamily: 'Crimson Text, Georgia, serif',
                        fontSize: '0.88rem', fontStyle: 'italic',
                        color: 'rgba(46,180,138,0.8)',
                        textDecoration: 'underline', textDecorationStyle: 'dotted',
                      }}
                      onClick={recuperarSenha} disabled={loading}
                    >
                      Esqueci minha senha
                    </button>
                  </div>
                )}

                {mensagem && (
      <p role="status" style={{
        color: '#0d5a7a',
        background: '#e5f3ff',
        padding: 12,
        borderRadius: 8,
        textAlign: 'center'
      }}>{mensagem}</p>
    )}

    {/* Submit button */}
                <button
                  onClick={autenticar} disabled={loading}
                  style={{
                    width: '100%',
                    padding: '14px 0',
                    marginTop: 4,
                    fontFamily: 'Cinzel, serif',
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: '0.25em',
                    textTransform: 'uppercase',
                    color: '#fff',
                    background: tab === 'login'
                      ? 'linear-gradient(135deg, #1a8ac4, #3cb8e8)'
                      : 'linear-gradient(135deg, #26b87a, #2ecc8a)',
                    border: 'none',
                    borderRadius: 10,
                    cursor: 'pointer',
                    transition: 'all .2s',
                    boxShadow: tab === 'login'
                      ? '0 4px 18px rgba(26,138,196,0.35)'
                      : '0 4px 18px rgba(46,204,138,0.35)',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.filter = 'brightness(1.08)'
                    el.style.transform = 'translateY(-2px)'
                    el.style.boxShadow = tab === 'login'
                      ? '0 8px 28px rgba(26,138,196,0.45)'
                      : '0 8px 28px rgba(46,204,138,0.45)'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.filter = 'none'
                    el.style.transform = 'none'
                    el.style.boxShadow = tab === 'login'
                      ? '0 4px 18px rgba(26,138,196,0.35)'
                      : '0 4px 18px rgba(46,204,138,0.35)'
                  }}
                >
                  {loading ? 'Aguarde...' : tab === 'login' ? '🔑  Entrar' : '✏️  Criar Conta'}
                </button>

                {/* Switch tab hint */}
                <p style={{
                  textAlign: 'center',
                  fontFamily: 'Crimson Text, Georgia, serif',
                  fontSize: '0.9rem',
                  color: 'rgba(13,80,110,0.5)',
                  margin: 0,
                }}>
                  {tab === 'login' ? 'Não tem conta? ' : 'Já tem conta? '}
                  <button
                    onClick={() => setTab(tab === 'login' ? 'cadastro' : 'login')}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      fontFamily: 'Crimson Text, Georgia, serif',
                      fontSize: '0.9rem',
                      color: tab === 'login' ? '#26b87a' : '#1a8ac4',
                      fontWeight: 700,
                      textDecoration: 'underline',
                      textDecorationStyle: 'dotted',
                      padding: 0,
                    }}
                  >
                    {tab === 'login' ? 'Criar conta' : 'Fazer login'}
                  </button>
                </p>
              </div>
            </div>
          </div>

          {/* Footer note */}
          <p style={{
            textAlign: 'center',
            fontFamily: 'Cinzel, serif',
            fontSize: '0.55rem',
            letterSpacing: '0.28em',
            color: 'rgba(13,74,110,0.3)',
            marginTop: 20,
          }}>
            QUIZ EDUCACIONAL &nbsp;•&nbsp; SEUS DADOS ESTÃO SEGUROS
          </p>
        </div>
      </div>
    </div>
  )
}
