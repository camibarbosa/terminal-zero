<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'

import Pip from './components/Pip.vue'
import ControlRoom3D from './components/ControlRoom3D.vue'
import { useGameStore } from './stores/game'

const terminalHistory = ref<string[]>([])

const game = useGameStore()

const name = ref('')
const screen = ref<'home' | 'intro' | 'map' | 'story'>('home')
const introIndex = ref(0)

const introSlides = [
  {
    title: 'Um oi do Pip!',
    text: `Olá, ${name.value || 'humano'}! Boas-vindas ao Data Center Terminal Zero. Eu sou o Pip e vou acompanhar você nesta investigação!`,
    mood: 'normal'
  },
  {
    title: 'O que aconteceu às 17h59?',
    text: 'Na sexta-feira, às 17h59, uma atualização misteriosa derrubou 5 estações da nossa Sala de Controle. Os sistemas estão interligados e precisam de reparo.',
    mood: 'sad'
  },
  {
    title: 'Como você vai aprender a resolver',
    text: 'Tudo bem se Linux, Git, Docker ou CI/CD ainda forem novidade. Antes de cada estação, eu explico o problema e mostro como cada comando funciona!',
    mood: 'normal'
  },
  {
    title: 'Sem decorar comandos no escuro',
    text: 'Em cada etapa, você verá o objetivo, a explicação da função do comando e o estado da estação mudando conforme os serviços voltam a operar.',
    mood: 'happy'
  },
  {
    title: 'Sua jornada começa na Estação 01',
    text: 'Depois de restaurar as 5 estações comigo, você destrava o Plantão de Operações para investigar chamados livremente. Vamos entrar na Sala de Controle!',
    mood: 'crown'
  }
] as const

const currentStation = computed(() =>
  game.stations.find((s: any) => s.id === game.currentStationId)
)

const nextStation = computed(() =>
  game.stations.find((s: any) => !s.completed) || null
)

const pipMapGuidance = computed(() => {
  const playerName = game.player?.name || 'operator'

  if (!nextStation.value) {
    return `Parabéns, ${playerName}! Todas as 5 estações foram restauradas e o Data Center está 100% operando. O Plantão de Operações está liberado, ou você pode entrar em qualquer estação para revisar os comandos!`
  }

  const guides: Record<string, string> = {
    linux: `Olá, ${playerName}! Estamos na Sala de Controle. Para começar nossa investigação do incidente das 17h59, vá até a Estação 01 · Permissões no Servidor para verificar os arquivos e rodar o script de diagnóstico.`,

    git: `Ótimo trabalho na Estação 01, ${playerName}! O diagnóstico revelou que o deploy das 17h59 alterou o código no repositório. Agora vá para a Estação 02 · Controle de Versão para auditar e reverter o commit suspeito.`,

    docker: `Mandou bem no Git, ${playerName}! Com o código revertido, precisamos checar a infraestrutura. Siga agora para a Estação 03 · Containers e Prontidão do Banco para verificar se o PostgreSQL voltou a responder.`,

    cicd: `Banco de dados estabilizado, ${playerName}! Agora precisamos validar a entrega automatizada. Vá até a Estação 04 · Pipeline de Automação para rodar os testes, empacotar e publicar a correção.`,

    saude: `Quase lá, ${playerName}! Só falta confirmar a saúde geral do sistema. Siga para a Estação 05 · Observabilidade e Causa Raiz para checar os logs, validar o health check e concluir a operação!`
  }

  return guides[nextStation.value.id] ||
    `Olá, ${playerName}! Siga para a ${nextStation.value.station} · ${nextStation.value.title} para continuar a restauração.`
})

const currentStep = computed(() =>
  currentStation.value?.steps?.[currentStation.value.currentStep]
)

const command = ref('')
const terminalMessage = ref('')
const terminalOutput = ref<string[]>([])

const inputEl = ref<HTMLInputElement | null>(null)
const termEl = ref<HTMLElement | null>(null)

function focusInput() {
  inputEl.value?.focus()
}

function fillHint() {
  command.value = currentStep.value?.command || ''
  focusInput()
}

const stepNumber = computed(() => {
  const st = currentStation.value
  if (!st) return 0
  return st.completed ? st.totalSteps : Math.min(st.currentStep + 1, st.totalSteps)
})

// ---- Pip falando (efeito de digitação) ----
const spokenText = ref('')
const isTalking = ref(false)
let typeTimer: ReturnType<typeof setInterval> | undefined

function stopTyping() {
  if (typeTimer) {
    clearInterval(typeTimer)
    typeTimer = undefined
  }
  isTalking.value = false
}

function skipTyping() {
  stopTyping()
  spokenText.value = terminalMessage.value
}

watch(
  terminalMessage,
  (text) => {
    stopTyping()
    spokenText.value = ''
    if (!text) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      spokenText.value = text
      return
    }

    let i = 0
    isTalking.value = true
    typeTimer = setInterval(() => {
      i = Math.min(i + 2, text.length)
      spokenText.value = text.slice(0, i)
      if (i >= text.length) stopTyping()
    }, 28)
  },
  { immediate: true }
)

onBeforeUnmount(stopTyping)

// rola o terminal para o fim a cada nova linha
watch(
  () => game.terminalLog.length,
  async () => {
    await nextTick()
    if (termEl.value) termEl.value.scrollTop = termEl.value.scrollHeight
  }
)

const pipMood = ref<
  'normal' | 'sad' | 'happy' | 'crown' | 'shock'
>('normal')

const stationColor: Record<string, string> = {
  linux: '#5ef2ff',
  git: '#7fddb9',
  docker: '#5ef2ff',
  cicd: '#ffe066',
  saude: '#ff9ebb'
}

// Inicia o jogo
async function startGame() {
  try {
    await game.enter(name.value)

    introIndex.value = 0
    screen.value = 'intro'
  } catch {
    // Erro vem da API e é exibido abaixo.
  }
}

// Avança os slides da introdução
function nextIntro() {
  if (introIndex.value < introSlides.length - 1) {
    introIndex.value++
  } else {
    screen.value = 'map'
  }
}

// Abre uma estação
async function openStation(id: string) {
  game.currentStationId = id
  game.resetTerminal()

  terminalOutput.value = []

  const station = game.stations.find((s: any) => s.id === id)

  pipMood.value = 'normal'

  terminalMessage.value = station
    ? `${station.intro}\n\n${station.steps?.[station.currentStep]?.explanation || ''}`
    : ''

  screen.value = 'story'

  await nextTick()
  focusInput()
}

// Executa os comandos no terminal
async function run() {
  if (!command.value.trim()) return

  try {
    const result = await game.runCommand(
      game.currentStationId,
      command.value,
      
    )
    await nextTick()
    focusInput()

    terminalOutput.value = result.output || []

    pipMood.value = result.accepted
      ? (result.completed ? 'crown' : 'happy')
      : 'sad'

    if (result.accepted) {
      const nextExplanation = currentStep.value?.explanation

      terminalMessage.value = result.completed
        ? `${result.message}\n\nEstação restaurada! Você pode voltar à Sala de Controle.`
        : `${result.message}\n\n${nextExplanation || ''}`
    } else {
      terminalMessage.value =
        `${result.message}\n\n${currentStep.value?.explanation || ''}`
    }

    command.value = ''
  } catch (e: any) {
    terminalMessage.value =
      e.response?.data?.message || 'Falha ao conversar com o servidor.'

    pipMood.value = 'sad'
  }
}

// Reexibe a introdução
function replayIntro() {
  introIndex.value = 0
  screen.value = 'intro'
}
</script>

<template>
  <header>
    <div class="brand">
      <Pip :size="38" :mood="pipMood" />
      <span>Terminal Zero</span>
    </div>

    <nav>
      <button @click="screen = 'home'">
        Início
      </button>

      <button
        v-if="game.player"
        @click="screen = 'map'"
      >
        Sala de Controle
      </button>

      <span v-if="game.player" id="cnt">
        Estações: {{ game.completedCount }}/5
      </span>
    </nav>
  </header>

  <main>
    <!-- Tela inicial -->
    <section
      v-if="screen === 'home'"
      class="hero"
    >
      <h1>Terminal Zero</h1>

      <p class="sub">
        O Mistério do Deploy das 17h59
      </p>

      <div class="said home-said">
        <Pip :size="185" :mood="pipMood" />

        <div class="bubble">
          <template v-if="game.player">
            Que bom que você voltou,
            <b>{{ game.player.name }}</b>.
            Vamos continuar restaurando a Sala de Controle?
          </template>

          <template v-else>
            Miau! Eu sou o <b>Pip</b>.
            Vou te mostrar como funcionam os processos
            e comandos de DevOps para resolvermos um incidente.
            Como posso chamar você?
          </template>
        </div>
      </div>

      <div class="tags">
        <span>Linux</span>
        <span>Git</span>
        <span>Docker</span>
        <span>CI/CD</span>
        <span>Observabilidade</span>
      </div>

      <form
        v-if="!game.player"
        @submit.prevent="startGame"
      >
        <input
          v-model="name"
          placeholder="Digite seu nome"
          autocomplete="name"
        />

        <button
          class="btn"
          :disabled="game.busy"
        >
          {{ game.busy ? 'Entrando...' : 'Começar a jogar ▶' }}
        </button>
      </form>

      <p
        v-if="game.error"
        class="error"
      >
        {{ game.error }}
      </p>

      <template v-if="game.player">
        <button
          class="btn"
          @click="screen = 'map'"
        >
          Entrar na Sala de Controle ▶
        </button>

        <button
          class="ghost"
          @click="replayIntro"
        >
          Rever introdução da história
        </button>
      </template>
    </section>

    <!-- Introdução da história -->
    <section
      v-else-if="screen === 'intro'"
      class="intro-wrap"
    >
      <div class="intro-topbar">
        <span class="intro-pill">
          PRIMEIRO DIA NO TERMINAL ZERO
        </span>

        <button
          class="intro-skip"
          @click="screen = 'map'"
        >
          Pular introdução [Esc]
        </button>
      </div>

      <div class="slide-card">
        <h3 class="slide-title">
          {{ introSlides[introIndex].title }}
        </h3>

        <div class="slide-grid">
          <div class="slide-pip-box">
            <Pip
              :size="155"
              :mood="introSlides[introIndex].mood as any"
            />
          </div>

          <div class="slide-art-box">
            <div
              v-if="introIndex === 0"
              class="art-step"
            >
              <small>DEPARTAMENTO DE OPERAÇÕES</small>
              <strong>TERMINAL ZERO</strong>
              <small>Sala de Controle &amp; Infraestrutura</small>
            </div>

            <div
              v-else-if="introIndex === 1"
              class="art-grid"
            >
              <div class="art-item">
                <b>1. Servidor Linux</b>
                Script de diagnóstico travado sem permissão
              </div>

              <div class="art-item">
                <b>2. Código no Git</b>
                Deploy alterou a rota de pagamento
              </div>

              <div class="art-item">
                <b>3. Banco Docker</b>
                PostgreSQL parou de responder
              </div>

              <div class="art-item">
                <b>4. Esteira e Logs</b>
                Testes falhando e serviço em loop
              </div>
            </div>

            <div
              v-else
              class="art-flow"
            >
              <div class="art-step">
                Entender o problema
              </div>

              <span>→</span>

              <div class="art-step">
                Ver como funciona
              </div>

              <span>→</span>

              <div class="art-step">
                Praticar no terminal
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        class="intro-dlg"
        @click="nextIntro"
      >
        <div class="intro-dlg-name">
          Pip
        </div>

        <div class="intro-dlg-text">
          {{ introSlides[introIndex].text }}
        </div>

        <div class="intro-dlg-foot">
          <span class="intro-counter">
            {{ String(introIndex + 1).padStart(2, '0') }} / 05
          </span>

          <button
            class="intro-btn"
            @click.stop="nextIntro"
          >
            {{ introIndex === 4 ? 'Começar [E]' : 'Continuar [E]' }}
          </button>
        </div>
      </div>
    </section>

    <!-- Sala de Controle -->
    <section v-else-if="screen === 'map'">
      <ControlRoom3D
        variant="control"
        :stations="game.stations"
        :next-station-id="nextStation?.id || ''"
        @select-station="openStation"
      />

      <div class="said">
        <Pip
          :size="120"
          :mood="game.completedCount === 5 ? 'crown' : 'normal'"
        />

        <div class="bubble">
          {{ pipMapGuidance }}
        </div>
      </div>

      <div class="map-actions">
        <button
          v-if="nextStation"
          class="btn"
          @click="openStation(nextStation.id)"
        >
          Ir para {{ nextStation.station }} · {{ nextStation.title }} ▶
        </button>

        <button
          class="ghost"
          @click="replayIntro"
        >
          Rever introdução do incidente das 17h59
        </button>
      </div>

      <h2>Sala de Controle · Estações (Passo a Passo)</h2>

      <div class="grid">
        <button
          v-for="s in game.stations"
          :key="s.id"
          class="card"
          :class="{
            done: s.completed,
            next: nextStation?.id === s.id,
            locked: !s.completed && nextStation && nextStation.id !== s.id
          }"
          :style="{ '--c': stationColor[s.id] }"
          :disabled="!s.completed && !!nextStation && nextStation.id !== s.id"
          @click="openStation(s.id)"
        >
          <span class="ic">
            {{
              s.completed
                ? 'Operando · ' + s.station
                : nextStation?.id === s.id
                  ? 'Próxima · ' + s.station
                  : 'Aguardando · ' + s.station
            }}
          </span>

          <b>{{ s.title }}</b>

          <small>{{ s.subtitle }}</small>

          <em>
            {{
              s.completed
                ? 'Concluída (Rever)'
                : nextStation?.id === s.id
                  ? 'Acessar agora ▶'
                  : 'Conclua a ' + nextStation?.station + ' antes'
            }}
          </em>
        </button>
      </div>

      <h2>Sistemas do Data Center</h2>

      <div class="shelf">
        <div
          v-for="s in game.stations"
          :key="s.id"
          class="shelf-item"
          :class="{ got: s.completed }"
        >
          <span>
            {{ s.station }} · {{ s.sticker }}
          </span>

          <small>
            Status: {{ s.completed ? 'Operando' : 'Em incidente' }}
          </small>
        </div>
      </div>

      <h2>Plantão de Operações</h2>

      <p
        v-if="!game.operationsUnlocked"
        class="lock"
      >
        Destrava quando você restaurar as 5 estações da Sala de Controle.
      </p>

      <div
        v-else
        class="concept"
      >
        Plantão liberado! Próxima evolução: chamados com diagnóstico
        livre e múltiplos caminhos de investigação.
      </div>
    </section>

  <!-- Tela da estação -->
    <section
      v-else-if="screen === 'story' && currentStation"
      class="st"
    >
      <div class="st-top">
        <button class="st-back" @click="screen = 'map'">
          <span aria-hidden="true">←</span> Sala de Controle
        </button>

        <h2 class="st-title">
          <span :style="{ color: stationColor[currentStation.id] }">
            {{ currentStation.station }}
          </span>
          · {{ currentStation.title }}
        </h2>
      </div>

      <div class="st-stage">
        <!-- Balão do Pip -->
        <div
          class="st-bubble"
          title="Clique para mostrar o texto todo"
          @click="skipTyping"
        >
          <span class="st-ghost" aria-hidden="true">{{ terminalMessage }}</span>
          <span class="st-typed" aria-hidden="true">{{ spokenText }}<i v-if="isTalking" class="st-caret"></i></span>
          <span class="sr-only" aria-live="polite">{{ terminalMessage }}</span>
        </div>

        <!-- Pip -->
        <div class="st-pip" :class="{ talk: isTalking }">
          <Pip :size="190" :mood="pipMood" />
        </div>

        <!-- Objetivo e progresso -->
        <aside class="st-goal">
          <div class="st-goal-tab">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round"
                aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="12" cy="12" r="1.5" fill="currentColor" />
            </svg>
            Objetivo
          </div>

          <div class="st-goal-body">
            <p class="st-goal-text">
              {{ currentStation.completed
                ? 'Estação restaurada!'
                : (currentStep?.goal || '') }}
            </p>

            <div class="st-progress">
              <span>Progresso</span>
              <div class="st-bar-track">
                <i :style="{ width: (stepNumber / currentStation.totalSteps * 100) + '%' }"></i>
              </div>
              <b>{{ stepNumber }} / {{ currentStation.totalSteps }}</b>
            </div>
          </div>
        </aside>

        <!-- Terminal -->
        <div class="st-terminal" @click="focusInput">
          <div class="st-win">
            <div class="st-tb">
              <i></i><i></i><i></i>
              <span>terminal-zero@{{ currentStation.id }}: ~</span>
            </div>

            <div ref="termEl" class="st-term">
              <p v-if="!game.terminalLog.length" class="st-comment">
                // {{ currentStation.station }} · {{ currentStation.title }}
              </p>
              <p v-if="!game.terminalLog.length" class="st-comment">
                // Digite os comandos aqui no terminal e aperte Enter.
              </p>

              <template v-for="(line, i) in game.terminalLog" :key="i">
                <div class="st-line">
                  <span class="pr">operator@terminal-zero</span><span class="pt">:~$</span>
                  {{ line.command }}
                </div>
                <div v-for="(out, j) in line.output" :key="j" class="st-out">
                  {{ out }}
                </div>
              </template>
            </div>

            <form
              v-if="!currentStation.completed"
              id="st-form"
              class="st-prompt"
              @submit.prevent="run"
            >
              <label for="st-input" class="st-ps1">operator@terminal-zero:~$</label>
              <input
                id="st-input"
                ref="inputEl"
                v-model="command"
                class="st-input"
                type="text"
                autocomplete="off"
                autocapitalize="off"
                spellcheck="false"
                :disabled="game.busy"
                aria-label="Digite o comando"
              />
            </form>
          </div>
        </div>

        <!-- Barra de ação -->
        <div v-if="!currentStation.completed" class="st-actions">
          <div class="st-hint">
            <span class="st-hint-ic" aria-hidden="true">💡</span>
            <span>Clique para preencher:</span>
            <button type="button" class="st-chip" @click="fillHint">
              {{ currentStep?.command }}
            </button>
          </div>

          <button
            class="st-run"
            type="submit"
            form="st-form"
            :disabled="game.busy || !command.trim()"
          >
            Executar <span aria-hidden="true">▶</span>
          </button>
        </div>

        <div v-else class="st-done">
          <b>Resumo DevOps ({{ currentStation.sticker }}):</b>
          <p>{{ currentStation.concept }}</p>
          <button class="st-run" @click="screen = 'map'">
            Voltar à Sala de Controle <span aria-hidden="true">▶</span>
          </button>
        </div>
      </div>
    </section>
  </main>
</template>