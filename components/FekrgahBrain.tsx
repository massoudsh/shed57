'use client'

import { useEffect, useMemo, useRef } from 'react'
import { faDigits, normalizePersian } from '@/lib/persian'
import { keywords, type Thought } from '@/lib/fekrgah'

interface BrainProps {
  thoughts: Thought[]
  activeThreadId: string | null
  activeThoughtId: string | null
  thinking: boolean
  onSelect: (threadId: string, thoughtId: string) => void
}

interface Node {
  id: string
  threadId: string
  role: Thought['role']
  root: boolean
  active: boolean
  x: number
  y: number
  r: number
  label: string | null
  /** Base phase so each neuron breathes at its own tempo. */
  phase: number
  depth: number
}

interface Edge {
  key: string
  from: string
  to: string
  cross: boolean
  /** 0..1 weight for alpha and pulse speed. */
  weight: number
}

interface Pulse {
  edge: string
  t: number
  speed: number
  hue: 'thread' | 'cross'
}

interface Graph {
  nodes: Node[]
  byId: Map<string, Node>
  edges: Edge[]
  hit: Node[]
}

function hash(value: string): number {
  let h = 2166136261
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function unit(value: string): number {
  return (hash(value) % 10000) / 10000
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a += 0x6d2b79f5
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function buildGraph(
  thoughts: Thought[],
  activeThreadId: string | null,
  activeThoughtId: string | null,
  width: number,
  height: number
): Graph {
  const groups = new Map<string, Thought[]>()
  for (const thought of thoughts) {
    const list = groups.get(thought.threadId)
    if (list) list.push(thought)
    else groups.set(thought.threadId, [thought])
  }
  // Oldest thread first so the oldest neuron sits near the core and the spiral
  // grows outward without reshuffling when a new turn is added to a thread.
  const threads = Array.from(groups.entries())
    .map(([id, turns]) => ({
      id,
      turns,
      root: turns.find((turn) => turn.role === 'seed') ?? turns[0]
    }))
    .filter((entry): entry is { id: string; turns: Thought[]; root: Thought } =>
      Boolean(entry.root)
    )
    .sort((a, b) => a.root.createdAt - b.root.createdAt)

  const compact = width < 620
  const cx = width / 2
  const cy = height * 0.5
  const rx = Math.max(120, Math.min(width * 0.4, height * 0.74))
  const ry = Math.max(96, Math.min(height * 0.36, width * 0.3))
  const golden = Math.PI * (3 - Math.sqrt(5))

  const nodes: Node[] = []
  const byId = new Map<string, Node>()
  const edges: Edge[] = []
  const total = threads.length
  const roots: Array<{ threadId: string; index: number; text: string; node: Node }> = []

  threads.forEach((thread, index) => {
    const seed = thread.root
    const isActive = thread.id === activeThreadId
    // Sunflower placement: index 0 lands near the middle, later threads drift
    // out along the golden angle with a little deterministic scatter.
    const spread = total <= 1 ? 0 : Math.sqrt((index + 0.55) / total)
    const jitter = (unit(`${thread.id}|a`) - 0.5) * 0.5
    const angle = index * golden + jitter
    const rootX = cx + Math.cos(angle) * rx * spread * 0.86
    const rootY = cy + Math.sin(angle) * ry * spread * 0.86
    const turnCount = thread.turns.length
    const rootNode: Node = {
      id: seed.id,
      threadId: thread.id,
      role: seed.role,
      root: true,
      active: isActive,
      x: rootX,
      y: rootY,
      r: (isActive ? 10.5 : 7.5) + Math.min(4.5, turnCount * 0.7),
      label: null,
      phase: unit(seed.id) * Math.PI * 2,
      depth: 0
    }
    nodes.push(rootNode)
    byId.set(rootNode.id, rootNode)
    roots.push({ threadId: thread.id, index, text: seed.text, node: rootNode })

    const satellites = thread.turns.filter((turn) => turn.id !== seed.id)
    satellites.forEach((turn, turnIndex) => {
      const parent = turn.parentId ? byId.get(turn.parentId) : null
      const parentNode = parent ?? rootNode
      const orbit = 30 + turn.depth * 15 + (isActive ? 6 : 0)
      const orbitAngle =
        unit(`${turn.id}|o`) * Math.PI * 2 +
        turnIndex * 2.399 +
        Math.atan2(parentNode.y - cy, parentNode.x - cx)
      const x = Math.max(18, Math.min(width - 18, parentNode.x + Math.cos(orbitAngle) * orbit))
      const y = Math.max(
        18,
        Math.min(height - 18, parentNode.y + Math.sin(orbitAngle) * orbit * 0.8)
      )
      const isOther = turn.role === 'other'
      const satellite: Node = {
        id: turn.id,
        threadId: thread.id,
        role: turn.role,
        root: false,
        active: isActive,
        x,
        y,
        r: isOther ? (isActive ? 5.4 : 3.4) : isActive ? 4.8 : 3,
        label:
          isActive && !compact
            ? isOther
              ? `هم‌فکر ${faDigits(turn.depth)}`
              : `تو ${faDigits(turn.depth)}`
            : null,
        phase: unit(turn.id) * Math.PI * 2,
        depth: turn.depth
      }
      nodes.push(satellite)
      byId.set(satellite.id, satellite)
      edges.push({
        key: `${parentNode.id}->${satellite.id}`,
        from: parentNode.id,
        to: satellite.id,
        cross: false,
        weight: isActive ? 1 : 0.45
      })
    })
  })

  // Cross-links: two roots that share a keyword get a faint synapse between
  // them, so the brain reads as one woven organ rather than separate islands.
  const wordSets = roots.map((entry) => ({
    entry,
    words: new Set(keywords(entry.text, 6).map((word) => normalizePersian(word)))
  }))
  const degrees = new Map<string, number>()
  for (let i = 0; i < wordSets.length; i += 1) {
    for (let j = i + 1; j < wordSets.length; j += 1) {
      const a = wordSets[i]
      const b = wordSets[j]
      if (!a || !b) continue
      let shared = 0
      for (const word of a.words) if (b.words.has(word)) shared += 1
      if (!shared) continue
      const da = degrees.get(a.entry.threadId) ?? 0
      const db = degrees.get(b.entry.threadId) ?? 0
      if (da >= 2 || db >= 2) continue
      degrees.set(a.entry.threadId, da + 1)
      degrees.set(b.entry.threadId, db + 1)
      edges.push({
        key: `${a.entry.node.id}~${b.entry.node.id}`,
        from: a.entry.node.id,
        to: b.entry.node.id,
        cross: true,
        weight: Math.min(1, 0.35 + shared * 0.3)
      })
    }
  }

  // Labels only for the active thread so the brain never turns into a wall of
  // text: the selected root gets its keywords, the selected satellites their role.
  for (const entry of roots) {
    const isActive = entry.threadId === activeThreadId
    if (!isActive) continue
    if (compact) {
      entry.node.label = `فکر ${faDigits(entry.index + 1)}`
      continue
    }
    const words = keywords(entry.text, 2)
    entry.node.label = words.length ? words.join(' · ') : `فکر ${faDigits(entry.index + 1)}`
  }

  const hit = nodes
    .filter((node) => node.root || node.active)
    .sort((a, b) => Number(b.root) - Number(a.root))

  return { nodes, byId, edges, hit }
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function FekrgahBrain({
  thoughts,
  activeThreadId,
  activeThoughtId,
  thinking,
  onSelect
}: BrainProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const graphRef = useRef<Graph | null>(null)
  const sizeRef = useRef({ width: 0, height: 0, dpr: 1 })
  const pulsesRef = useRef<Pulse[]>([])
  const flashesRef = useRef<Map<string, number>>(new Map())
  const pointerRef = useRef<{ x: number; y: number } | null>(null)
  const onSelectRef = useRef(onSelect)
  onSelectRef.current = onSelect
  const thinkingRef = useRef(thinking)
  thinkingRef.current = thinking

  // The graph is rebuilt on every data change; it is cheap (tens of nodes)
  // and keeps positions stable in between, so neurons never jump around.
  const signature = useMemo(
    () =>
      thoughts.map((t) => `${t.id}:${t.depth}:${t.role}`).join('|') +
      `#${activeThreadId ?? ''}#${activeThoughtId ?? ''}`,
    [thoughts, activeThreadId, activeThoughtId]
  )

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    const context = canvas.getContext('2d')
    if (!context) return
    const ctx = context

    const reduced = prefersReducedMotion()
    const ambientRand = mulberry32(5757)
    const ambient = Array.from({ length: 56 }, (_, index) => ({
      angle: ambientRand() * Math.PI * 2,
      radius: 0.2 + ambientRand() * 0.86,
      size: 0.6 + ambientRand() * 1.3,
      speed: 0.11 + ambientRand() * 0.22,
      phase: ambientRand() * Math.PI * 2,
      warm: index % 5 === 0
    }))

    // Deterministic background mesh links between neighbouring ambient points.
    const mesh: Array<[number, number]> = []
    for (let i = 0; i < ambient.length; i += 1) {
      for (let j = i + 1; j < ambient.length; j += 1) {
        const a = ambient[i]
        const b = ambient[j]
        if (!a || !b) continue
        const da = Math.abs(a.radius - b.radius)
        const db = Math.abs(Math.sin((a.angle - b.angle) / 2))
        if (da < 0.16 && db < 0.14) mesh.push([i, j])
      }
    }

    let width = 0
    let height = 0
    let dpr = 1
    let raf = 0
    let last = 0
    let spawnClock = 0
    let disposed = false
    let visible = !document.hidden

    const rebuild = () => {
      graphRef.current = buildGraph(thoughts, activeThreadId, activeThoughtId, width, height)
      const valid = new Set(graphRef.current.edges.map((edge) => edge.key))
      pulsesRef.current = pulsesRef.current.filter((pulse) => valid.has(pulse.edge))
    }

    const spawnPulse = () => {
      const graph = graphRef.current
      if (!graph || graph.edges.length === 0) return
      if (pulsesRef.current.length >= 34) return
      // Prefer edges of the active thread so the loop the visitor is reading
      // visibly lights up, while old synapses keep flickering in the back.
      const focused = graph.edges.filter((edge) => {
        const target = graph.byId.get(edge.to)
        return edge.cross || Boolean(target && target.active)
      })
      const pool = focused.length && Math.random() < 0.72 ? focused : graph.edges
      const edge = pool[Math.floor(Math.random() * pool.length)]
      if (!edge) return
      const forward = Math.random() < 0.5
      pulsesRef.current.push({
        edge: edge.key,
        t: forward ? 0 : 1,
        speed: edge.cross ? 0.22 + Math.random() * 0.16 : 0.42 + Math.random() * 0.3,
        hue: edge.cross ? 'cross' : 'thread'
      })
    }

    const drawAmbient = (now: number, seconds: number) => {
      const cx = width / 2
      const cy = height * 0.5
      const rx = Math.max(120, Math.min(width * 0.4, height * 0.74))
      const ry = Math.max(96, Math.min(height * 0.36, width * 0.3))
      const points = ambient.map((point) => {
        const breathe = reduced ? 1 : 1 + Math.sin(seconds * point.speed + point.phase) * 0.06
        const angle = point.angle + (reduced ? 0 : seconds * point.speed * 0.06)
        const radius = Math.min(0.98, point.radius * breathe)
        return {
          x: cx + Math.cos(angle) * rx * radius,
          y: cy + Math.sin(angle) * ry * radius * 0.94,
          size: point.size,
          pulse: 0.5 + 0.5 * Math.sin(seconds * point.speed * 1.6 + point.phase),
          warm: point.warm
        }
      })

      ctx.save()
      ctx.lineWidth = 0.6
      for (const [i, j] of mesh) {
        const a = points[i]
        const b = points[j]
        if (!a || !b) continue
        const distance = Math.hypot(a.x - b.x, a.y - b.y)
        if (distance > 150) continue
        ctx.strokeStyle = `rgba(170, 190, 110, ${(0.05 + 0.06 * (1 - distance / 150)).toFixed(3)})`
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }
      for (const point of points) {
        const alpha = 0.16 + point.pulse * 0.3
        ctx.fillStyle = point.warm
          ? `rgba(232, 214, 158, ${alpha.toFixed(3)})`
          : `rgba(194, 208, 140, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(point.x, point.y, point.size * (0.8 + point.pulse * 0.5), 0, Math.PI * 2)
        ctx.fill()
      }
      // Soft core glow: the brain's centre of gravity.
      const breathe = reduced ? 0.5 : 0.5 + 0.5 * Math.sin(now / 3200)
      const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(rx, ry) * 0.9)
      core.addColorStop(0, `rgba(214, 228, 160, ${(0.14 + breathe * 0.06).toFixed(3)})`)
      core.addColorStop(0.35, 'rgba(132, 151, 74, 0.07)')
      core.addColorStop(1, 'rgba(7, 10, 4, 0)')
      ctx.fillStyle = core
      ctx.beginPath()
      ctx.ellipse(cx, cy, rx * 1.18, ry * 1.22, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    const nodeColor = (node: Node, alpha: number, flash: number) => {
      if (node.role === 'other') {
        return `rgba(${232 + flash * 20}, ${216 + flash * 30}, ${158 + flash * 70}, ${alpha.toFixed(3)})`
      }
      if (node.role === 'you') {
        return `rgba(${210 + flash * 40}, ${232 + flash * 20}, ${140 + flash * 60}, ${alpha.toFixed(3)})`
      }
      return `rgba(${194 + flash * 50}, ${208 + flash * 40}, ${140 + flash * 60}, ${alpha.toFixed(3)})`
    }

    const draw = (now: number, dt: number) => {
      const graph = graphRef.current
      if (!graph) return
      const seconds = now / 1000
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)
      drawAmbient(now, seconds)

      const anyActive = graph.nodes.some((node) => node.active)
      const dim = anyActive ? 0.5 : 0.86

      // Synapses first, neurons on top.
      ctx.save()
      for (const edge of graph.edges) {
        const a = graph.byId.get(edge.from)
        const b = graph.byId.get(edge.to)
        if (!a || !b) continue
        const focused = !edge.cross && (a.active || b.active)
        const baseAlpha = edge.cross
          ? 0.1 + edge.weight * 0.1
          : (focused ? 0.42 : 0.17) * edge.weight
        ctx.strokeStyle = edge.cross
          ? `rgba(196, 214, 150, ${baseAlpha.toFixed(3)})`
          : `rgba(194, 208, 140, ${(baseAlpha * (focused ? 1 : dim)).toFixed(3)})`
        ctx.lineWidth = edge.cross ? 0.7 : focused ? 1.15 : 0.8
        ctx.beginPath()
        if (edge.cross) {
          const mx = (a.x + b.x) / 2
          const my = (a.y + b.y) / 2
          const nx = -(b.y - a.y)
          const ny = b.x - a.x
          const length = Math.hypot(nx, ny) || 1
          const bend = Math.min(70, length * 0.22)
          ctx.moveTo(a.x, a.y)
          ctx.quadraticCurveTo(mx + (nx / length) * bend, my + (ny / length) * bend, b.x, b.y)
        } else {
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
        }
        ctx.stroke()
      }
      ctx.restore()

      // Pulses travel along the edges and make the neuron they reach flash.
      const edgeMap = new Map(graph.edges.map((edge) => [edge.key, edge]))
      const alive: Pulse[] = []
      for (const pulse of pulsesRef.current) {
        const edge = edgeMap.get(pulse.edge)
        if (!edge) continue
        const a = graph.byId.get(edge.from)
        const b = graph.byId.get(edge.to)
        if (!a || !b) continue
        if (dt > 0) pulse.t += pulse.speed * dt * (reduced ? 0 : 1)
        if (pulse.t >= 1) {
          flashesRef.current.set(edge.to, now)
          if (!edge.cross) flashesRef.current.set(edge.from, now)
          continue
        }
        if (pulse.t < 0) {
          flashesRef.current.set(edge.from, now)
          continue
        }
        alive.push(pulse)
        const x = a.x + (b.x - a.x) * pulse.t
        const y = a.y + (b.y - a.y) * pulse.t
        const fade = Math.sin(Math.PI * pulse.t) * 0.75 + 0.25
        const size = pulse.hue === 'cross' ? 1.8 : 2.4
        ctx.save()
        ctx.shadowColor = 'rgba(226, 240, 176, 0.9)'
        ctx.shadowBlur = 12
        ctx.fillStyle =
          pulse.hue === 'cross'
            ? `rgba(214, 228, 178, ${(0.8 * fade).toFixed(3)})`
            : `rgba(242, 248, 208, ${(0.9 * fade).toFixed(3)})`
        ctx.beginPath()
        ctx.arc(x, y, size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
      pulsesRef.current = alive

      const hover = pointerRef.current
      let hoveredId: string | null = null
      if (hover) {
        let bestDistance = 18
        for (const node of graph.hit) {
          const distance = Math.hypot(node.x - hover.x, node.y - hover.y)
          if (distance < Math.max(bestDistance, node.r + 8)) {
            hoveredId = node.id
            bestDistance = distance
          }
        }
      }

      for (const node of graph.nodes) {
        const flashAt = flashesRef.current.get(node.id) ?? -10000
        const since = now - flashAt
        const flash = since >= 0 && since < 900 ? 1 - since / 900 : 0
        const live = !reduced && node.active && thinkingRef.current
        const breathe = reduced
          ? 0.5
          : 0.5 + 0.5 * Math.sin(seconds * (live ? 4.2 : 1.1) + node.phase)
        const halo = node.root
          ? node.r * (2.6 + breathe * 0.9 + flash * 1.4)
          : node.r * 2.6
        const alpha =
          (node.active || node.root || !anyActive ? 1 : dim) *
          (node.active ? 1 : node.root ? 0.92 : 0.72)
        const isHovered = node.id === hoveredId
        const isChosen = node.id === activeThoughtId
        const radius = node.r * (1 + (isHovered ? 0.22 : 0)) + breathe * (node.root ? 0.5 : 0.25)

        ctx.save()
        if (node.root || flash > 0 || node.active) {
          const glow = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, halo)
          glow.addColorStop(
            0,
            `rgba(214, 230, 150, ${(0.3 + flash * 0.34 + (live ? breathe * 0.16 : 0)).toFixed(3)})`
          )
          glow.addColorStop(0.5, `rgba(158, 176, 96, ${(0.1 + flash * 0.16).toFixed(3)})`)
          glow.addColorStop(1, 'rgba(132, 151, 74, 0)')
          ctx.fillStyle = glow
          ctx.beginPath()
          ctx.arc(node.x, node.y, halo, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.shadowColor = 'rgba(220, 236, 160, 0.75)'
        ctx.shadowBlur = (node.active ? 14 : 7) + flash * 14
        ctx.fillStyle = nodeColor(node, alpha, flash)
        ctx.beginPath()
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()

        // Hot centre gives the neuron a lit-filament feel.
        ctx.save()
        ctx.fillStyle = `rgba(255, 255, 240, ${(
          0.55 +
          flash * 0.4 +
          (live ? breathe * 0.2 : 0)
        ).toFixed(3)})`
        ctx.beginPath()
        ctx.arc(
          node.x - radius * 0.18,
          node.y - radius * 0.2,
          Math.max(0.7, radius * 0.32),
          0,
          Math.PI * 2
        )
        ctx.fill()
        ctx.restore()

        if (node.role === 'other') {
          // An outer ring marks the second mind's turns as a different voice.
          ctx.save()
          ctx.strokeStyle = `rgba(240, 228, 180, ${(0.5 + flash * 0.4).toFixed(3)})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.arc(node.x, node.y, radius + 3.4 + (live ? breathe * 1.6 : 0), 0, Math.PI * 2)
          ctx.stroke()
          ctx.restore()
        }

        if (isChosen) {
          ctx.save()
          ctx.strokeStyle = 'rgba(244, 250, 214, 0.85)'
          ctx.lineWidth = 1.4
          ctx.setLineDash([3, 4])
          ctx.lineDashOffset = reduced ? 0 : -seconds * 10
          ctx.beginPath()
          ctx.arc(node.x, node.y, radius + 8, 0, Math.PI * 2)
          ctx.stroke()
          ctx.restore()
        }

        if (node.label) {
          const labelAlpha = node.active ? 0.86 : 0.44
          const label = node.label
          const fontSize = node.root ? 11.5 : 10
          ctx.save()
          ctx.font = `${node.root ? 600 : 500} ${fontSize}px Estedad, Tahoma, system-ui, sans-serif`
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.direction = 'rtl'
          // Keep labels inside the stage by clamping the anchor.
          const approx = ctx.measureText(label).width
          const lx = Math.max(approx / 2 + 8, Math.min(width - approx / 2 - 8, node.x))
          const below = node.y + radius + 15 < height - 8
          const ly = below ? node.y + radius + 15 : node.y - radius - 14
          ctx.lineWidth = 3
          ctx.strokeStyle = `rgba(7, 10, 4, ${(labelAlpha * 0.85).toFixed(3)})`
          ctx.strokeText(label, lx, ly)
          ctx.fillStyle = `rgba(238, 244, 216, ${labelAlpha.toFixed(3)})`
          ctx.fillText(label, lx, ly)
          ctx.restore()
        }
      }
    }

    const tick = (now: number) => {
      if (disposed) return
      if (!visible) {
        raf = window.requestAnimationFrame(tick)
        return
      }
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
      last = now
      if (!reduced) {
        spawnClock += dt
        if (spawnClock >= (thinkingRef.current ? 0.2 : 0.46)) {
          spawnClock = 0
          spawnPulse()
        }
      }
      draw(now, dt)
      if (!reduced) raf = window.requestAnimationFrame(tick)
    }

    const resize = () => {
      const rect = wrap.getBoundingClientRect()
      width = Math.max(280, Math.round(rect.width))
      height = Math.max(340, Math.round(rect.height))
      dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      sizeRef.current = { width, height, dpr }
      rebuild()
      draw(performance.now(), 0)
    }

    const observer = new ResizeObserver(() => resize())
    observer.observe(wrap)
    const onVisibility = () => {
      visible = !document.hidden
      last = 0
    }
    document.addEventListener('visibilitychange', onVisibility)

    resize()
    if (!reduced) raf = window.requestAnimationFrame(tick)

    const toLocal = (clientX: number, clientY: number): { x: number; y: number } | null => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return null
      return {
        x: ((clientX - rect.left) / rect.width) * sizeRef.current.width,
        y: ((clientY - rect.top) / rect.height) * sizeRef.current.height
      }
    }

    const hitTest = (point: { x: number; y: number }): Node | null => {
      const graph = graphRef.current
      if (!graph) return null
      let best: Node | null = null
      let bestDistance = Infinity
      for (const node of graph.hit) {
        const distance = Math.hypot(node.x - point.x, node.y - point.y)
        const reach = Math.max(node.r + 12, 20)
        if (distance <= reach && distance < bestDistance) {
          best = node
          bestDistance = distance
        }
      }
      return best
    }

    const onMove = (event: PointerEvent) => {
      const point = toLocal(event.clientX, event.clientY)
      pointerRef.current = point
      if (!point) return
      canvas.style.cursor = hitTest(point) ? 'pointer' : 'default'
      if (reduced) draw(performance.now(), 0)
    }
    const onLeave = () => {
      pointerRef.current = null
      canvas.style.cursor = 'default'
      if (reduced) draw(performance.now(), 0)
    }
    const onClick = (event: MouseEvent) => {
      const point = toLocal(event.clientX, event.clientY)
      if (!point) return
      const node = hitTest(point)
      if (!node) return
      flashesRef.current.set(node.id, performance.now())
      onSelectRef.current(node.threadId, node.id)
    }

    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)
    canvas.addEventListener('click', onClick)

    return () => {
      disposed = true
      window.cancelAnimationFrame(raf)
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
      canvas.removeEventListener('click', onClick)
    }
    // The signature captures every input that affects the graph.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature])

  return (
    <div className="fekrgah-brain" ref={wrapRef}>
      <canvas
        ref={canvasRef}
        className="fekrgah-brain__canvas"
        role="img"
        aria-label="مغز فکرگاه: نورون‌هایی که فکرها را به هم وصل می‌کنند"
      />
    </div>
  )
}
