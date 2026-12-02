<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import * as THREE from 'three'

export interface StationItem {
  id: string
  station: string
  title: string
  subtitle?: string
  sticker?: string
  completed?: boolean
}

const props = withDefaults(
  defineProps<{
    variant?: 'control' | 'station'
    stations?: StationItem[]
    activeStationId?: string
    nextStationId?: string
  }>(),
  {
    variant: 'control',
    stations: () => [],
    activeStationId: '',
    nextStationId: ''
  }
)

const emit = defineEmits<{
  (e: 'select-station', id: string): void
}>()

// ======================================================
// CONFIGURAÇÃO DO GRID ISOMÉTRICO
// ======================================================
const GRID_SIZE = 10
const WALL_HEIGHT = 3.55
const WALL_THICK = 0.42
const SLAB_DEPTH = 0.52

function tileToWorld(gx: number, gz: number): [number, number] {
  return [gx - (GRID_SIZE - 1) / 2, gz - (GRID_SIZE - 1) / 2]
}

function worldToTile(x: number, z: number): [number, number] {
  const gx = Math.round(x + (GRID_SIZE - 1) / 2)
  const gz = Math.round(z + (GRID_SIZE - 1) / 2)
  return [
    THREE.MathUtils.clamp(gx, 0, GRID_SIZE - 1),
    THREE.MathUtils.clamp(gz, 0, GRID_SIZE - 1)
  ]
}

function tileKey(gx: number, gz: number) {
  return `${gx},${gz}`
}

// ======================================================
// ESTADO REATIVO 
// ======================================================
const host = ref<HTMLDivElement | null>(null)
const isFocused = ref(false)
const hoveredStation = ref<StationItem | null>(null)
const nearbyStation = ref<StationItem | null>(null)
const zoomLevel = ref(1)
const habboChat = ref<string>('')

let chatTimer: ReturnType<typeof setTimeout> | undefined

function sayAsPip(text: string, durationMs = 4200) {
  habboChat.value = text
  if (chatTimer) clearTimeout(chatTimer)
  chatTimer = setTimeout(() => {
    habboChat.value = ''
  }, durationMs)
}

const completedCount = computed(() => props.stations?.filter((s) => s.completed).length ?? 0)
const totalCount = computed(() => props.stations?.length || 5)

// ======================================================
// REFERÊNCIAS THREE.JS
// ======================================================
let renderer: THREE.WebGLRenderer | undefined
let scene: THREE.Scene | undefined
let camera: THREE.OrthographicCamera | undefined
let observer: ResizeObserver | undefined
let clock: THREE.Clock | undefined
let frame = 0

let pipGroup: THREE.Group | undefined
let pipTail: THREE.Mesh | undefined
let pipLeftArm: THREE.Group | undefined
let pipRightArm: THREE.Group | undefined
let pipLeftFoot: THREE.Group | undefined
let pipRightFoot: THREE.Group | undefined

let floorHitPlane: THREE.Mesh | undefined
let hoverTileMesh: THREE.Group | undefined
let clickPulseMesh: THREE.Mesh | undefined
let clickPulseAge = 99

const raycaster = new THREE.Raycaster()
const pointer = new THREE.Vector2(-99, -99)

interface InteractiveZone {
  stationId: string
  fallbackStation: StationItem
  meshGroup: THREE.Object3D
  interactTile: [number, number]
  lookAtTile: [number, number]
  tileHighlight: THREE.Mesh
  tileBorder: THREE.LineSegments
  beacon: THREE.Mesh
  marker: THREE.Group
}

const interactiveZones: InteractiveZone[] = []
const blockedTiles = new Set<string>()
const blinkingLeds: { mesh: THREE.Mesh; speed: number; offset: number; stationId?: string }[] = []
const rollerCrates: { mesh: THREE.Object3D; phase: number }[] = []
const rollerTextures: THREE.CanvasTexture[] = []
const dynamicTextures: THREE.CanvasTexture[] = []
let steamParticles: { mesh: THREE.Mesh; offset: number }[] = []

const keys = { w: false, a: false, s: false, d: false }

const [startX, startZ] = tileToWorld(4, 4)
const pipState = {
  x: startX,
  z: startZ,
  targetRotation: Math.PI * 0.25,
  walkCycle: 0
}

let walkPath: [number, number][] = []
let pendingStationAfterWalk: InteractiveZone | null = null

// ======================================================
// HELPERS DE LÓGICA E PATHFINDING (BFS NO GRID)
// ======================================================
function getStationData(zone: InteractiveZone): StationItem {
  const found = props.stations?.find((s) => s.id === zone.stationId)
  return found ?? zone.fallbackStation
}

function isStationUnlocked(stationId: string): boolean {
  const st = props.stations?.find((s) => s.id === stationId)
  if (st?.completed) return true
  if (!props.nextStationId) return true
  return stationId === props.nextStationId
}

function isTileWalkable(gx: number, gz: number): boolean {
  if (gx < 0 || gx >= GRID_SIZE || gz < 0 || gz >= GRID_SIZE) return false
  return !blockedTiles.has(tileKey(gx, gz))
}

function findPath(start: [number, number], goal: [number, number]): [number, number][] {
  if (start[0] === goal[0] && start[1] === goal[1]) return []
  if (!isTileWalkable(goal[0], goal[1])) return []

  const queue: [number, number][] = [start]
  const cameFrom = new Map<string, [number, number] | null>()
  cameFrom.set(tileKey(start[0], start[1]), null)

  // 8 direções estilo Habbo (diagonais só se os 2 lados adjacentes estiverem livres)
  const dirs: [number, number][] = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1]
  ]

  while (queue.length > 0) {
    const curr = queue.shift()!
    if (curr[0] === goal[0] && curr[1] === goal[1]) {
      const path: [number, number][] = []
      let step: [number, number] | null = curr
      while (step && !(step[0] === start[0] && step[1] === start[1])) {
        path.unshift(step)
        step = cameFrom.get(tileKey(step[0], step[1])) ?? null
      }
      return path
    }

    for (const [dx, dz] of dirs) {
      const nx = curr[0] + dx
      const nz = curr[1] + dz
      if (!isTileWalkable(nx, nz)) continue
      if (dx !== 0 && dz !== 0) {
        if (!isTileWalkable(curr[0] + dx, curr[1]) || !isTileWalkable(curr[0], curr[1] + dz)) {
          continue
        }
      }
      const k = tileKey(nx, nz)
      if (!cameFrom.has(k)) {
        cameFrom.set(k, curr)
        queue.push([nx, nz])
      }
    }
  }
  return []
}

function markBlocked(tiles: [number, number][]) {
  tiles.forEach(([gx, gz]) => blockedTiles.add(tileKey(gx, gz)))
}

// ======================================================
// TEXTURAS PIXEL-ART ESTILO HABBO
// ======================================================
function registerPixelTexture(canvas: HTMLCanvasElement, repeatX = 1, repeatY = 1) {
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.magFilter = THREE.NearestFilter
  tex.minFilter = THREE.NearestFilter
  tex.generateMipmaps = false
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping
    tex.wrapT = THREE.RepeatWrapping
    tex.repeat.set(repeatX, repeatY)
  }
  dynamicTextures.push(tex)
  return tex
}

function createFloorTileTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const ctx = canvas.getContext('2d')!

  const drawTile = (ox: number, oy: number, base: string, light: string, dark: string) => {
    ctx.fillStyle = base
    ctx.fillRect(ox, oy, 32, 32)
    // Highlight topo/esquerda
    ctx.fillStyle = light
    ctx.fillRect(ox, oy, 32, 2)
    ctx.fillRect(ox, oy, 2, 32)
    // Sombra base/direita
    ctx.fillStyle = dark
    ctx.fillRect(ox, oy + 30, 32, 2)
    ctx.fillRect(ox + 30, oy, 2, 32)
    // Detalhe discreto de piso técnico
    ctx.fillStyle = dark
    ctx.fillRect(ox + 4, oy + 4, 2, 2)
    ctx.fillRect(ox + 26, oy + 26, 2, 2)
  }

  drawTile(0, 0, '#ded4ee', '#f3edfc', '#b7a8d3')
  drawTile(32, 0, '#cfc3e4', '#e6ddf5', '#a594c5')
  drawTile(0, 32, '#cfc3e4', '#e6ddf5', '#a594c5')
  drawTile(32, 32, '#ded4ee', '#f3edfc', '#b7a8d3')

  return registerPixelTexture(canvas, GRID_SIZE / 2, GRID_SIZE / 2)
}

function createWallTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 160
  canvas.height = 80
  const ctx = canvas.getContext('2d')!

  // Parede superior creme-lilás
  ctx.fillStyle = '#e7def5'
  ctx.fillRect(0, 0, 160, 48)

  // Painéis verticais sutis estilo Data Center Habbo
  for (let x = 0; x < 160; x += 32) {
    ctx.fillStyle = '#d7cbe9'
    ctx.fillRect(x, 0, 2, 48)
    ctx.fillStyle = '#f4effc'
    ctx.fillRect(x + 2, 0, 1, 48)
  }

  // Faixa neon ciano / lilás no meio
  ctx.fillStyle = '#4e3c7a'
  ctx.fillRect(0, 46, 160, 4)
  ctx.fillStyle = '#6feef8'
  ctx.fillRect(0, 48, 160, 2)

  // Rodapé / meia-parede tecnológica
  ctx.fillStyle = '#a997cc'
  ctx.fillRect(0, 50, 160, 22)
  for (let x = 0; x < 160; x += 16) {
    ctx.fillStyle = '#9784bc'
    ctx.fillRect(x, 52, 2, 18)
  }

  // Rodapé escuro
  ctx.fillStyle = '#4c3c73'
  ctx.fillRect(0, 72, 160, 8)
  ctx.fillStyle = '#6b5896'
  ctx.fillRect(0, 72, 160, 2)

  return registerPixelTexture(canvas, 2, 1)
}

function createRugTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 96
  canvas.height = 96
  const ctx = canvas.getContext('2d')!

  // Borda externa
  ctx.fillStyle = '#2d2054'
  ctx.fillRect(0, 0, 96, 96)
  // Moldura ciano
  ctx.fillStyle = '#5ef2ff'
  ctx.fillRect(3, 3, 90, 90)
  // Borda interna roxa
  ctx.fillStyle = '#3b2b6e'
  ctx.fillRect(6, 6, 84, 84)
  // Detalhe rosa pontilhado nos cantos
  ctx.fillStyle = '#ff9ebb'
  for (let i = 10; i < 86; i += 6) {
    ctx.fillRect(i, 9, 3, 2)
    ctx.fillRect(i, 85, 3, 2)
    ctx.fillRect(9, i, 2, 3)
    ctx.fillRect(85, i, 2, 3)
  }
  // Fundo central tecido pixelado
  ctx.fillStyle = '#483582'
  ctx.fillRect(14, 14, 68, 68)
  for (let y = 14; y < 82; y += 4) {
    for (let x = 14; x < 82; x += 4) {
      if ((x + y) % 8 === 0) {
        ctx.fillStyle = '#533e91'
        ctx.fillRect(x, y, 2, 2)
      }
    }
  }
  // Emblema central "T0"
  ctx.fillStyle = '#ffe066'
  ctx.fillRect(38, 38, 20, 20)
  ctx.fillStyle = '#2d2054'
  ctx.fillRect(41, 41, 14, 14)
  ctx.fillStyle = '#7fddb9'
  ctx.fillRect(44, 44, 8, 8)

  return registerPixelTexture(canvas)
}

function createWindowSkylineTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 96
  canvas.height = 56
  const ctx = canvas.getContext('2d')!

  // Céu das 17h59 
  const bands = ['#1c1440', '#2b1c5a', '#452675', '#6b358a', '#9c4c8f', '#d97a96', '#f2b28c']
  bands.forEach((c, i) => {
    ctx.fillStyle = c
    ctx.fillRect(0, i * 6, 96, 7)
  })

  // Estrelinhas pixeladas
  const stars = [
    [10, 6], [24, 11], [38, 5], [55, 9], [72, 6], [86, 12], [18, 18], [64, 15]
  ]
  ctx.fillStyle = '#fff5d6'
  stars.forEach(([sx, sy]) => ctx.fillRect(sx, sy, 2, 2))

  // Lua crescente pixelada
  ctx.fillStyle = '#ffe066'
  ctx.fillRect(76, 8, 7, 7)
  ctx.fillStyle = '#2b1c5a'
  ctx.fillRect(79, 8, 5, 5)

  // Silhueta de prédios estilo Habbo hotel cityscape
  const buildings = [
    { x: 2, w: 14, h: 22, c: '#231747' },
    { x: 15, w: 16, h: 30, c: '#1a1138' },
    { x: 30, w: 12, h: 20, c: '#291c52' },
    { x: 41, w: 18, h: 33, c: '#180f33' },
    { x: 58, w: 14, h: 24, c: '#24184a' },
    { x: 71, w: 22, h: 28, c: '#1b123b' }
  ]
  buildings.forEach((b) => {
    const top = 56 - b.h
    ctx.fillStyle = b.c
    ctx.fillRect(b.x, top, b.w, b.h)
    // Janelinhas acesas
    for (let wy = top + 3; wy < 53; wy += 5) {
      for (let wx = b.x + 2; wx < b.x + b.w - 3; wx += 4) {
        if ((wx * 7 + wy * 13) % 3 !== 0) {
          ctx.fillStyle = (wx + wy) % 5 === 0 ? '#5ef2ff' : '#ffe066'
          ctx.fillRect(wx, wy, 2, 2)
        }
      }
    }
  })

  return registerPixelTexture(canvas)
}

function createRollerTopTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 32
  canvas.height = 32
  const ctx = canvas.getContext('2d')!

  ctx.fillStyle = '#2a2050'
  ctx.fillRect(0, 0, 32, 32)

  // Trilhos laterais
  ctx.fillStyle = '#534387'
  ctx.fillRect(0, 0, 32, 4)
  ctx.fillRect(0, 28, 32, 4)

  // Rolo metálico + setas ciano/amarelo estilo Habbo Roller
  ctx.fillStyle = '#3d2f6e'
  ctx.fillRect(0, 5, 32, 22)

  // Setinha apontando para +X (direita no rolo)
  ctx.fillStyle = '#5ef2ff'
  for (const ox of [4, 18]) {
    ctx.fillRect(ox, 14, 6, 4)
    ctx.fillRect(ox + 4, 11, 3, 10)
    ctx.fillRect(ox + 6, 13, 2, 6)
    ctx.fillRect(ox + 8, 15, 2, 2)
  }

  const tex = registerPixelTexture(canvas, 1, 1)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  rollerTextures.push(tex)
  return tex
}

function createScreenTexture(type: 'noc' | 'terminal' | 'metrics' | 'git' | 'docker') {
  const canvas = document.createElement('canvas')
  canvas.width = 96
  canvas.height = 54
  const ctx = canvas.getContext('2d')!

  // Fundo CRT/pixel escuro
  ctx.fillStyle = '#140e29'
  ctx.fillRect(0, 0, 96, 54)

  // Barra superior retrô
  ctx.fillStyle = '#2f2359'
  ctx.fillRect(0, 0, 96, 8)
  ctx.fillStyle = '#ff6a8e'
  ctx.fillRect(3, 2, 3, 3)
  ctx.fillStyle = '#ffe066'
  ctx.fillRect(8, 2, 3, 3)
  ctx.fillStyle = '#7fddb9'
  ctx.fillRect(13, 2, 3, 3)

  if (type === 'noc') {
    const colors = ['#7fddb9', '#5ef2ff', '#ffe066', '#ff9ebb']
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = '#251c47'
      ctx.fillRect(4 + i * 22, 12, 19, 14)
      ctx.fillStyle = colors[i]
      ctx.fillRect(6 + i * 22, 14, 10, 3)
      ctx.fillStyle = '#e5dced'
      ctx.fillRect(6 + i * 22, 19, 14, 4)
    }
    // Gráfico pixelado de heartbeat
    ctx.fillStyle = '#5ef2ff'
    const wave = [40, 40, 38, 34, 43, 31, 40, 40, 37, 35, 42, 33, 39, 40, 38, 35, 41, 39]
    wave.forEach((wy, idx) => {
      ctx.fillRect(4 + idx * 5, wy, 4, 2)
    })
    ctx.fillStyle = '#ff9ebb'
    ctx.fillRect(4, 47, 88, 2)
  } else if (type === 'git') {
    // Linha main
    ctx.fillStyle = '#7fddb9'
    ctx.fillRect(8, 18, 80, 3)
    // Branch feature
    ctx.fillStyle = '#ff9ebb'
    ctx.fillRect(28, 18, 3, 18)
    ctx.fillRect(28, 34, 40, 3)
    ctx.fillRect(68, 18, 3, 19)
    // Nós de commit pixelados
    const nodes = [
      { x: 10, y: 16, c: '#7fddb9' },
      { x: 26, y: 16, c: '#5ef2ff' },
      { x: 42, y: 32, c: '#ff9ebb' },
      { x: 56, y: 32, c: '#ffe066' },
      { x: 66, y: 16, c: '#7fddb9' },
      { x: 82, y: 16, c: '#5ef2ff' }
    ]
    nodes.forEach((n) => {
      ctx.fillStyle = '#140e29'
      ctx.fillRect(n.x - 1, n.y - 1, 9, 9)
      ctx.fillStyle = n.c
      ctx.fillRect(n.x, n.y, 7, 7)
    })
  } else if (type === 'terminal') {
    const lineColors = ['#7fddb9', '#5ef2ff', '#ff9ebb', '#ffe066', '#e5dced']
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = '#7fddb9'
      ctx.fillRect(4, 12 + i * 6, 4, 3)
      ctx.fillStyle = lineColors[i % lineColors.length]
      ctx.fillRect(11, 12 + i * 6, 22 + ((i * 19) % 45), 3)
    }
    // Cursor piscante
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(11, 46, 5, 3)
  } else if (type === 'docker') {
    // Containers pixelados + status DB
    const cols = ['#5ef2ff', '#7fddb9', '#c39bff']
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        ctx.fillStyle = cols[(r + c) % 3]
        ctx.fillRect(10 + c * 26, 14 + r * 17, 20, 12)
        ctx.fillStyle = '#140e29'
        ctx.fillRect(13 + c * 26, 17 + r * 17, 4, 6)
        ctx.fillRect(20 + c * 26, 17 + r * 17, 4, 6)
      }
    }
  } else {
    const bars = [0.78, 0.45, 0.9, 0.62, 0.52, 0.85]
    bars.forEach((val, idx) => {
      const bx = 8 + idx * 14
      const bh = Math.round(val * 32)
      ctx.fillStyle = '#251c47'
      ctx.fillRect(bx, 14, 9, 34)
      ctx.fillStyle = val > 0.82 ? '#ff9ebb' : '#7fddb9'
      ctx.fillRect(bx, 48 - bh, 9, bh)
    })
  }

  return registerPixelTexture(canvas)
}

// ======================================================
// HELPERS DE CONSTRUÇÃO HABBO
// ======================================================
let outlineMaterial: THREE.LineBasicMaterial | undefined

function getOutlineMaterial() {
  if (!outlineMaterial) {
    outlineMaterial = new THREE.LineBasicMaterial({
      color: '#21153b',
      transparent: true,
      opacity: 0.52
    })
  }
  return outlineMaterial
}

function mat(color: string, roughness = 0.84, metalness = 0.02) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness })
}

function addHabboBox(
  parent: THREE.Object3D,
  size: [number, number, number],
  pos: [number, number, number],
  color: string,
  options?: {
    roughness?: number
    metalness?: number
    outline?: boolean
    emissive?: string
    emissiveIntensity?: number
    castShadow?: boolean
    receiveShadow?: boolean
    map?: THREE.Texture
  }
) {
  const geometry = new THREE.BoxGeometry(...size)
  const material = new THREE.MeshStandardMaterial({
    color: options?.map ? '#ffffff' : color,
    map: options?.map,
    roughness: options?.roughness ?? 0.82,
    metalness: options?.metalness ?? 0.02,
    emissive: options?.emissive ? new THREE.Color(options.emissive) : new THREE.Color('#000000'),
    emissiveIntensity: options?.emissiveIntensity ?? 0
  })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.position.set(...pos)
  mesh.castShadow = options?.castShadow ?? true
  mesh.receiveShadow = options?.receiveShadow ?? true

  if (options?.outline !== false) {
    const edges = new THREE.EdgesGeometry(geometry)
    const lines = new THREE.LineSegments(edges, getOutlineMaterial())
    mesh.add(lines)
  }

  parent.add(mesh)
  return mesh
}

function addLed(
  parent: THREE.Object3D,
  pos: [number, number, number],
  color: string,
  size = 0.055,
  speed = 2.5,
  offset = 0,
  stationId?: string
) {
  const ledMat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.9,
    roughness: 0.25
  })
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(size, size, size), ledMat)
  mesh.position.set(...pos)
  parent.add(mesh)
  blinkingLeds.push({ mesh, speed, offset, stationId })
  return mesh
}

// ======================================================
// REGISTRO DE ESTAÇÕES INTERATIVAS
// ======================================================
function registerInteractiveStation(
  stationId: string,
  fallbackStation: StationItem,
  meshGroup: THREE.Object3D,
  interactTile: [number, number],
  lookAtTile: [number, number],
  markerWorldPos: [number, number, number]
) {
  meshGroup.traverse((child) => {
    child.userData.stationId = stationId
  })

  const [ix, iz] = tileToWorld(interactTile[0], interactTile[1])

  // Piso iluminado isométrico no tile de interação
  const tileGeo = new THREE.PlaneGeometry(0.88, 0.88)
  const tileMat = new THREE.MeshBasicMaterial({
    color: '#5ef2ff',
    transparent: true,
    opacity: 0.24,
    depthWrite: false
  })
  const tileHighlight = new THREE.Mesh(tileGeo, tileMat)
  tileHighlight.rotation.x = -Math.PI / 2
  tileHighlight.position.set(ix, 0.018, iz)
  tileHighlight.userData.stationId = stationId
  scene?.add(tileHighlight)

  // Contorno quadrado nítido do tile de interação
  const borderGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(0.9, 0.02, 0.9))
  const borderMat = new THREE.LineBasicMaterial({
    color: '#5ef2ff',
    transparent: true,
    opacity: 0.9
  })
  const tileBorder = new THREE.LineSegments(borderGeo, borderMat)
  tileBorder.position.set(ix, 0.02, iz)
  scene?.add(tileBorder)

  // Marcador flutuante estilo seta/cristal Habbo acima da estação
  const marker = new THREE.Group()
  const diamondGeo = new THREE.OctahedronGeometry(0.22, 0)
  const diamondMat = new THREE.MeshStandardMaterial({
    color: '#ffe066',
    emissive: '#ffe066',
    emissiveIntensity: 0.55,
    roughness: 0.25
  })
  const beacon = new THREE.Mesh(diamondGeo, diamondMat)
  beacon.scale.set(0.85, 1.2, 0.85)
  const edges = new THREE.EdgesGeometry(diamondGeo)
  beacon.add(new THREE.LineSegments(edges, getOutlineMaterial()))
  marker.add(beacon)
  marker.position.set(markerWorldPos[0], markerWorldPos[1], markerWorldPos[2])
  marker.userData.baseY = markerWorldPos[1]
  marker.traverse((c) => {
    c.userData.stationId = stationId
  })
  scene?.add(marker)

  interactiveZones.push({
    stationId,
    fallbackStation,
    meshGroup,
    interactTile,
    lookAtTile,
    tileHighlight,
    tileBorder,
    beacon,
    marker
  })
}

// ======================================================
// CONSTRUÇÃO DA SALA CUTAWAY ESTILO HABBO
// ======================================================
function buildHabboRoomShell() {
  if (!scene) return
  const room = new THREE.Group()
  const half = GRID_SIZE / 2

  // 1. Piso principal quadriculado 10x10 (superfície em y = 0)
  const floorTex = createFloorTileTexture()
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: 0.88,
    metalness: 0.02
  })
  const floorTop = new THREE.Mesh(new THREE.PlaneGeometry(GRID_SIZE, GRID_SIZE), floorMat)
  floorTop.rotation.x = -Math.PI / 2
  floorTop.position.y = 0
  floorTop.receiveShadow = true
  room.add(floorTop)

  // Plano invisível para raycast de clique/hover no piso
  floorHitPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(GRID_SIZE, GRID_SIZE),
    new THREE.MeshBasicMaterial({ visible: false })
  )
  floorHitPlane.rotation.x = -Math.PI / 2
  floorHitPlane.position.y = 0.005
  room.add(floorHitPlane)

  // 2. Laje grossa cutaway abaixo do piso (duas camadas clássicas do Habbo)
  addHabboBox(room, [GRID_SIZE + 0.02, 0.12, GRID_SIZE + 0.02], [0, -0.065, 0], '#6c5a99', {
    castShadow: false
  })
  addHabboBox(room, [GRID_SIZE + 0.02, SLAB_DEPTH - 0.12, GRID_SIZE + 0.02], [0, -0.12 - (SLAB_DEPTH - 0.12) / 2, 0], '#37295c', {
    castShadow: false
  })

  // 3. Paredes traseiras grossas estilo Habbo (Back-Left x=-half e Back-Right z=-half)
  const wallTex = createWallTexture()
  const wallInnerMat = new THREE.MeshStandardMaterial({
    map: wallTex,
    roughness: 0.86
  })
  const wallCapMat = mat('#8d7bb8', 0.78)
  const wallOuterMat = mat('#44336e', 0.85)

  // Parede Back-Left (x = -half - WALL_THICK/2, estende de z = -half - WALL_THICK até z = +half)
  const leftWallLen = GRID_SIZE + WALL_THICK
  const leftWallGeo = new THREE.BoxGeometry(WALL_THICK, WALL_HEIGHT + SLAB_DEPTH, leftWallLen)
  const leftWallMats = [
    wallInnerMat, // +X (face visível interna!)
    wallOuterMat, // -X
    wallCapMat, // +Y (topo cutaway!)
    wallOuterMat, // -Y
    wallOuterMat, // +Z (borda frontal esquerda cutaway!)
    wallOuterMat // -Z
  ]
  const leftWall = new THREE.Mesh(leftWallGeo, leftWallMats)
  leftWall.position.set(-half - WALL_THICK / 2, (WALL_HEIGHT - SLAB_DEPTH) / 2, -WALL_THICK / 2)
  leftWall.receiveShadow = true
  leftWall.castShadow = true
  leftWall.add(new THREE.LineSegments(new THREE.EdgesGeometry(leftWallGeo), getOutlineMaterial()))
  room.add(leftWall)

  // Parede Back-Right (z = -half - WALL_THICK/2, estende de x = -half até x = +half)
  const rightWallGeo = new THREE.BoxGeometry(GRID_SIZE, WALL_HEIGHT + SLAB_DEPTH, WALL_THICK)
  const rightWallMats = [
    wallOuterMat, // +X (borda frontal direita cutaway!)
    wallOuterMat, // -X
    wallCapMat, // +Y (topo cutaway!)
    wallOuterMat, // -Y
    wallInnerMat, // +Z (face visível interna!)
    wallOuterMat // -Z
  ]
  const rightWall = new THREE.Mesh(rightWallGeo, rightWallMats)
  rightWall.position.set(0, (WALL_HEIGHT - SLAB_DEPTH) / 2, -half - WALL_THICK / 2)
  rightWall.receiveShadow = true
  rightWall.castShadow = true
  rightWall.add(new THREE.LineSegments(new THREE.EdgesGeometry(rightWallGeo), getOutlineMaterial()))
  room.add(rightWall)

  // 4. Porta de entrada clássica estilo Habbo na parede esquerda (gz = 8)
  const [, doorZ] = tileToWorld(0, 8)
  const doorGroup = new THREE.Group()
  // Moldura da porta
  addHabboBox(doorGroup, [0.12, 2.25, 1.12], [0.02, 1.12, 0], '#5a478a')
  // Recesso escuro da entrada
  addHabboBox(doorGroup, [0.1, 2.04, 0.86], [0.05, 1.02, 0], '#160f2b', { outline: false })
  // Feixe luminoso sutil na soleira
  addHabboBox(doorGroup, [0.14, 0.04, 0.86], [0.06, 0.03, 0], '#5ef2ff', {
    emissive: '#5ef2ff',
    emissiveIntensity: 0.7,
    outline: false
  })
  // Plaquinha luminosa acima da porta
  addHabboBox(doorGroup, [0.1, 0.24, 0.74], [0.06, 2.48, 0], '#2c1f52')
  addHabboBox(doorGroup, [0.04, 0.12, 0.56], [0.11, 2.48, 0], '#7fddb9', {
    emissive: '#7fddb9',
    emissiveIntensity: 0.75,
    outline: false
  })
  doorGroup.position.set(-half, 0, doorZ)
  room.add(doorGroup)

  // Tapetinho de entrada no tile (0, 8) (andável!)
  const [matX, matZ] = tileToWorld(0, 8)
  addHabboBox(room, [0.84, 0.025, 0.9], [matX, 0.012, matZ], '#ff9ebb', { castShadow: false })
  addHabboBox(room, [0.64, 0.03, 0.7], [matX, 0.015, matZ], '#4c3880', { castShadow: false, outline: false })

  // 5. Janela panorâmica estilo Habbo na parede direita (gx = 6..8) mostrando pôr do sol 17h59
  const [winX] = tileToWorld(7, 0)
  const winGroup = new THREE.Group()
  addHabboBox(winGroup, [2.7, 1.65, 0.14], [0, 0, 0], '#f0e6fa')
  addHabboBox(winGroup, [2.84, 0.12, 0.24], [0, -0.85, 0.05], '#fff5ed') // peitoril
  const skyTex = createWindowSkylineTexture()
  const skyMat = new THREE.MeshBasicMaterial({ map: skyTex })
  const skyPane = new THREE.Mesh(new THREE.PlaneGeometry(2.44, 1.38), skyMat)
  skyPane.position.set(0, 0, 0.08)
  winGroup.add(skyPane)
  // Divisórias (mullions) estilo janela Habbo
  addHabboBox(winGroup, [0.08, 1.44, 0.06], [-0.82, 0, 0.09], '#f0e6fa', { outline: false })
  addHabboBox(winGroup, [0.08, 1.44, 0.06], [0.82, 0, 0.09], '#f0e6fa', { outline: false })
  addHabboBox(winGroup, [2.46, 0.07, 0.06], [0, 0.2, 0.09], '#f0e6fa', { outline: false })
  winGroup.position.set(winX, 2.15, -half + 0.06)
  room.add(winGroup)

  // 6. Tapete central Habbo cobrindo tiles (3..5, 3..5)
  const [rugX, rugZ] = tileToWorld(4, 4)
  const rugTex = createRugTexture()
  const rugGeo = new THREE.BoxGeometry(3.04, 0.03, 3.04)
  const rugMats = [
    mat('#2d2054'),
    mat('#2d2054'),
    new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.92 }),
    mat('#2d2054'),
    mat('#2d2054'),
    mat('#2d2054')
  ]
  const rug = new THREE.Mesh(rugGeo, rugMats)
  rug.position.set(rugX, 0.015, rugZ)
  rug.receiveShadow = true
  rug.add(new THREE.LineSegments(new THREE.EdgesGeometry(rugGeo), getOutlineMaterial()))
  room.add(rug)

  // 7. Pôster decorativo pixelado na parede esquerda perto da porta (gz = 7)
  const [, postZ] = tileToWorld(0, 7)
  addHabboBox(room, [0.08, 0.72, 0.62], [-half + 0.05, 2.25, postZ], '#ffe066')
  addHabboBox(room, [0.04, 0.56, 0.48], [-half + 0.09, 2.25, postZ], '#2a2050', { outline: false })
  addHabboBox(room, [0.03, 0.16, 0.3], [-half + 0.11, 2.34, postZ], '#ff9ebb', { outline: false })
  addHabboBox(room, [0.03, 0.14, 0.24], [-half + 0.11, 2.12, postZ], '#5ef2ff', { outline: false })

  scene.add(room)
}

// ======================================================
// MOBIS ESTILO HABBO (AS 5 ESTAÇÕES + DECORAÇÃO)
// ======================================================
function makeHabboServerRack(gx: number, gz: number, rotY = 0, stationId?: string) {
  const [x, z] = tileToWorld(gx, gz)
  const rack = new THREE.Group()

  // Gabinete grosso estilo mobi sci-fi Habbo
  addHabboBox(rack, [0.84, 2.15, 0.78], [0, 1.075, 0], '#8678ad')
  addHabboBox(rack, [0.88, 0.12, 0.82], [0, 2.18, 0], '#b5a7d9') // topo chanfrado
  addHabboBox(rack, [0.7, 1.86, 0.08], [0, 1.08, 0.39], '#251c42')

  for (let i = 0; i < 5; i++) {
    const sy = 0.34 + i * 0.36
    addHabboBox(rack, [0.62, 0.26, 0.06], [0, sy, 0.43], i % 2 ? '#4d3f75' : '#3d3063')
    // Gradezinha de ventilação
    addHabboBox(rack, [0.22, 0.12, 0.03], [0.14, sy, 0.47], '#1c1433', { outline: false })
    for (let j = 0; j < 3; j++) {
      const col = ['#7fddb9', '#ffe066', '#5ef2ff'][j]
      addLed(rack, [-0.22 + j * 0.09, sy, 0.48], col, 0.048, 2.2 + ((i + j) % 3) * 1.4, i * 1.1 + j * 0.6, stationId)
    }
  }

  rack.position.set(x, 0, z)
  rack.rotation.y = rotY
  scene?.add(rack)
  return rack
}

function makeHabboPlant(gx: number, gz: number, tall = false) {
  const [x, z] = tileToWorld(gx, gz)
  const group = new THREE.Group()

  // Vaso chunky estilo Habbo Yukka / Potted Plant
  addHabboBox(group, [0.56, 0.46, 0.56], [0, 0.23, 0], '#d99873')
  addHabboBox(group, [0.64, 0.12, 0.64], [0, 0.48, 0], '#e8b08e')
  addHabboBox(group, [0.48, 0.06, 0.48], [0, 0.53, 0], '#5e4434', { outline: false })

  if (tall) {
    // Tronco Yukka clássico do Habbo!
    addHabboBox(group, [0.16, 0.85, 0.16], [0, 0.94, 0], '#7a593f')
    const layers = [
      { y: 1.38, s: 0.72, c: '#5aa878' },
      { y: 1.62, s: 0.58, c: '#74c48f' },
      { y: 1.84, s: 0.38, c: '#92dba9' }
    ]
    layers.forEach((l, i) => {
      const leaf = addHabboBox(group, [l.s, 0.22, l.s], [0, l.y, 0], l.c)
      leaf.rotation.y = i * 0.55
    })
  } else {
    // Arbusto fofo em blocos
    const bushes: { pos: [number, number, number]; size: [number, number, number]; c: string }[] = [
      { pos: [0, 0.82, 0], size: [0.58, 0.44, 0.58], c: '#5ea87c' },
      { pos: [-0.14, 1.06, 0.1], size: [0.36, 0.3, 0.36], c: '#7fddb9' },
      { pos: [0.15, 0.98, -0.1], size: [0.34, 0.28, 0.34], c: '#74c48f' }
    ]
    bushes.forEach((b) => addHabboBox(group, b.size, b.pos, b.c))
  }

  group.position.set(x, 0, z)
  scene?.add(group)
  return group
}

function makeHabboCoffeeStation(gx: number, gz: number) {
  const [x, z] = tileToWorld(gx, gz)
  const group = new THREE.Group()

  // Balcão retrô da cafeteira do plantão
  addHabboBox(group, [0.84, 0.78, 0.76], [0, 0.39, 0], '#f3e9f7')
  addHabboBox(group, [0.88, 0.08, 0.8], [0, 0.81, 0], '#ff9ebb')
  addHabboBox(group, [0.68, 0.52, 0.05], [0, 0.38, 0.39], '#c5b4e3')

  // Máquina de café Habbo (estilo Mocca Master!)
  addHabboBox(group, [0.46, 0.56, 0.4], [-0.1, 1.13, -0.05], '#5ef2ff')
  addHabboBox(group, [0.32, 0.26, 0.24], [-0.1, 1.04, 0.1], '#251c42')
  // Xícara
  addHabboBox(group, [0.16, 0.16, 0.16], [0.24, 0.93, 0.16], '#ffe066')
  addLed(group, [0.05, 1.32, 0.17], '#7fddb9', 0.05, 1.8, 0.4)

  // Partículas sutis de vapor
  for (let i = 0; i < 3; i++) {
    const p = new THREE.Mesh(
      new THREE.BoxGeometry(0.07, 0.07, 0.07),
      new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.6 })
    )
    p.position.set(0.24, 1.1 + i * 0.14, 0.16)
    group.add(p)
    steamParticles.push({ mesh: p, offset: i * 2.1 })
  }

  group.position.set(x, 0, z)
  scene?.add(group)
  return group
}

// ESTAÇÃO 01 (linux): Mesa de Comando com 3 Monitores Pixel-Art + Cadeira Pod Habbo
function makeLinuxStation() {
  const [x1, z1] = tileToWorld(6, 2)
  const [x2] = tileToWorld(7, 2)
  const cx = (x1 + x2) / 2
  const group = new THREE.Group()

  // Tampo da mesa 2x1 estilo executiva Habbo
  addHabboBox(group, [1.9, 0.12, 0.88], [0, 0.78, 0], '#f6eef9')
  // Borda neon ciano frontal
  addHabboBox(group, [1.86, 0.05, 0.06], [0, 0.72, 0.44], '#5ef2ff', {
    emissive: '#5ef2ff',
    emissiveIntensity: 0.55,
    outline: false
  })
  // Pernas robustas
  addHabboBox(group, [0.22, 0.74, 0.74], [-0.78, 0.37, 0], '#6c5a99')
  addHabboBox(group, [0.22, 0.74, 0.74], [0.78, 0.37, 0], '#6c5a99')
  // Torre PC embaixo da mesa
  addHabboBox(group, [0.34, 0.52, 0.5], [0.46, 0.26, 0], '#37295c')
  addLed(group, [0.46, 0.42, 0.27], '#5ef2ff', 0.05, 3, 0, 'linux')

  // Teclado, mouse e caneca
  addHabboBox(group, [0.58, 0.04, 0.2], [-0.15, 0.86, 0.2], '#37295c')
  addHabboBox(group, [0.12, 0.04, 0.16], [0.28, 0.86, 0.22], '#5ef2ff')
  addHabboBox(group, [0.13, 0.14, 0.13], [-0.72, 0.91, 0.22], '#ff9ebb')

  // 3 Monitores CRT/Retrô-Futuristas voltados para +Z
  const monConfigs: { pos: [number, number, number]; rotY: number; type: 'terminal' | 'noc' | 'metrics' }[] = [
    { pos: [0, 1.24, -0.14], rotY: 0, type: 'terminal' },
    { pos: [-0.62, 1.22, -0.06], rotY: 0.28, type: 'noc' },
    { pos: [0.62, 1.22, -0.06], rotY: -0.28, type: 'metrics' }
  ]

  monConfigs.forEach((cfg) => {
    const mon = new THREE.Group()
    addHabboBox(mon, [0.1, 0.26, 0.1], [0, -0.26, -0.05], '#584880')
    addHabboBox(mon, [0.26, 0.05, 0.2], [0, -0.38, 0], '#584880')
    addHabboBox(mon, [0.58, 0.42, 0.14], [0, 0, 0], '#37295c')

    const tex = createScreenTexture(cfg.type)
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.5, 0.34),
      new THREE.MeshBasicMaterial({ map: tex })
    )
    screen.position.set(0, 0, 0.075)
    mon.add(screen)

    mon.position.set(...cfg.pos)
    mon.rotation.y = cfg.rotY
    group.add(mon)
  })

  // Cadeira Pod estilo Habbo no tile (7, 3) (relativo ao centro cx, z1)
  const chair = new THREE.Group()
  addHabboBox(chair, [0.56, 0.1, 0.56], [0, 0.46, 0], '#5ef2ff') // assento
  addHabboBox(chair, [0.56, 0.54, 0.12], [0, 0.74, 0.24], '#5ef2ff') // encosto
  addHabboBox(chair, [0.1, 0.24, 0.5], [-0.28, 0.62, 0], '#45c8d9') // braço esq
  addHabboBox(chair, [0.1, 0.24, 0.5], [0.28, 0.62, 0], '#45c8d9') // braço dir
  addHabboBox(chair, [0.12, 0.38, 0.12], [0, 0.22, 0], '#37295c') // haste
  addHabboBox(chair, [0.46, 0.07, 0.46], [0, 0.04, 0], '#37295c') // base
  chair.position.set(0.5, 0, 0.92)
  chair.rotation.y = -0.35
  group.add(chair)

  group.position.set(cx, 0, z1)
  scene?.add(group)
  return group
}

// ESTAÇÃO 02 (git): Painel de Branches na Parede Esquerda + Console de Repositório
function makeGitStation() {
  const [x, z1] = tileToWorld(0, 2)
  const [, z2] = tileToWorld(0, 3)
  const cz = (z1 + z2) / 2
  const group = new THREE.Group()

  // Console de arquivo/repositório Git encostado na parede esquerda, voltado para +X
  addHabboBox(group, [0.76, 0.88, 1.82], [-0.08, 0.44, 0], '#5b4b85')
  addHabboBox(group, [0.82, 0.08, 1.88], [-0.08, 0.91, 0], '#ede4f7')

  // Teclado e slots de fita/commit
  addHabboBox(group, [0.28, 0.06, 0.68], [0.06, 0.98, 0.22], '#291f47')
  addHabboBox(group, [0.36, 0.24, 0.48], [-0.06, 1.07, -0.52], '#7fddb9')
  addLed(group, [0.14, 1.08, -0.52], '#7fddb9', 0.055, 2.8, 0.2, 'git')
  addLed(group, [0.14, 1.08, -0.38], '#ffe066', 0.055, 3.6, 1.1, 'git')

  // Painel gigante de Git Branches montado na parede esquerda (voltado para +X)
  const board = new THREE.Group()
  addHabboBox(board, [0.14, 1.32, 1.94], [0, 0, 0], '#2c2052')
  const gitTex = createScreenTexture('git')
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.74, 1.12),
    new THREE.MeshBasicMaterial({ map: gitTex })
  )
  screen.rotation.y = Math.PI / 2
  screen.position.set(0.08, 0, 0)
  board.add(screen)
  board.position.set(-0.42, 2.1, 0)
  group.add(board)

  group.position.set(x, 0, cz)
  scene?.add(group)
  return group
}

// ESTAÇÃO 03 (docker): Cluster de Containers Habbo + Núcleo PostgreSQL
function makeDockerStation() {
  const [x0, z0] = tileToWorld(0, 5)
  const group = new THREE.Group()

  // Pallet técnico base cobrindo (0,5), (0,6) e (1,5) em L
  addHabboBox(group, [0.94, 0.14, 1.92], [0, 0.07, 0.5], '#43346b')
  addHabboBox(group, [0.94, 0.14, 0.94], [1.0, 0.07, 0], '#43346b')

  // Helper para container com nervuras estilo Habbo Cargo Box
  const addContainer = (px: number, py: number, pz: number, color: string) => {
    const c = new THREE.Group()
    addHabboBox(c, [0.84, 0.68, 0.86], [0, 0, 0], color, { roughness: 0.6 })
    // Nervuras brancas/claras
    for (let r = -0.26; r <= 0.26; r += 0.26) {
      addHabboBox(c, [0.87, 0.52, 0.06], [0, 0, r], '#ffffff', { outline: false, roughness: 0.4 })
    }
    // Etiqueta + LED de saúde
    addHabboBox(c, [0.04, 0.18, 0.34], [0.43, 0.14, -0.14], '#1d1438', { outline: false })
    addLed(c, [0.44, 0.16, 0.24], '#7fddb9', 0.06, 2.4, px + py + pz, 'docker')
    c.position.set(px, py, pz)
    group.add(c)
  }

  addContainer(0, 0.48, 0, '#5ef2ff')
  addContainer(0, 0.48, 0.98, '#c39bff')
  addContainer(0, 1.18, 0.46, '#7fddb9')

  // Pod do Banco PostgreSQL no tile (1, 5) (cilindro tech brilhante!)
  const dbPod = new THREE.Group()
  addHabboBox(dbPod, [0.76, 0.16, 0.76], [0, 0.22, 0], '#35275c')
  const coreGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.78, 8) // 8 lados = estético low-poly/voxel Habbo!
  const core = new THREE.Mesh(
    coreGeo,
    new THREE.MeshStandardMaterial({
      color: '#5ef2ff',
      emissive: '#5ef2ff',
      emissiveIntensity: 0.35,
      roughness: 0.3
    })
  )
  core.position.y = 0.68
  core.castShadow = true
  core.add(new THREE.LineSegments(new THREE.EdgesGeometry(coreGeo), getOutlineMaterial()))
  dbPod.add(core)

  // Anéis metálicos do banco
  for (const ry of [0.48, 0.7, 0.92]) {
    addHabboBox(dbPod, [0.68, 0.07, 0.68], [0, ry, 0], '#2c2052')
  }
  addHabboBox(dbPod, [0.76, 0.14, 0.76], [0, 1.14, 0], '#e7def5')
  // Mini tela Docker
  const dTex = createScreenTexture('docker')
  const dScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.26), new THREE.MeshBasicMaterial({ map: dTex }))
  dScreen.position.set(0, 1.38, 0.12)
  addHabboBox(dbPod, [0.54, 0.34, 0.1], [0, 1.38, 0.06], '#2c2052')
  dbPod.add(dScreen)

  dbPod.position.set(1.0, 0, 0)
  group.add(dbPod)

  group.position.set(x0, 0, z0)
  scene?.add(group)
  return group
}

// ESTAÇÃO 04 (cicd): HABBO ROLLERS!! Esteira Build -> Test -> Deploy + Portal de Deploy
function makeCicdStation() {
  const [xStart, zRow] = tileToWorld(5, 6)
  const group = new THREE.Group()

  const stageColors = ['#7fddb9', '#ffe066', '#5ef2ff']
  const topTex = createRollerTopTexture()

  // 3 Habbo Rollers clássicos nos tiles (5,6), (6,6), (7,6)
  for (let i = 0; i < 3; i++) {
    const roller = new THREE.Group()
    // Base do roller
    addHabboBox(roller, [0.92, 0.26, 0.88], [0, 0.13, 0], '#3b2c68')
    // Faixa colorida do estágio (Build / Test / Deploy)
    addHabboBox(roller, [0.76, 0.08, 0.91], [0, 0.14, 0], stageColors[i], {
      emissive: stageColors[i],
      emissiveIntensity: 0.45,
      outline: false
    })
    // Esteira animada superior
    const beltGeo = new THREE.BoxGeometry(0.9, 0.08, 0.82)
    const beltMats = [
      mat('#2a2050'),
      mat('#2a2050'),
      new THREE.MeshStandardMaterial({ map: topTex, roughness: 0.5 }),
      mat('#2a2050'),
      mat('#2a2050'),
      mat('#2a2050')
    ]
    const belt = new THREE.Mesh(beltGeo, beltMats)
    belt.position.set(0, 0.3, 0)
    belt.receiveShadow = true
    belt.add(new THREE.LineSegments(new THREE.EdgesGeometry(beltGeo), getOutlineMaterial()))
    roller.add(belt)

    roller.position.set(i, 0, 0)
    group.add(roller)
  }

  // Caixinhas de Deploy deslizando sobre os Habbo Rollers!
  const crateColors = ['#ff9ebb', '#ffe066']
  crateColors.forEach((col, idx) => {
    const crate = new THREE.Group()
    addHabboBox(crate, [0.34, 0.34, 0.34], [0, 0.52, 0], col)
    addHabboBox(crate, [0.36, 0.06, 0.08], [0, 0.52, 0], '#ffffff', { outline: false })
    group.add(crate)
    rollerCrates.push({ mesh: crate, phase: idx * 0.5 })
  })

  // Portal / Torre de Deploy no tile (8, 6)
  const gate = new THREE.Group()
  addHabboBox(gate, [0.84, 0.92, 0.88], [0, 0.46, 0], '#6c5a99')
  addHabboBox(gate, [0.88, 0.12, 0.92], [0, 0.96, 0], '#ede4f7')
  // Arco de scanner luminoso
  addHabboBox(gate, [0.14, 0.52, 0.14], [-0.34, 1.24, -0.32], '#37295c')
  addHabboBox(gate, [0.14, 0.52, 0.14], [-0.34, 1.24, 0.32], '#37295c')
  addHabboBox(gate, [0.16, 0.12, 0.82], [-0.34, 1.5, 0], '#ffe066', {
    emissive: '#ffe066',
    emissiveIntensity: 0.6
  })
  addLed(gate, [0.43, 0.65, 0.18], '#7fddb9', 0.065, 3.2, 0.3, 'cicd')
  addLed(gate, [0.43, 0.65, 0.0], '#ffe066', 0.065, 2.4, 1.1, 'cicd')
  addLed(gate, [0.43, 0.65, -0.18], '#5ef2ff', 0.065, 4.0, 2.0, 'cicd')
  gate.position.set(3, 0, 0)
  group.add(gate)

  group.position.set(xStart, 0, zRow)
  scene?.add(group)
  return group
}

// ESTAÇÃO 05 (saude): Painel Master NOC na Parede Direita + Console de Observabilidade
function makeNocStation() {
  const [xMid, z0] = tileToWorld(3, 0)
  const group = new THREE.Group()

  // Console largo cobrindo (2,0), (3,0), (4,0), voltado para +Z
  addHabboBox(group, [2.78, 0.82, 0.78], [0, 0.41, -0.04], '#5b4b85')
  addHabboBox(group, [2.86, 0.09, 0.84], [0, 0.86, -0.04], '#f4ecfa')

  // Botões e controles pixelados sobre a bancada
  const btnColors = ['#7fddb9', '#5ef2ff', '#ffe066', '#ff9ebb']
  for (let i = 0; i < 4; i++) {
    addHabboBox(group, [0.22, 0.07, 0.2], [-0.85 + i * 0.3, 0.94, 0.14], btnColors[i], {
      emissive: btnColors[i],
      emissiveIntensity: 0.35
    })
  }
  // Mini tela auxiliar + antena/radar de telemetria
  addHabboBox(group, [0.42, 0.28, 0.22], [0.85, 1.04, 0.04], '#2c2052')
  addLed(group, [0.85, 1.24, 0.04], '#ff9ebb', 0.08, 3.8, 0, 'saude')

  // Telão Master NOC na parede direita (z = -0.44 relativo ao tile gz=0)
  const wallBoard = new THREE.Group()
  addHabboBox(wallBoard, [2.74, 1.56, 0.16], [0, 0, 0], '#2c2052')
  const nocTex = createScreenTexture('noc')
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.52, 1.34),
    new THREE.MeshBasicMaterial({ map: nocTex })
  )
  screen.position.set(0, 0, 0.09)
  wallBoard.add(screen)
  wallBoard.position.set(0, 2.2, -0.42)
  group.add(wallBoard)

  group.position.set(xMid, 0, z0)
  scene?.add(group)
  return group
}

// ======================================================
// PIP EM VERSÃO AVATAR HABBO 3D FOFO E NÍTIDO
// ======================================================
function makeHabboPip() {
  const group = new THREE.Group()
  const white = mat('#fff6ef', 0.72)
  const pink = mat('#ff9ebb', 0.75)
  const dark = mat('#1d1436', 0.35)
  const cyan = mat('#5ef2ff', 0.4)
  const gold = mat('#ffe066', 0.35)

  // Sombra circular clássica de avatar Habbo no piso
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.36, 20),
    new THREE.MeshBasicMaterial({ color: '#1b1236', transparent: true, opacity: 0.34, depthWrite: false })
  )
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = 0.03
  group.add(shadow)

  // Patinhas inferiores fofas e arredondadas (com dedinhos e almofadinha)
  for (const side of [-1, 1]) {
    const footGroup = new THREE.Group()
    footGroup.position.set(side * 0.15, 0.08, 0.05)

    const pawBase = new THREE.Mesh(new THREE.SphereGeometry(0.105, 16, 12), white)
    pawBase.scale.set(0.95, 0.62, 1.22)
    pawBase.castShadow = true
    footGroup.add(pawBase)

    // 3 dedinhos arredondados na ponta da patinha
    for (const toeIdx of [-1, 0, 1]) {
      const toe = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), white)
      toe.scale.set(0.9, 0.78, 1.05)
      toe.position.set(toeIdx * 0.044, -0.012, 0.105 + (toeIdx === 0 ? 0.015 : 0))
      toe.castShadow = true
      footGroup.add(toe)
    }

    // Detalhe suave da almofadinha rosa na frente/base
    const solePad = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8), pink)
    solePad.scale.set(1.0, 0.45, 0.9)
    solePad.position.set(0, -0.042, 0.065)
    footGroup.add(solePad)

    group.add(footGroup)
    if (side === -1) pipLeftFoot = footGroup
    else pipRightFoot = footGroup
  }

  // Corpinho estilo chibi/Habbo
  const bodyGeo = new THREE.SphereGeometry(0.34, 18, 14)
  const body = new THREE.Mesh(bodyGeo, white)
  body.scale.set(0.9, 1.0, 0.82)
  body.position.set(0, 0.44, 0)
  body.castShadow = true
  group.add(body)

  // Barriguinha rosa claro
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 12), mat('#ffe3f1', 0.8))
  belly.scale.set(0.85, 0.85, 0.45)
  belly.position.set(0, 0.42, 0.22)
  group.add(belly)

  // Patinhas superiores articuladas e expressivas
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group()
    pivot.position.set(side * 0.3, 0.57, 0.05)
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.16, 10, 14), white)
    arm.position.set(side * 0.05, -0.1, 0.03)
    arm.rotation.z = side * -0.32
    arm.rotation.x = -0.18
    arm.castShadow = true
    pivot.add(arm)

    const pawTip = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 10), white)
    pawTip.scale.set(0.95, 0.85, 1.05)
    pawTip.position.set(side * 0.085, -0.2, 0.07)
    pawTip.castShadow = true
    pivot.add(pawTip)

    const pawPad = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8), pink)
    pawPad.scale.set(0.9, 0.72, 0.55)
    pawPad.position.set(side * 0.09, -0.205, 0.12)
    pivot.add(pawPad)

    group.add(pivot)
    if (side === -1) pipLeftArm = pivot
    else pipRightArm = pivot
  }

  // Coleira ciano com guizo dourado
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.045, 8, 24), cyan)
  collar.position.set(0, 0.72, 0.01)
  collar.rotation.x = Math.PI / 2.1
  group.add(collar)

  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), gold)
  bell.position.set(0, 0.66, 0.26)
  group.add(bell)

  // Cabeça grande e expressiva (proporção Habbo/Chibi super legível em isométrico!)
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.49, 24, 18), white)
  head.scale.set(1.06, 0.9, 0.84)
  head.position.set(0, 1.14, 0.02)
  head.castShadow = true
  group.add(head)

  for (const side of [-1, 1]) {
    // Orelhas pontudas de gatinho
    const earGeo = new THREE.ConeGeometry(0.21, 0.46, 4)
    const ear = new THREE.Mesh(earGeo, white)
    ear.position.set(side * 0.33, 1.56, 0)
    ear.rotation.z = side === -1 ? 0.24 : -0.24
    ear.rotation.y = Math.PI / 4
    ear.castShadow = true
    ear.add(new THREE.LineSegments(new THREE.EdgesGeometry(earGeo), getOutlineMaterial()))
    group.add(ear)

    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 4), pink)
    inner.position.set(side * 0.33, 1.56, 0.1)
    inner.rotation.z = side === -1 ? 0.24 : -0.24
    inner.rotation.y = Math.PI / 4
    group.add(inner)

    // Olhinhos fofos com brilho
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.08, 14, 12), dark)
    eye.scale.set(0.85, 1.12, 0.5)
    eye.position.set(side * 0.19, 1.18, 0.39)
    group.add(eye)

    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), mat('#ffffff', 0.2))
    glint.position.set(side * 0.19 - 0.02, 1.22, 0.43)
    group.add(glint)

    // Bochechas rosadas
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), pink)
    cheek.scale.set(1.2, 0.6, 0.3)
    cheek.position.set(side * 0.34, 1.05, 0.36)
    group.add(cheek)
  }

  // Narizinho e sorriso
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), mat('#e06c9f'))
  nose.scale.set(1.2, 0.8, 0.6)
  nose.position.set(0, 1.08, 0.42)
  group.add(nose)

  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.015, 6, 16, Math.PI), mat('#5c3d6e'))
  mouth.position.set(0, 1.0, 0.42)
  mouth.rotation.z = Math.PI
  group.add(mouth)

  // Rabinho animado
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.26, -0.22),
    new THREE.Vector3(0.14, 0.24, -0.48),
    new THREE.Vector3(0.18, 0.46, -0.58),
    new THREE.Vector3(0.08, 0.64, -0.5)
  ])
  pipTail = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 18, 0.065, 8, false), white)
  pipTail.castShadow = true
  group.add(pipTail)

  group.position.set(pipState.x, 0, pipState.z)
  pipGroup = group
  scene?.add(group)
}

// ======================================================
// CURSOR ISOMÉTRICO DE TILE (ESTILO HABBO FLOOR HOVER)
// ======================================================
function buildTileCursors() {
  if (!scene) return

  // Hover cursor quadrado branco/ciano
  hoverTileMesh = new THREE.Group()
  const fill = new THREE.Mesh(
    new THREE.PlaneGeometry(0.92, 0.92),
    new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.26, depthWrite: false })
  )
  fill.rotation.x = -Math.PI / 2
  hoverTileMesh.add(fill)

  const border = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(0.94, 0.025, 0.94)),
    new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.95 })
  )
  hoverTileMesh.add(border)
  hoverTileMesh.position.set(0, 0.026, 0)
  hoverTileMesh.visible = false
  scene.add(hoverTileMesh)

  // Pulso de clique no tile destino
  clickPulseMesh = new THREE.Mesh(
    new THREE.RingGeometry(0.22, 0.36, 4),
    new THREE.MeshBasicMaterial({ color: '#5ef2ff', transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false })
  )
  clickPulseMesh.rotation.x = -Math.PI / 2
  clickPulseMesh.rotation.z = Math.PI / 4
  clickPulseMesh.position.set(0, 0.03, 0)
  clickPulseMesh.visible = false
  scene.add(clickPulseMesh)
}

// ======================================================
// CÂMERA ORTOGRÁFICA ISOMÉTRICA + CONTROLES DE ZOOM
// ======================================================
function updateCameraFrustum() {
  if (!host.value || !camera) return
  const w = host.value.clientWidth || 860
  const h = host.value.clientHeight || 460
  const aspect = w / h

  // Garante que todo o quarto 10x10 isométrico caiba com folga em qualquer tela
  const minW = 16.4
  const minH = 12.2
  const frustumH = Math.max(minH, minW / aspect) / zoomLevel.value
  const frustumW = frustumH * aspect

  camera.left = -frustumW / 2
  camera.right = frustumW / 2
  camera.top = frustumH / 2
  camera.bottom = -frustumH / 2
  camera.updateProjectionMatrix()
}

function adjustZoom(delta: number) {
  zoomLevel.value = Number(THREE.MathUtils.clamp(zoomLevel.value + delta, 0.85, 1.55).toFixed(2))
  updateCameraFrustum()
}

function resetZoom() {
  zoomLevel.value = 1
  updateCameraFrustum()
}

// ======================================================
// INTERAÇÃO (MOUSE HOVER, CLIQUE EM TILE OU MOBI, WASD)
// ======================================================
function getHoveredStationFromRay(): InteractiveZone | null {
  const targets = interactiveZones.flatMap((z) => [z.meshGroup, z.tileHighlight, z.marker])
  const hits = raycaster.intersectObjects(targets, true)
  if (hits.length > 0) {
    const id = hits[0].object.userData.stationId
    return interactiveZones.find((z) => z.stationId === id) ?? null
  }
  return null
}

function handlePointerMove(e: MouseEvent) {
  if (!host.value || !camera || !scene || props.variant === 'station') return
  const rect = host.value.getBoundingClientRect()
  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
  pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1

  raycaster.setFromCamera(pointer, camera)

  const zone = getHoveredStationFromRay()
  if (zone) {
    hoveredStation.value = getStationData(zone)
    host.value.style.cursor = 'pointer'
    if (hoverTileMesh) {
      const [ix, iz] = tileToWorld(zone.interactTile[0], zone.interactTile[1])
      hoverTileMesh.position.set(ix, 0.026, iz)
      hoverTileMesh.visible = true
    }
    return
  }

  hoveredStation.value = null

  // Verifica hover em qualquer tile andável do chão estilo Habbo!
  if (floorHitPlane && hoverTileMesh) {
    const floorHits = raycaster.intersectObject(floorHitPlane)
    if (floorHits.length > 0) {
      const pt = floorHits[0].point
      const [gx, gz] = worldToTile(pt.x, pt.z)
      if (isTileWalkable(gx, gz)) {
        const [wx, wz] = tileToWorld(gx, gz)
        hoverTileMesh.position.set(wx, 0.026, wz)
        hoverTileMesh.visible = true
        host.value.style.cursor = 'pointer'
        return
      }
    }
    hoverTileMesh.visible = false
  }

  host.value.style.cursor = 'default'
}

function handlePointerLeave() {
  hoveredStation.value = null
  if (hoverTileMesh) hoverTileMesh.visible = false
}

function triggerClickPulse(gx: number, gz: number) {
  if (!clickPulseMesh) return
  const [wx, wz] = tileToWorld(gx, gz)
  clickPulseMesh.position.set(wx, 0.032, wz)
  clickPulseMesh.visible = true
  clickPulseAge = 0
}

function handleCanvasClick(e: MouseEvent) {
  if (!host.value || !camera || !scene || props.variant === 'station') return
  const rect = host.value.getBoundingClientRect()
  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
  pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1

  raycaster.setFromCamera(pointer, camera)

  // 1. Clicou em uma estação interativa (Mobi)?
  const zone = getHoveredStationFromRay()
  if (zone) {
    const st = getStationData(zone)
    if (!isStationUnlocked(zone.stationId)) {
      const nextSt = props.stations?.find((s) => s.id === props.nextStationId)
      sayAsPip(
        nextSt
          ? `Opa! Primeiro precisamos concluir a ${nextSt.station} (${nextSt.title})!`
          : 'Essa estação ainda está bloqueada.'
      )
      return
    }

    const [ix, iz] = tileToWorld(zone.interactTile[0], zone.interactTile[1])
    const dist = Math.hypot(pipState.x - ix, pipState.z - iz)
    triggerClickPulse(zone.interactTile[0], zone.interactTile[1])

    if (dist < 0.6) {
      emit('select-station', zone.stationId)
    } else {
      const currTile = worldToTile(pipState.x, pipState.z)
      const path = findPath(currTile, zone.interactTile)
      walkPath = path.length > 0 ? path : [zone.interactTile]
      pendingStationAfterWalk = zone
      sayAsPip(`Indo até a ${st.station} · ${st.title}!`, 2600)
    }
    return
  }

  // 2. Clicou em um piso andável estilo Habbo? Pip caminha até o quadrado clicado!
  if (floorHitPlane) {
    const floorHits = raycaster.intersectObject(floorHitPlane)
    if (floorHits.length > 0) {
      const pt = floorHits[0].point
      const targetTile = worldToTile(pt.x, pt.z)
      if (isTileWalkable(targetTile[0], targetTile[1])) {
        const currTile = worldToTile(pipState.x, pipState.z)
        const path = findPath(currTile, targetTile)
        walkPath = path
        pendingStationAfterWalk = null
        triggerClickPulse(targetTile[0], targetTile[1])
      }
    }
  }
}

function handleKeyDown(e: KeyboardEvent) {
  const tag = (e.target as HTMLElement)?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA') return

  const k = e.key.toLowerCase()
  if (k === 'w' || e.key === 'ArrowUp') {
    keys.w = true
    walkPath = []
    pendingStationAfterWalk = null
  }
  if (k === 's' || e.key === 'ArrowDown') {
    keys.s = true
    walkPath = []
    pendingStationAfterWalk = null
  }
  if (k === 'a' || e.key === 'ArrowLeft') {
    keys.a = true
    walkPath = []
    pendingStationAfterWalk = null
  }
  if (k === 'd' || e.key === 'ArrowRight') {
    keys.d = true
    walkPath = []
    pendingStationAfterWalk = null
  }

  if (
    (k === 'e' || e.key === 'Enter') &&
    nearbyStation.value &&
    props.variant === 'control' &&
    isStationUnlocked(nearbyStation.value.id)
  ) {
    emit('select-station', nearbyStation.value.id)
  }
}

function handleKeyUp(e: KeyboardEvent) {
  const k = e.key.toLowerCase()
  if (k === 'w' || e.key === 'ArrowUp') keys.w = false
  if (k === 's' || e.key === 'ArrowDown') keys.s = false
  if (k === 'a' || e.key === 'ArrowLeft') keys.a = false
  if (k === 'd' || e.key === 'ArrowRight') keys.d = false
}

function lerpAngle(a: number, b: number, t: number) {
  const diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI
  return a + (diff < -Math.PI ? diff + Math.PI * 2 : diff) * t
}

// ======================================================
// INICIALIZAÇÃO DA CENA ISOMÉTRICA
// ======================================================
function init() {
  if (!host.value) return
  interactiveZones.length = 0
  blinkingLeds.length = 0
  rollerCrates.length = 0
  rollerTextures.length = 0
  steamParticles = []
  blockedTiles.clear()

  const width = host.value.clientWidth || 860
  const height = host.value.clientHeight || 460

  scene = new THREE.Scene()
  // Fundo transparente para destacar o quarto flutuante sobre o céu estrelado Habbo
  scene.background = null

  camera = new THREE.OrthographicCamera(-10, 10, 6, -6, 0.1, 100)
  // Ângulo dimétrico clássico estilo Habbo Hotel (~30° elevação, 45° azimute)
  camera.position.set(18, 15.2, 18)
  camera.lookAt(0, 1.18, 0)
  updateCameraFrustum()

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setSize(width, height)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.08
  host.value.appendChild(renderer.domElement)

  // Iluminação isométrica clássica de 3 tons (topo claro, esquerda média, direita suave)
  scene.add(new THREE.HemisphereLight('#fff8ff', '#6d5c94', 1.65))

  const keyLight = new THREE.DirectionalLight('#fff2e0', 1.85)
  keyLight.position.set(9, 18, 12)
  keyLight.castShadow = true
  keyLight.shadow.mapSize.set(1024, 1024)
  keyLight.shadow.camera.left = -9
  keyLight.shadow.camera.right = 9
  keyLight.shadow.camera.top = 9
  keyLight.shadow.camera.bottom = -9
  keyLight.shadow.bias = -0.0008
  scene.add(keyLight)

  const rimLight = new THREE.DirectionalLight('#b4b8ff', 0.85)
  rimLight.position.set(-10, 8, -8)
  scene.add(rimLight)

  // 1. Quarto Cutaway Habbo
  buildHabboRoomShell()
  buildTileCursors()

  // 2. Mobis Decorativos fixos
  makeHabboServerRack(0, 0, 0)
  makeHabboServerRack(1, 0, 0)
  makeHabboServerRack(5, 0, 0)
  makeHabboCoffeeStation(8, 0)
  makeHabboPlant(9, 0, true) // Yukka Habbo!
  makeHabboPlant(0, 9, false)
  markBlocked([
    [0, 0],
    [1, 0],
    [5, 0],
    [8, 0],
    [9, 0],
    [0, 9]
  ])

  // 3. As 5 Estações Interativas no Grid
  // Estação 01 (linux)
  const linuxMobi = makeLinuxStation()
  markBlocked([
    [6, 2],
    [7, 2],
    [7, 3]
  ])
  const [lx, lz] = tileToWorld(6.5, 2)
  registerInteractiveStation(
    'linux',
    { id: 'linux', station: 'Estação 01', title: 'Permissões no Servidor' },
    linuxMobi,
    [6, 3],
    [6, 2],
    [lx, 2.25, lz + 0.3]
  )

  // Estação 02 (git)
  const gitMobi = makeGitStation()
  markBlocked([
    [0, 2],
    [0, 3]
  ])
  const [gx, gz] = tileToWorld(0, 2.5)
  registerInteractiveStation(
    'git',
    { id: 'git', station: 'Estação 02', title: 'Controle de Versão' },
    gitMobi,
    [1, 3],
    [0, 3],
    [gx + 0.25, 3.45, gz]
  )

  // Estação 03 (docker)
  const dockerMobi = makeDockerStation()
  markBlocked([
    [0, 5],
    [0, 6],
    [1, 5]
  ])
  const [dx, dz] = tileToWorld(0.4, 5.4)
  registerInteractiveStation(
    'docker',
    { id: 'docker', station: 'Estação 03', title: 'Containers e Prontidão do Banco' },
    dockerMobi,
    [1, 6],
    [0, 6],
    [dx, 2.25, dz]
  )

  // Estação 04 (cicd) — Habbo Rollers!
  const cicdMobi = makeCicdStation()
  markBlocked([
    [5, 6],
    [6, 6],
    [7, 6],
    [8, 6]
  ])
  const [cx, cz] = tileToWorld(6.5, 6)
  registerInteractiveStation(
    'cicd',
    { id: 'cicd', station: 'Estação 04', title: 'Pipeline de Automação (CI/CD)' },
    cicdMobi,
    [6, 7],
    [6, 6],
    [cx, 1.95, cz]
  )

  // Estação 05 (saude) — Painel NOC
  const nocMobi = makeNocStation()
  markBlocked([
    [2, 0],
    [3, 0],
    [4, 0]
  ])
  const [nx, nz] = tileToWorld(3, 0)
  registerInteractiveStation(
    'saude',
    { id: 'saude', station: 'Estação 05', title: 'Observabilidade e Causa Raiz' },
    nocMobi,
    [3, 1],
    [3, 0],
    [nx, 3.3, nz]
  )

  // Posição inicial do Pip
  if (props.variant === 'station' && props.activeStationId) {
    const activeZone = interactiveZones.find((z) => z.stationId === props.activeStationId)
    if (activeZone) {
      const [ix, iz] = tileToWorld(activeZone.interactTile[0], activeZone.interactTile[1])
      const [tx, tz] = tileToWorld(activeZone.lookAtTile[0], activeZone.lookAtTile[1])
      pipState.x = ix
      pipState.z = iz
      pipState.targetRotation = Math.atan2(tx - ix, tz - iz)
    }
  } else {
    const [sx, sz] = tileToWorld(4, 4)
    pipState.x = sx
    pipState.z = sz
    pipState.targetRotation = Math.PI * 0.25
  }

  makeHabboPip()

  // Saudação inicial estilo balão Habbo
  if (props.variant === 'control') {
    const nextSt = props.stations?.find((s) => s.id === props.nextStationId)
    if (nextSt) {
      sayAsPip(`Clique no piso para andar ou na ${nextSt.station} (${nextSt.title})!`, 5200)
    }
  }

  clock = new THREE.Clock()
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const animate = () => {
    frame = window.requestAnimationFrame(animate)
    const dt = Math.min(clock?.getDelta() ?? 0.016, 0.05)
    const t = clock?.getElapsedTime() ?? 0

    // 1. LEDs piscantes dos servidores e mobis
    blinkingLeds.forEach((led) => {
      const mat = led.mesh.material as THREE.MeshStandardMaterial
      const st = led.stationId ? props.stations?.find((s) => s.id === led.stationId) : undefined
      if (st?.completed) {
        mat.color.set('#7fddb9')
        mat.emissive.set('#7fddb9')
        mat.emissiveIntensity = 0.85
      } else {
        mat.emissiveIntensity = 0.45 + Math.sin(t * led.speed + led.offset) * 0.45
      }
    })

    // 2. Animação dos Habbo Rollers (CI/CD) + caixinhas de deploy deslizando
    if (!reduced) {
      rollerTextures.forEach((tex) => {
        tex.offset.x = -(t * 0.65) % 1
      })
      rollerCrates.forEach((rc) => {
        const progress = (t * 0.36 + rc.phase) % 1
        rc.mesh.position.x = -0.3 + progress * 2.9
        rc.mesh.position.y = Math.sin(progress * Math.PI * 6) * 0.018
        // Escala suavemente ao entrar/sair do portal de deploy
        const edgeFade = Math.min(progress * 8, (1 - progress) * 8, 1)
        rc.mesh.scale.setScalar(Math.max(0.01, edgeFade))
      })

      // Vapor fofo do café
      steamParticles.forEach((sp) => {
        const p = (t * 0.55 + sp.offset) % 1
        sp.mesh.position.y = 1.06 + p * 0.48
        ;(sp.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.55
      })
    }

    // 3. Pulso do clique no piso
    if (clickPulseMesh && clickPulseAge < 0.65) {
      clickPulseAge += dt
      const p = Math.min(clickPulseAge / 0.65, 1)
      clickPulseMesh.scale.setScalar(0.6 + p * 0.9)
      ;(clickPulseMesh.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.9
      if (p >= 1) clickPulseMesh.visible = false
    }

    // 4. Atualização dos tiles de estação + marcadores flutuantes Habbo
    interactiveZones.forEach((z) => {
      const st = getStationData(z)
      const isHovered = hoveredStation.value?.id === st.id
      const isNext = props.nextStationId === st.id
      const unlocked = isStationUnlocked(st.id)

      const fillMat = z.tileHighlight.material as THREE.MeshBasicMaterial
      const borderMat = z.tileBorder.material as THREE.LineBasicMaterial
      const beaconMat = z.beacon.material as THREE.MeshStandardMaterial

      if (isHovered && unlocked) {
        fillMat.color.set('#ff9ebb')
        fillMat.opacity = 0.42
        borderMat.color.set('#ff9ebb')
        borderMat.opacity = 1
      } else if (isNext) {
        fillMat.color.set('#ffe066')
        fillMat.opacity = 0.28 + Math.sin(t * 4.5) * 0.12
        borderMat.color.set('#ffe066')
        borderMat.opacity = 0.95
      } else if (st.completed) {
        fillMat.color.set('#7fddb9')
        fillMat.opacity = 0.24
        borderMat.color.set('#7fddb9')
        borderMat.opacity = 0.82
      } else {
        fillMat.color.set('#a89bbf')
        fillMat.opacity = 0.12
        borderMat.color.set('#8c7db0')
        borderMat.opacity = 0.38
      }

      // Marcador flutuante acima da estação
      const baseY = z.marker.userData.baseY ?? 2.2
      if (isNext) {
        z.marker.visible = true
        beaconMat.color.set('#ffe066')
        beaconMat.emissive.set('#ffe066')
        z.marker.position.y = baseY + (reduced ? 0 : Math.sin(t * 4.2) * 0.14)
        z.marker.rotation.y = reduced ? 0 : t * 2.0
        z.marker.scale.setScalar(1.08)
      } else if (st.completed) {
        z.marker.visible = true
        beaconMat.color.set('#7fddb9')
        beaconMat.emissive.set('#7fddb9')
        z.marker.position.y = baseY + (reduced ? 0 : Math.sin(t * 2.2) * 0.06)
        z.marker.rotation.y = reduced ? 0 : t * 0.9
        z.marker.scale.setScalar(0.72)
      } else if (isHovered) {
        z.marker.visible = true
        beaconMat.color.set('#c39bff')
        beaconMat.emissive.set('#c39bff')
        z.marker.position.y = baseY
        z.marker.scale.setScalar(0.75)
      } else {
        z.marker.visible = false
      }
    })

    // 5. Movimento do Pip (WASD isométrico ou Pathfinding clique-a-clique estilo Habbo!)
    if (pipGroup) {
      let moveX = 0
      let moveZ = 0

      // WASD alinhado à tela isométrica (W = cima-tela, S = baixo-tela, A = esq-tela, D = dir-tela)
      if (keys.w) {
        moveX -= 1
        moveZ -= 1
      }
      if (keys.s) {
        moveX += 1
        moveZ += 1
      }
      if (keys.a) {
        moveX -= 1
        moveZ += 1
      }
      if (keys.d) {
        moveX += 1
        moveZ -= 1
      }

      let isMoving = false

      if (moveX !== 0 || moveZ !== 0) {
        const len = Math.hypot(moveX, moveZ)
        moveX /= len
        moveZ /= len
        const speed = 3.5
        const nextX = THREE.MathUtils.clamp(pipState.x + moveX * speed * dt, -4.55, 4.55)
        const nextZ = THREE.MathUtils.clamp(pipState.z + moveZ * speed * dt, -4.55, 4.55)
        const [tgx, tgz] = worldToTile(nextX, nextZ)
        if (isTileWalkable(tgx, tgz)) {
          pipState.x = nextX
          pipState.z = nextZ
        }
        pipState.targetRotation = Math.atan2(moveX, moveZ)
        isMoving = true
      } else if (walkPath.length > 0) {
        const [gx, gz] = walkPath[0]
        const [tx, tz] = tileToWorld(gx, gz)
        const dx = tx - pipState.x
        const dz = tz - pipState.z
        const dist = Math.hypot(dx, dz)
        const stepDist = 3.8 * dt

        if (dist <= stepDist) {
          pipState.x = tx
          pipState.z = tz
          walkPath.shift()

          if (walkPath.length === 0 && pendingStationAfterWalk) {
            const arrived = pendingStationAfterWalk
            pendingStationAfterWalk = null
            const [lx, lz] = tileToWorld(arrived.lookAtTile[0], arrived.lookAtTile[1])
            pipState.targetRotation = Math.atan2(lx - pipState.x, lz - pipState.z)
            if (isStationUnlocked(arrived.stationId)) {
              emit('select-station', arrived.stationId)
            }
          }
        } else {
          pipState.x += (dx / dist) * stepDist
          pipState.z += (dz / dist) * stepDist
          pipState.targetRotation = Math.atan2(dx, dz)
        }
        isMoving = true
      }

      if (isMoving) {
        pipState.walkCycle += dt * 15
      } else {
        pipState.walkCycle = 0
      }

      // Detecta estação próxima para prompt [E]
      let closest: InteractiveZone | null = null
      let minDist = 1.2
      for (const z of interactiveZones) {
        const [ix, iz] = tileToWorld(z.interactTile[0], z.interactTile[1])
        const d = Math.hypot(pipState.x - ix, pipState.z - iz)
        if (d < minDist) {
          minDist = d
          closest = z
        }
      }
      nearbyStation.value = closest ? getStationData(closest) : null

      const bob = isMoving
        ? Math.abs(Math.sin(pipState.walkCycle)) * 0.1
        : reduced
          ? 0
          : Math.sin(t * 2.0) * 0.025

      pipGroup.position.set(pipState.x, 0.02 + bob, pipState.z)
      pipGroup.rotation.y = lerpAngle(pipGroup.rotation.y, pipState.targetRotation, 0.22)
      pipGroup.rotation.z = isMoving ? Math.sin(pipState.walkCycle) * 0.06 : 0

      if (pipLeftArm && pipRightArm) {
        if (isMoving) {
          const swing = Math.sin(pipState.walkCycle) * 0.7
          const bounce = Math.abs(Math.sin(pipState.walkCycle)) * 0.24
          pipLeftArm.rotation.x = THREE.MathUtils.lerp(pipLeftArm.rotation.x, swing, 0.35)
          pipRightArm.rotation.x = THREE.MathUtils.lerp(pipRightArm.rotation.x, -swing, 0.35)
          pipLeftArm.rotation.z = THREE.MathUtils.lerp(pipLeftArm.rotation.z, -(0.14 + bounce), 0.3)
          pipRightArm.rotation.z = THREE.MathUtils.lerp(pipRightArm.rotation.z, 0.14 + bounce, 0.3)
        } else if (!reduced) {
          // Movimento fofo nas patinhas superiores quando parado + aceno periódico com a patinha direita
          const sway = Math.sin(t * 2.8) * 0.2
          const lift = (Math.sin(t * 2.4) * 0.5 + 0.5) * 0.22
          const waveCycle = t % 4.4
          const isWaving = waveCycle > 2.8

          pipLeftArm.rotation.x = THREE.MathUtils.lerp(pipLeftArm.rotation.x, sway, 0.16)
          pipLeftArm.rotation.z = THREE.MathUtils.lerp(pipLeftArm.rotation.z, -0.12 - lift, 0.16)

          if (isWaving) {
            const waveOsc = Math.sin((waveCycle - 2.8) * 14) * 0.32
            pipRightArm.rotation.x = THREE.MathUtils.lerp(pipRightArm.rotation.x, -0.55, 0.2)
            pipRightArm.rotation.z = THREE.MathUtils.lerp(pipRightArm.rotation.z, 1.35 + waveOsc, 0.22)
          } else {
            pipRightArm.rotation.x = THREE.MathUtils.lerp(pipRightArm.rotation.x, -sway, 0.16)
            pipRightArm.rotation.z = THREE.MathUtils.lerp(pipRightArm.rotation.z, 0.12 + lift, 0.16)
          }
        }
      }
      if (pipLeftFoot && pipRightFoot) {
        if (isMoving) {
          const s = Math.sin(pipState.walkCycle)
          pipLeftFoot.position.z = 0.05 + s * 0.11
          pipRightFoot.position.z = 0.05 - s * 0.11
          pipLeftFoot.position.y = 0.08 + Math.max(0, s) * 0.075
          pipRightFoot.position.y = 0.08 + Math.max(0, -s) * 0.075
          pipLeftFoot.rotation.x = -Math.max(0, s) * 0.28
          pipRightFoot.rotation.x = -Math.max(0, -s) * 0.28
        } else {
          pipLeftFoot.position.z = THREE.MathUtils.lerp(pipLeftFoot.position.z, 0.05, 0.25)
          pipRightFoot.position.z = THREE.MathUtils.lerp(pipRightFoot.position.z, 0.05, 0.25)
          pipLeftFoot.position.y = THREE.MathUtils.lerp(pipLeftFoot.position.y, 0.08, 0.25)
          pipRightFoot.position.y = THREE.MathUtils.lerp(pipRightFoot.position.y, 0.08, 0.25)
          pipLeftFoot.rotation.x = THREE.MathUtils.lerp(pipLeftFoot.rotation.x, 0, 0.25)
          pipRightFoot.rotation.x = THREE.MathUtils.lerp(pipRightFoot.rotation.x, 0, 0.25)
        }
      }
      if (pipTail && !reduced) {
        pipTail.rotation.y = Math.sin(t * (isMoving ? 9 : 2.6)) * 0.24
      }
    }

    if (renderer && scene && camera) renderer.render(scene, camera)
  }

  animate()

  window.addEventListener('keydown', handleKeyDown)
  window.addEventListener('keyup', handleKeyUp)

  observer = new ResizeObserver(() => {
    if (!host.value || !renderer || !camera) return
    const w = host.value.clientWidth
    const h = host.value.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h)
    updateCameraFrustum()
  })
  observer.observe(host.value)
}

watch(
  () => props.nextStationId,
  (newId) => {
    if (props.variant !== 'control' || !newId) return
    const st = props.stations?.find((s) => s.id === newId)
    if (st) sayAsPip(`Próximo destino: ${st.station} · ${st.title}!`, 4000)
  }
)

onMounted(() => {
  try {
    init()
  } catch (error) {
    console.error('Não foi possível iniciar a cena 3D:', error)
  }
})

onBeforeUnmount(() => {
  if (chatTimer) clearTimeout(chatTimer)
  cancelAnimationFrame(frame)
  window.removeEventListener('keydown', handleKeyDown)
  window.removeEventListener('keyup', handleKeyUp)
  observer?.disconnect()
  renderer?.dispose()
  dynamicTextures.forEach((tex) => tex.dispose())
  dynamicTextures.length = 0
  if (renderer?.domElement.parentElement) {
    renderer.domElement.parentElement.removeChild(renderer.domElement)
  }
  scene?.traverse((object) => {
    if (object instanceof THREE.Mesh || object instanceof THREE.LineSegments) {
      object.geometry.dispose()
      const mats = Array.isArray(object.material) ? object.material : [object.material]
      mats.forEach((m) => m.dispose())
    }
  })
  outlineMaterial = undefined
})
</script>

<template>
  <div
    ref="host"
    tabindex="0"
    class="control-room-3d habbo-room"
    :class="`scene-${variant}`"
    role="application"
    aria-label="Sala de controle isométrica estilo Habbo do Terminal Zero. Clique no piso para andar, use WASD ou clique em um equipamento para entrar na estação."
    @focus="isFocused = true"
    @blur="isFocused = false"
    @mousemove="handlePointerMove"
    @mouseleave="handlePointerLeave"
    @click="handleCanvasClick"
  >
    <!-- Estrelinhas pixeladas no fundo do quarto flutuante -->
    <div class="habbo-stars" aria-hidden="true"></div>

    <!-- Cabeçalho do quarto estilo Habbo Room Info -->
    <div class="habbo-room-badge">
      <div class="badge-dot"></div>
      <div class="badge-text">
        <span>QUARTO · TERMINAL ZERO</span>
        <strong>{{ variant === 'station' ? 'Estação de Diagnóstico' : 'Sala de Controle 3D' }}</strong>
      </div>
      <div v-if="variant === 'control'" class="badge-count">
        {{ completedCount }}/{{ totalCount }} OK
      </div>
    </div>

    <!-- Controles de Zoom estilo Habbo -->
    <div class="habbo-zoom" @click.stop>
      <button type="button" title="Aproximar zoom" aria-label="Aproximar zoom" @click="adjustZoom(0.18)">+</button>
      <button type="button" title="Afastar zoom" aria-label="Afastar zoom" @click="adjustZoom(-0.18)">−</button>
      <button type="button" title="Resetar visão" aria-label="Resetar visão" @click="resetZoom">1:1</button>
    </div>

    <!-- Balão de fala flutuante clássico estilo Habbo no topo do quarto -->
    <div v-if="variant === 'control' && habboChat" class="habbo-chat-bubble" aria-live="polite">
      <span class="chat-avatar">🐱</span>
      <span class="chat-name">Pip:</span>
      <span class="chat-msg">{{ habboChat }}</span>
    </div>

    <!-- Tooltip de estação sob o cursor -->
    <div v-if="variant === 'control' && hoveredStation" class="habbo-tooltip">
      <span
        class="dot"
        :class="{
          done: hoveredStation.completed,
          next: nextStationId === hoveredStation.id
        }"
      ></span>
      <span>
        {{ hoveredStation.station }} · <strong>{{ hoveredStation.title }}</strong> —
        {{
          hoveredStation.completed
            ? 'Operando · Clique para rever'
            : nextStationId === hoveredStation.id
              ? 'Próxima missão · Clique para ir'
              : 'Bloqueada · Conclua a anterior primeiro'
        }}
      </span>
    </div>

    <!-- Prompt para entrar quando o Pip estiver no tile da estação -->
    <div
      v-else-if="variant === 'control' && nearbyStation && isStationUnlocked(nearbyStation.id)"
      class="habbo-prompt"
      @click.stop="emit('select-station', nearbyStation.id)"
    >
      <kbd>E</kbd>
      <span>Usar <strong>{{ nearbyStation.station }} · {{ nearbyStation.title }}</strong></span>
    </div>

    <!-- Barra de dica de controles estilo Habbo -->
    <div class="habbo-controls-hint" :class="{ active: isFocused }">
      <span>Clique no piso ou</span>
      <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>
      <template v-if="variant === 'control'">
        <span class="sep">·</span>
        <span>Clique nos mobis</span>
      </template>
    </div>
  </div>
</template>

<style scoped>
.control-room-3d.habbo-room {
  position: relative;
  width: 100%;
  height: 460px;
  overflow: hidden;
  border-radius: 22px;
  border: 3px solid #594699;
  background:
    radial-gradient(circle at 50% 42%, #2a1e54 0%, #171030 68%, #0e0920 100%);
  box-shadow:
    0 14px 32px rgba(10, 6, 26, 0.55),
    inset 0 2px 0 rgba(255, 255, 255, 0.14);
  isolation: isolate;
  outline: none;
  margin-bottom: 18px;
}

.habbo-stars {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  opacity: 0.55;
  background-image:
    radial-gradient(2px 2px at 12% 18%, #fff6d6 100%, transparent),
    radial-gradient(2px 2px at 26% 10%, #5ef2ff 100%, transparent),
    radial-gradient(2px 2px at 78% 14%, #ffe066 100%, transparent),
    radial-gradient(2px 2px at 88% 28%, #ff9ebb 100%, transparent),
    radial-gradient(2px 2px at 8% 68%, #c39bff 100%, transparent),
    radial-gradient(2px 2px at 92% 76%, #fff6d6 100%, transparent),
    radial-gradient(2px 2px at 16% 86%, #5ef2ff 100%, transparent),
    radial-gradient(2px 2px at 82% 88%, #7fddb9 100%, transparent);
}

.control-room-3d :deep(canvas) {
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
  height: 100%;
  outline: none;
}

/* Badge do Quarto estilo Habbo */
.habbo-room-badge {
  position: absolute;
  left: 14px;
  top: 14px;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 12px;
  border-radius: 12px;
  background: #231845ee;
  border: 2px solid #6b56b3;
  box-shadow: 0 4px 0 #120b26;
  color: #f7f0ff;
  pointer-events: none;
}

.badge-dot {
  width: 10px;
  height: 10px;
  border-radius: 3px;
  background: #7fddb9;
  box-shadow: 0 0 8px #7fddb9;
}

.badge-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.badge-text span {
  font-size: 9px;
  font-weight: 900;
  letter-spacing: 0.12em;
  color: #b7a4e6;
}

.badge-text strong {
  font-size: 13px;
  font-weight: 900;
  color: #fff;
}

.badge-count {
  padding: 3px 8px;
  border-radius: 8px;
  background: #5ef2ff;
  color: #160f29;
  font-size: 11px;
  font-weight: 900;
}

/* Botões de Zoom estilo Habbo */
.habbo-zoom {
  position: absolute;
  right: 14px;
  top: 14px;
  z-index: 3;
  display: flex;
  gap: 5px;
}

.habbo-zoom button {
  min-width: 30px;
  height: 30px;
  padding: 0 7px;
  border-radius: 9px;
  border: 2px solid #6b56b3;
  background: #231845ee;
  color: #f5f0ff;
  font: 900 12px/1 inherit;
  cursor: pointer;
  box-shadow: 0 3px 0 #120b26;
  transition: transform 0.1s, border-color 0.12s;
}

.habbo-zoom button:hover {
  border-color: #5ef2ff;
  transform: translateY(-1px);
}

.habbo-zoom button:active {
  transform: translateY(2px);
  box-shadow: 0 1px 0 #120b26;
}

/* Balão de Fala Clássico Habbo */
.habbo-chat-bubble {
  position: absolute;
  left: 14px;
  bottom: 12px;
  z-index: 4;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: min(54%, 430px);
  padding: 6px 12px;
  border-radius: 14px;
  background: #fffaf4;
  color: #1a1033;
  border: 2px solid #231545;
  box-shadow: 0 4px 0 rgba(18, 11, 38, 0.55);
  font-size: 12px;
  line-height: 1.25;
  pointer-events: none;
  animation: habboPop 0.22s ease-out;
}

.chat-avatar {
  font-size: 14px;
  line-height: 1;
}

.chat-name {
  font-weight: 900;
  color: #4c2799;
}

.chat-msg {
  font-weight: 700;
}

@keyframes habboPop {
  from {
    opacity: 0;
    transform: translateY(6px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Tooltip e Prompt estilo janela Habbo */
.habbo-tooltip,
.habbo-prompt {
  position: absolute;
  left: 50%;
  bottom: 48px;
  transform: translateX(-50%);
  z-index: 4;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  border-radius: 12px;
  background: #1b1236f0;
  color: #fff6ed;
  border: 2px solid #6b56b3;
  box-shadow: 0 4px 0 #0d081d;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
}

.habbo-prompt {
  cursor: pointer;
  border-color: #5ef2ff;
  background: #251a4cf5;
}

.habbo-tooltip .dot {
  width: 9px;
  height: 9px;
  border-radius: 3px;
  background: #a89bbf;
}

.habbo-tooltip .dot.next {
  background: #ffe066;
  box-shadow: 0 0 8px #ffe066;
}

.habbo-tooltip .dot.done {
  background: #7fddb9;
  box-shadow: 0 0 8px #7fddb9;
}

.habbo-prompt kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: #5ef2ff;
  color: #160f29;
  font-weight: 900;
  font-size: 11px;
  box-shadow: 0 2px 0 #2b8a99;
}

/* Dica de controles no canto inferior direito */
.habbo-controls-hint {
  position: absolute;
  right: 14px;
  bottom: 12px;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 5px 10px;
  border-radius: 10px;
  background: #231845dd;
  border: 2px solid #594699;
  color: #dfd4f7;
  font-size: 11px;
  font-weight: 800;
  pointer-events: none;
}

.habbo-controls-hint.active {
  border-color: #5ef2ff;
}

.habbo-controls-hint .sep {
  opacity: 0.45;
  margin: 0 2px;
}

.habbo-controls-hint kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 19px;
  height: 19px;
  padding: 0 4px;
  border-radius: 5px;
  background: #3a2b6e;
  border: 1px solid #7561bd;
  font-family: inherit;
  font-size: 10px;
  font-weight: 900;
  color: #fff;
}

.scene-station {
  height: 260px;
}

@media (max-width: 650px) {
  .control-room-3d.habbo-room {
    height: 330px;
    border-radius: 16px;
  }
  .scene-station {
    height: 210px;
  }
  .habbo-chat-bubble {
    left: 10px;
    bottom: 42px;
    max-width: calc(100% - 20px);
    font-size: 11px;
  }
  .habbo-tooltip,
  .habbo-prompt {
    bottom: 44px;
    font-size: 11px;
    max-width: 92%;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .habbo-controls-hint {
    right: 10px;
    bottom: 8px;
    font-size: 10px;
  }
}
</style>