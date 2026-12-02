<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'

const props = withDefaults(
  defineProps<{
    mood?: 'normal' | 'sad' | 'happy' | 'crown' | 'shock'
    size?: number
    talking?: boolean
    waveTrigger?: number
  }>(),
  {
    mood: 'normal',
    size: 150,
    talking: false,
    waveTrigger: 0
  }
)


const wavingOnce = ref(false)
let waveTimer: ReturnType<typeof setTimeout> | undefined

function stopWave() {
  if (waveTimer) {
    clearTimeout(waveTimer)
    waveTimer = undefined
  }
  wavingOnce.value = false
}

function playWaveOnce() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  stopWave()
  requestAnimationFrame(() => {
    wavingOnce.value = true
    waveTimer = setTimeout(() => {
      wavingOnce.value = false
    }, 900)
  })
}

watch(
  () => props.waveTrigger,
  (val, prev) => {
    if (val !== prev && val > 0) {
      playWaveOnce()
    }
  }
)
onBeforeUnmount(stopWave)
</script>

<template>
  <div
    class="pip"
    :class="[{ bob: true, talk: talking, 'wave-once': wavingOnce }, `mood-${mood}`]"
    :style="{ width: `${size}px` }"
    aria-label="Pip, mascote do Terminal Zero"
  >
    <svg viewBox="0 0 180 185" role="img" aria-label="Pip">
      <ellipse cx="90" cy="173" rx="48" ry="8" fill="#5ef2ff" opacity=".25" />
      <path
        class="tail"
        d="M124 152 q32 2 30 -24 q-2 -12 -12 -8"
        fill="none"
        stroke="#fff5eb"
        stroke-width="12"
        stroke-linecap="round"
      />

      <!-- Bracinhos nas laterais -->
      <g v-if="mood === 'happy' || mood === 'crown'" class="arms">
        <path
          class="arm-left"
          d="M58 131 C41 129 33 121 36 114 C39 108 47 111 58 122"
          fill="#fff5eb"
          stroke="#e2b6cf"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          class="arm-right"
          d="M122 131 C139 129 147 121 144 114 C141 108 133 111 122 122"
          fill="#fff5eb"
          stroke="#e2b6cf"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <g v-else class="arms">
        <path
          class="arm-left"
          d="M60 127 C44 131 40 145 48 150 C54 153 60 147 62 141"
          fill="#fff5eb"
          stroke="#e2b6cf"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          class="arm-right"
          d="M120 127 C136 131 140 145 132 150 C126 153 120 147 118 141"
          fill="#fff5eb"
          stroke="#e2b6cf"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>

      <!-- Corpo e barriguinha -->
      <ellipse cx="90" cy="142" rx="36" ry="26" fill="#fff5eb" stroke="#e2b6cf" stroke-width="3" />
      <ellipse cx="90" cy="145" rx="22" ry="16" fill="#ffe3f1" />

      <!-- Pezinhos -->
      <g class="feet">
        <ellipse cx="68" cy="166" rx="12" ry="7.5" fill="#fff5eb" stroke="#e2b6cf" stroke-width="3" />
        <path d="M64 164 v5 M69 164 v5" stroke="#e2b6cf" stroke-width="2" stroke-linecap="round" />
        <ellipse cx="112" cy="166" rx="12" ry="7.5" fill="#fff5eb" stroke="#e2b6cf" stroke-width="3" />
        <path d="M111 164 v5 M116 164 v5" stroke="#e2b6cf" stroke-width="2" stroke-linecap="round" />
      </g>

      <polygon
        points="34,62 26,16 72,38"
        fill="#fff5eb"
        stroke="#e2b6cf"
        stroke-width="3.5"
        stroke-linejoin="round"
      />
      <polygon points="40,54 34,26 64,41" fill="#ff9ebb" />
      <polygon
        points="146,62 154,16 108,38"
        fill="#fff5eb"
        stroke="#e2b6cf"
        stroke-width="3.5"
        stroke-linejoin="round"
      />
      <polygon points="140,54 146,26 116,41" fill="#ff9ebb" />
      <path
        d="M30 78 C26 46 54 32 90 32 C126 32 154 46 150 78 C158 86 154 102 142 108 C130 122 112 126 90 126 C68 126 50 122 38 108 C26 102 22 86 30 78Z"
        fill="#fff5eb"
        stroke="#e2b6cf"
        stroke-width="3.5"
      />
      <g v-if="mood !== 'happy' && mood !== 'crown'">
        <g class="blink">
          <circle cx="64" cy="76" r="11" fill="#1e1638" />
          <circle cx="60" cy="72" r="4" fill="#fff" />
          <circle cx="116" cy="76" r="11" fill="#1e1638" />
          <circle cx="112" cy="72" r="4" fill="#fff" />
        </g>
      </g>
      <g v-else>
        <path
          d="M52 82 q12 -17 24 0 M104 82 q12 -17 24 0"
          fill="none"
          stroke="#1e1638"
          stroke-width="5"
          stroke-linecap="round"
        />
      </g>
      <ellipse cx="46" cy="88" rx="8" ry="5" fill="#ff85b3" opacity=".65" />
      <ellipse cx="134" cy="88" rx="8" ry="5" fill="#ff85b3" opacity=".65" />
      <polygon points="85,84 95,84 90,90" fill="#ff6ad5" />
      <path
        v-if="mood === 'sad'"
        class="mouth"
        d="M81 100 q9 -9 18 0"
        fill="none"
        stroke="#5c3d6e"
        stroke-width="3.2"
        stroke-linecap="round"
      />
      <path
        v-else-if="mood === 'happy' || mood === 'crown'"
        class="mouth"
        d="M78 91 q12 20 24 0 z"
        fill="#ff6a8e"
        stroke="#5c3d6e"
        stroke-width="3"
      />
      <ellipse v-else-if="mood === 'shock'" cx="90" cy="99" rx="6" ry="8" fill="#5c3d6e" />
      <path
        v-else
        class="mouth"
        d="M80 93 q5 7 10 -2 q5 9 10 2"
        fill="none"
        stroke="#5c3d6e"
        stroke-width="3.2"
        stroke-linecap="round"
      />
      <polygon
        v-if="mood === 'crown'"
        points="68,36 72,12 84,26 90,6 96,26 108,12 112,36"
        fill="#ffe066"
        stroke="#f59e0b"
        stroke-width="2.5"
        stroke-linejoin="round"
      />
      <path d="M58 121 q32 12 64 0" fill="none" stroke="#5ef2ff" stroke-width="6" stroke-linecap="round" />
      <circle cx="90" cy="131" r="7" fill="#ffe066" stroke="#f59e0b" stroke-width="2" />
    </svg>
  </div>
</template>

<style scoped>
.pip {
  flex: none;
  display: inline-block;
  filter: drop-shadow(0 8px 14px #0006);
}

.pip svg {
  display: block;
  width: 100%;
  height: auto;
}

.bob,
.pip.bob {
  animation: fl 3.2s ease-in-out infinite;
}

@keyframes fl {
  50% {
    transform: translateY(-8px);
  }
}

@keyframes wag {
  50% {
    transform: rotate(14deg);
  }
}

@keyframes tk {
  50% {
    transform: scaleY(1.5);
  }
}

@keyframes bl {
  0%,
  94%,
  100% {
    transform: scaleY(1);
  }

  97% {
    transform: scaleY(.1);
  }
}

@keyframes pip-wave-once {
  0% {
    transform: rotate(0deg);
  }

  25% {
    transform: rotate(-28deg);
  }

  50% {
    transform: rotate(12deg);
  }

  75% {
    transform: rotate(-22deg);
  }

  100% {
    transform: rotate(0deg);
  }
}

.tail {
  transform-box: fill-box;
  transform-origin: 0 100%;
  animation: wag .9s ease-in-out infinite;
}

.arm-left,
.arm-right {
  transform-box: fill-box;
}

.arm-left {
  transform-origin: 100% 25%;
}

.arm-right {
  transform-origin: 0% 25%;
}

.pip.wave-once .arm-right {
  animation: pip-wave-once .85s ease-in-out 1 forwards;
}

.mouth {
  transform-box: fill-box;
  transform-origin: center;
}

.talk .mouth {
  animation: tk .22s ease-in-out infinite;
}

.blink {
  transform-box: fill-box;
  transform-origin: center;
  animation: bl 4.5s infinite;
}

@media (prefers-reduced-motion: reduce) {
  .pip,
  .tail,
  .arm-right,
  .mouth,
  .blink {
    animation: none !important;
  }
}
</style>