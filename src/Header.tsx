import type { User } from 'firebase/auth'

interface HeaderProps {
  usuario?: User | null
  onLogout?: () => void
  onHome: () => void
  onLogin?: () => void
  onCadastro?: () => void
  showBack?: boolean
  onBack?: () => void
  darkMode: boolean
  onToggleTheme: () => void
}

export default function Header({ usuario, onLogout, onHome, onLogin, onCadastro, showBack, onBack, darkMode, onToggleTheme }: HeaderProps) {
  return (
    <header className="site-header" style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 100,
      height: 56,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      background: darkMode ? 'rgba(8, 25, 38, 0.9)' : 'rgba(237, 247, 255, 0.82)',
      backdropFilter: 'blur(14px)',
      borderBottom: '1px solid rgba(91, 200, 245, 0.25)',
      boxShadow: '0 2px 16px rgba(13, 90, 122, 0.08)',
    }}>

      {/* Left — Home or Back */}
      {showBack ? (
        <button className="header-nav-button"
          onClick={onBack ?? onHome}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '6px 12px', borderRadius: 8,
            transition: 'background .15s',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(91,200,245,0.12)' }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'none' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="rgba(13,90,122,0.8)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span style={{
            fontFamily: 'Cinzel, serif', fontSize: 11, fontWeight: 600,
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'rgba(13,90,122,0.8)',
          }}>
            Voltar
          </span>
        </button>
      ) : (
        <button className="header-nav-button"
          onClick={onHome}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '6px 12px', borderRadius: 8,
            transition: 'background .15s',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(91,200,245,0.12)' }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'none' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M3 12L12 3L21 12V21H15V15H9V21H3V12Z" fill="rgba(13,90,122,0.7)" stroke="rgba(13,90,122,0.7)" strokeWidth="1.2" strokeLinejoin="round"/>
          </svg>
          <span style={{
            fontFamily: 'Cinzel, serif', fontSize: 11, fontWeight: 600,
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'rgba(13,90,122,0.8)',
          }}>
            Início
          </span>
        </button>
      )}

      {/* Center — Logo mark */}
      <div className="header-logo" style={{ display: 'flex', alignItems: 'center', gap: 6, position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
          <circle cx="4" cy="4" r="3" fill="rgba(46,180,138,0.6)" />
        </svg>
        <span style={{
          fontFamily: 'Cinzel, serif', fontSize: 10, letterSpacing: '0.35em',
          textTransform: 'uppercase', color: 'rgba(13,90,122,0.4)',
        }}>
          Quiz Educacional
        </span>
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
          <circle cx="4" cy="4" r="3" fill="rgba(91,200,245,0.6)" />
        </svg>
      </div>

      {/* Right — Auth buttons (hidden on auth page) */}
      <div className="header-actions" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      {usuario && (
      <>
        <span style={{
          fontSize: 12,
          color: darkMode ? '#ffffff' : '#0d5a7a',
          maxWidth: 100,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap'
        }}>
          {usuario.displayName || 'Jogador'}
        </span>

        <button
          className="header-auth-button"
          onClick={onLogout}
          style={{
            background: '#0d5a7a',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            padding: '8px 14px',
            cursor: 'pointer'
          }}
        >
          Sair
        </button>
      </>
    )}

    {!showBack && !usuario && (
        <>
          <button
            className="header-auth-button"
            onClick={onLogin}
            style={{
              fontFamily: 'Cinzel, serif', fontSize: 11, fontWeight: 600,
              letterSpacing: '0.18em', textTransform: 'uppercase',
              color: 'rgba(13,90,122,0.85)',
              background: 'transparent',
              border: '1px solid rgba(91,200,245,0.5)',
              borderRadius: 8, padding: '7px 18px',
              cursor: 'pointer', transition: 'all .18s',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement
              el.style.background = 'rgba(91,200,245,0.12)'
              el.style.borderColor = 'rgba(91,200,245,0.9)'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement
              el.style.background = 'transparent'
              el.style.borderColor = 'rgba(91,200,245,0.5)'
            }}
          >
            Login
          </button>

          <button
            className="header-auth-button header-signup-button"
            onClick={onCadastro}
            style={{
              fontFamily: 'Cinzel, serif', fontSize: 11, fontWeight: 700,
              letterSpacing: '0.18em', textTransform: 'uppercase',
              color: '#fff',
              background: 'linear-gradient(135deg, #26b87a, #2ecc8a)',
              border: '1px solid rgba(46,204,138,0.7)',
              borderRadius: 8, padding: '7px 18px',
              cursor: 'pointer', transition: 'all .18s',
              boxShadow: '0 2px 10px rgba(46,204,138,0.3)',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement
              el.style.filter = 'brightness(1.1)'
              el.style.transform = 'translateY(-1px)'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement
              el.style.filter = 'none'
              el.style.transform = 'none'
            }}
          >
            Cadastro
          </button>
        </>
      )}
        <button
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={darkMode ? 'Ativar modo claro' : 'Ativar modo escuro'}
          title={darkMode ? 'Modo claro' : 'Modo escuro'}
        >
          {darkMode ? (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
              <path d="M20.5 15.4A8.5 8.5 0 0 1 8.6 3.5 8.5 8.5 0 1 0 20.5 15.4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
          )}
        </button>
      </div>
    </header>
  )
}
