import { useCallback, useEffect, useRef, useState } from 'react'

const TS = 42
const COLS = 14
const ROWS = 8

type BlockType = 'move-right' | 'move-left' | 'jump-right' | 'jump-left'
type CharStatus = 'idle' | 'success' | 'error'

interface Level {
  name: string
  difficulty: 'Iniciante' | 'Intermediário' | 'Avançado' | 'Desafio final'
  hint: string
  objective: string
  ground: number[]
  start: number
  goal: number
  chips: number[]
  terminal?: number
}

const LEVELS: Level[] = [
  {
    name: 'Primeiros passos',
    difficulty: 'Iniciante',
    hint: 'Comece pequeno: cada bloco “Andar frente” move o robô uma casa. Conte as casas até o portal.',
    objective: 'Alcance o portal usando passos simples.',
    ground: [5, 5, 5, 5, 5, 5, 5, -1, -1, -1, -1, -1, -1, -1],
    start: 0, goal: 5, chips: [],
  },
  {
    name: 'Salto lógico',
    difficulty: 'Iniciante',
    hint: 'Um salto avança duas casas. Posicione-o exatamente antes do espaço vazio.',
    objective: 'Atravesse o primeiro buraco.',
    ground: [5, 5, 5, -1, 5, 5, 5, 5, -1, -1, -1, -1, -1, -1],
    start: 0, goal: 7, chips: [],
  },
  {
    name: 'Dados perdidos',
    difficulty: 'Iniciante',
    hint: 'Passe pela casa iluminada para coletar o chip. O portal só aceita todos os dados da fase.',
    objective: 'Colete o chip azul antes de chegar ao portal.',
    ground: [5, 5, 5, 5, 5, 5, 5, 5, -1, -1, -1, -1, -1, -1],
    start: 0, goal: 7, chips: [3],
  },
  {
    name: 'Rota reversa',
    difficulty: 'Intermediário',
    hint: 'Nem todo algoritmo segue para a direita. Use “Andar trás” e observe a direção do portal.',
    objective: 'Programe um caminho da direita para a esquerda.',
    ground: [-1, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5],
    start: 12, goal: 1, chips: [8],
  },
  {
    name: 'Duas variáveis',
    difficulty: 'Intermediário',
    hint: 'Divida o problema em trechos: caminhe até o primeiro chip, salte e procure o segundo.',
    objective: 'Colete os dois chips e atravesse a lacuna.',
    ground: [5, 5, 5, -1, 5, 5, 5, 5, 5, -1, -1, -1, -1, -1],
    start: 0, goal: 8, chips: [2, 6],
  },
  {
    name: 'Terminal de acesso',
    difficulty: 'Intermediário',
    hint: 'O terminal verde é um interruptor. Pise nele antes de alcançar o portal bloqueado.',
    objective: 'Ative o terminal e então alcance o portal.',
    ground: [5, 5, 5, 5, 5, -1, 5, 5, 5, 5, 5, -1, -1, -1],
    start: 0, goal: 10, chips: [], terminal: 4,
  },
  {
    name: 'Plataformas',
    difficulty: 'Avançado',
    hint: 'As plataformas mudam de altura, mas cada comando ainda vale uma ou duas colunas. Pense em coordenadas.',
    objective: 'Colete dados em diferentes alturas.',
    ground: [5, 5, 4, 4, -1, 5, 5, 4, 4, 5, 5, -1, -1, -1],
    start: 0, goal: 10, chips: [3, 8],
  },
  {
    name: 'Depuração',
    difficulty: 'Avançado',
    hint: 'Se cair, revise apenas o bloco que levou ao erro. Saltos funcionam nos dois sentidos.',
    objective: 'Volte pela rota e recupere os dois chips.',
    ground: [-1, 5, 5, 5, -1, 5, 5, 5, 5, -1, 5, 5, 5, 5],
    start: 12, goal: 1, chips: [10, 6],
  },
  {
    name: 'Sistema integrado',
    difficulty: 'Avançado',
    hint: 'A ordem importa: dados primeiro, terminal depois e portal por último. Isso é uma sequência lógica.',
    objective: 'Colete os chips e ative o terminal na ordem do percurso.',
    ground: [5, 5, 4, 4, -1, 5, 5, 5, -1, 4, 4, 5, 5, 5],
    start: 0, goal: 13, chips: [3, 7], terminal: 10,
  },
  {
    name: 'Algoritmo mestre',
    difficulty: 'Desafio final',
    hint: 'Planeje antes de executar. Conte casas, identifique lacunas e confira todos os requisitos do portal.',
    objective: 'Supere o circuito completo sem deixar dados para trás.',
    ground: [5, 4, 4, -1, 5, 5, -1, 4, 4, 5, -1, 5, 5, 5],
    start: 0, goal: 13, chips: [2, 5, 9], terminal: 11,
  },
]

const BLOCK_DEFS = [
  { type: 'move-right' as BlockType, label: 'Andar frente', symbol: '→', bg: '#dcfce7', border: '#22c55e', text: '#15803d', desc: '1 casa' },
  { type: 'move-left' as BlockType, label: 'Andar trás', symbol: '←', bg: '#fce7f3', border: '#ec4899', text: '#be185d', desc: '1 casa' },
  { type: 'jump-right' as BlockType, label: 'Saltar frente', symbol: '↗', bg: '#dbeafe', border: '#3b82f6', text: '#1d4ed8', desc: '2 casas' },
  { type: 'jump-left' as BlockType, label: 'Saltar trás', symbol: '↖', bg: '#fef3c7', border: '#f59e0b', text: '#b45309', desc: '2 casas' },
]

interface Block { id: string; type: BlockType }
interface CharState { col: number; row: number; facing: 'left' | 'right'; jumping: boolean }
interface Frame extends CharState {
  ok: boolean
  inter?: boolean
  msg?: string
  collected: number[]
  terminalOn: boolean
}

let blockCounter = 0
const makeBlock = (type: BlockType): Block => ({ id: `block-${++blockCounter}`, type })
const groundRow = (level: Level, col: number) => level.ground[col] < 0 ? ROWS : level.ground[col] - 1

function drawCloud(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.fillStyle = 'rgba(255,255,255,.78)'
  ctx.beginPath()
  ctx.arc(x, y, size, 0, Math.PI * 2)
  ctx.arc(x + size, y - 4, size * .85, 0, Math.PI * 2)
  ctx.arc(x + size * 2, y, size * .7, 0, Math.PI * 2)
  ctx.fill()
}

function drawCharacter(ctx: CanvasRenderingContext2D, char: CharState, status: CharStatus) {
  const x = char.col * TS + 7
  const y = char.row * TS + (char.jumping ? -12 : 4)
  ctx.save()
  ctx.translate(char.facing === 'left' ? x + 28 : x, y)
  if (char.facing === 'left') ctx.scale(-1, 1)
  ctx.fillStyle = status === 'error' ? '#64748b' : '#2563eb'
  ctx.fillRect(5, 11, 23, 20)
  ctx.fillStyle = '#dbeafe'
  ctx.fillRect(8, 14, 17, 9)
  ctx.fillStyle = '#0f172a'
  ctx.fillRect(19, 17, 3, 3)
  ctx.fillStyle = '#38bdf8'
  ctx.fillRect(0, 15, 5, 9)
  ctx.fillStyle = '#1e3a8a'
  ctx.fillRect(7, 31, 7, 5)
  ctx.fillRect(20, 31, 7, 5)
  ctx.restore()
}

function drawGame(
  ctx: CanvasRenderingContext2D,
  level: Level,
  char: CharState,
  status: CharStatus,
  collected: number[],
  terminalOn: boolean,
) {
  const width = COLS * TS
  const height = ROWS * TS
  const sky = ctx.createLinearGradient(0, 0, 0, height)
  sky.addColorStop(0, '#0f3f70')
  sky.addColorStop(1, '#64b5e8')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, width, height)
  drawCloud(ctx, 50, 38, 12)
  drawCloud(ctx, 260, 58, 10)
  drawCloud(ctx, 470, 32, 13)

  for (let col = 0; col < COLS; col++) {
    const top = level.ground[col]
    if (top < 0) continue
    for (let row = top; row < ROWS; row++) {
      ctx.fillStyle = row === top ? '#21a179' : '#173f5f'
      ctx.fillRect(col * TS, row * TS, TS, TS)
      ctx.fillStyle = row === top ? '#6ee7b7' : 'rgba(90,200,245,.12)'
      ctx.fillRect(col * TS, row * TS, TS, row === top ? 7 : 2)
      ctx.strokeStyle = 'rgba(255,255,255,.08)'
      ctx.strokeRect(col * TS, row * TS, TS, TS)
    }
  }

  level.chips.forEach(col => {
    if (collected.includes(col)) return
    const cy = groundRow(level, col) * TS + TS / 2
    ctx.fillStyle = '#7dd3fc'
    ctx.beginPath()
    ctx.moveTo(col * TS + 21, cy - 12)
    ctx.lineTo(col * TS + 32, cy)
    ctx.lineTo(col * TS + 21, cy + 12)
    ctx.lineTo(col * TS + 10, cy)
    ctx.closePath()
    ctx.fill()
    ctx.strokeStyle = '#e0f2fe'
    ctx.stroke()
  })

  if (level.terminal !== undefined) {
    const x = level.terminal * TS + 10
    const y = groundRow(level, level.terminal) * TS + 8
    ctx.fillStyle = terminalOn ? '#34d399' : '#0f172a'
    ctx.fillRect(x, y, 23, 29)
    ctx.fillStyle = terminalOn ? '#ecfdf5' : '#fbbf24'
    ctx.fillRect(x + 5, y + 5, 13, 9)
  }

  const goalX = level.goal * TS + 8
  const goalY = groundRow(level, level.goal) * TS - 3
  ctx.strokeStyle = status === 'success' ? '#6ee7b7' : '#f8fafc'
  ctx.lineWidth = 4
  ctx.strokeRect(goalX, goalY, 26, 39)
  ctx.fillStyle = terminalOn || level.terminal === undefined ? 'rgba(52,211,153,.35)' : 'rgba(248,113,113,.35)'
  ctx.fillRect(goalX + 4, goalY + 4, 18, 31)
  drawCharacter(ctx, char, status)
}

function BotIcon() {
  return (
    <svg width="58" height="58" viewBox="0 0 58 58" fill="none" aria-hidden="true">
      <rect x="7" y="13" width="44" height="35" rx="12" fill="#0d5a7a"/>
      <rect x="13" y="20" width="32" height="19" rx="7" fill="#dff6ff"/>
      <circle cx="22" cy="29" r="3" fill="#2ecc8a"/>
      <circle cx="36" cy="29" r="3" fill="#2ecc8a"/>
      <path d="M23 35h12" stroke="#0d5a7a" strokeWidth="2" strokeLinecap="round"/>
      <path d="M29 13V7" stroke="#0d5a7a" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="29" cy="5" r="3" fill="#5bc8f5"/>
    </svg>
  )
}

interface GamePageProps { onBack: () => void }

export default function GamePage({ onBack }: GamePageProps) {
  const [levelIndex, setLevelIndex] = useState(0)
  const level = LEVELS[levelIndex]
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [char, setChar] = useState<CharState>({ col: level.start, row: groundRow(level, level.start), facing: level.start > level.goal ? 'left' : 'right', jumping: false })
  const [program, setProgram] = useState<Block[]>([])
  const [activeIdx, setActiveIdx] = useState<number | null>(null)
  const [running, setRunning] = useState(false)
  const [status, setStatus] = useState<CharStatus>('idle')
  const [message, setMessage] = useState('')
  const [collected, setCollected] = useState<number[]>([])
  const [terminalOn, setTerminalOn] = useState(false)

  const resetGame = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setChar({ col: level.start, row: groundRow(level, level.start), facing: level.start > level.goal ? 'left' : 'right', jumping: false })
    setCollected([])
    setTerminalOn(false)
    setActiveIdx(null)
    setRunning(false)
    setStatus('idle')
    setMessage('')
  }, [level])

  useEffect(() => {
    const canvas = canvasRef.current
    if (canvas) drawGame(canvas.getContext('2d')!, level, char, status, collected, terminalOn)
  }, [char, collected, level, status, terminalOn])

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current)
  }, [])

  const addBlock = (type: BlockType) => {
    if (!running) setProgram(current => [...current, makeBlock(type)])
  }

  const runProgram = useCallback(() => {
    if (running || !program.length) return
    resetGame()
    let col = level.start
    let row = groundRow(level, col)
    let facing: 'left' | 'right' = level.start > level.goal ? 'left' : 'right'
    let found: number[] = []
    let terminal = false
    const trace: Frame[] = []

    for (const block of program) {
      const distance = block.type.startsWith('jump') ? 2 : 1
      const direction = block.type.endsWith('left') ? -1 : 1
      facing = direction < 0 ? 'left' : 'right'
      const nextCol = col + distance * direction
      if (distance === 2) {
        trace.push({ col: col + direction, row: row - 1, facing, jumping: true, inter: true, ok: true, collected: [...found], terminalOn: terminal })
      }
      if (nextCol < 0 || nextCol >= COLS) {
        trace.push({ col: Math.max(0, Math.min(COLS - 1, nextCol)), row, facing, jumping: false, ok: false, msg: 'O robô saiu do circuito. Revise a direção.', collected: [...found], terminalOn: terminal })
        break
      }
      const nextRow = groundRow(level, nextCol)
      if (nextRow >= ROWS) {
        trace.push({ col: nextCol, row: ROWS - 2, facing, jumping: false, ok: false, msg: 'O robô caiu. Use um salto antes da lacuna.', collected: [...found], terminalOn: terminal })
        break
      }
      col = nextCol
      row = nextRow
      if (level.chips.includes(col) && !found.includes(col)) found = [...found, col]
      if (level.terminal === col) terminal = true
      trace.push({ col, row, facing, jumping: false, ok: true, collected: [...found], terminalOn: terminal })
    }

    setRunning(true)
    let step = 0
    let command = 0
    const animate = () => {
      if (step >= trace.length) {
        const last = trace[trace.length - 1]
        if (!last?.ok) {
          setStatus('error')
          setMessage(last?.msg ?? 'Revise o algoritmo.')
        } else if (last.col !== level.goal) {
          setStatus('error')
          setMessage('O programa terminou antes do portal.')
        } else if (last.collected.length < level.chips.length) {
          setStatus('error')
          setMessage('Ainda há chips de dados no circuito.')
        } else if (level.terminal !== undefined && !last.terminalOn) {
          setStatus('error')
          setMessage('O terminal precisa ser ativado antes do portal.')
        } else {
          setStatus('success')
        }
        setActiveIdx(null)
        setRunning(false)
        return
      }
      const frame = trace[step]
      setChar({ col: frame.col, row: frame.row, facing: frame.facing, jumping: frame.jumping })
      setCollected(frame.collected)
      setTerminalOn(frame.terminalOn)
      if (!frame.inter) setActiveIdx(command++)
      step++
      timerRef.current = setTimeout(animate, frame.inter ? 190 : 380)
    }
    timerRef.current = setTimeout(animate, 100)
  }, [level, program, resetGame, running])

  const nextLevel = () => {
    if (levelIndex === LEVELS.length - 1) {
      onBack()
      return
    }
    const next = levelIndex + 1
    setLevelIndex(next)
    setProgram([])
    setStatus('idle')
    setMessage('')
    setCollected([])
    setTerminalOn(false)
    const nextLevelData = LEVELS[next]
    setChar({
      col: nextLevelData.start,
      row: groundRow(nextLevelData, nextLevelData.start),
      facing: nextLevelData.start > nextLevelData.goal ? 'left' : 'right',
      jumping: false,
    })
  }

  return (
    <div className="game-shell">
      <div className="game-level-strip">
        {LEVELS.map((item, index) => (
          <button
            key={item.name}
            onClick={() => {
              if (running) return
              setLevelIndex(index)
              setProgram([])
              setTimeout(() => {
                const selected = LEVELS[index]
                setChar({ col: selected.start, row: groundRow(selected, selected.start), facing: selected.start > selected.goal ? 'left' : 'right', jumping: false })
                setCollected([])
                setTerminalOn(false)
                setStatus('idle')
                setMessage('')
              }, 0)
            }}
            className={index === levelIndex ? 'active' : ''}
            aria-label={`Ir para fase ${index + 1}`}
          >
            {index + 1}
          </button>
        ))}
      </div>

      <aside className="npc-panel">
        <div className="npc-avatar"><BotIcon /></div>
        <p className="eyebrow">Mentor Byte</p>
        <h2>Dica da fase</h2>
        <p>{level.hint}</p>
        <div className="npc-rule" />
        <span>{level.objective}</span>
      </aside>

      <main className="game-stage">
        <div className="level-heading">
          <div>
            <p>Fase {levelIndex + 1} de {LEVELS.length}</p>
            <h1>{level.name}</h1>
          </div>
          <span className={`difficulty difficulty-${level.difficulty.toLowerCase().replace('á', 'a').replace('ó', 'o').replace(' ', '-')}`}>{level.difficulty}</span>
        </div>
        <div className="canvas-frame">
          <canvas ref={canvasRef} width={COLS * TS} height={ROWS * TS} />
        </div>
        <div className="objective-row">
          <span>Chips: {collected.length}/{level.chips.length}</span>
          {level.terminal !== undefined && <span>Terminal: {terminalOn ? 'ativado' : 'pendente'}</span>}
          <span>Portal: coluna {level.goal + 1}</span>
        </div>
        {status === 'error' && <div className="game-feedback error">{message}</div>}
      </main>

      <aside className="command-panel">
        <div>
          <p className="eyebrow">Blocos de lógica</p>
          <h2>Monte seu algoritmo</h2>
        </div>
        <div className="block-palette">
          {BLOCK_DEFS.map(block => (
            <button key={block.type} onClick={() => addBlock(block.type)} disabled={running} style={{ background: block.bg, borderColor: block.border, color: block.text }}>
              <strong>{block.symbol}</strong>
              <span>{block.label}<small>{block.desc}</small></span>
            </button>
          ))}
        </div>
        <div className="program-list">
          <div className="program-title">
            <span>Programa</span>
            <button onClick={() => setProgram([])} disabled={running || !program.length}>Limpar</button>
          </div>
          {!program.length && <p className="program-empty">Clique nos blocos para criar uma sequência.</p>}
          {program.map((block, index) => {
            const definition = BLOCK_DEFS.find(item => item.type === block.type)!
            return (
              <div key={block.id} className={activeIdx === index ? 'program-block active' : 'program-block'} style={{ borderColor: definition.border, background: definition.bg, color: definition.text }}>
                <span>{index + 1}</span>
                <strong>{definition.symbol} {definition.label}</strong>
                <button onClick={() => !running && setProgram(current => current.filter((_, itemIndex) => itemIndex !== index))} aria-label={`Remover comando ${index + 1}`}>×</button>
              </div>
            )
          })}
        </div>
        <div className="game-actions">
          <button className="run-button" onClick={runProgram} disabled={running || !program.length}>{running ? 'Executando' : 'Executar'}</button>
          <button className="reset-button" onClick={resetGame} disabled={running}>Reiniciar</button>
        </div>
      </aside>

      {status === 'success' && (
        <div className="success-overlay" role="dialog" aria-modal="true" aria-labelledby="success-title">
          <div className="success-modal">
            <div className="success-mark">
              <svg viewBox="0 0 24 24" width="34" height="34" fill="none"><path d="m6 12 4 4 8-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <p className="eyebrow">Algoritmo executado</p>
            <h2 id="success-title">{levelIndex === LEVELS.length - 1 ? 'Jornada concluída!' : 'Fase concluída!'}</h2>
            <p>Parabéns! Você resolveu “{level.name}” e avançou no pensamento computacional.</p>
            <button onClick={nextLevel}>{levelIndex === LEVELS.length - 1 ? 'Voltar ao início' : 'Ir para a próxima fase'}</button>
          </div>
        </div>
      )}
    </div>
  )
}
