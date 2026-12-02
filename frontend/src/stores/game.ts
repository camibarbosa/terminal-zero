import { defineStore } from 'pinia'
import { api } from '../services/api'

export const useGameStore = defineStore('game', {
  state: () => ({
    player: null as null | { id: string; name: string },
    progress: null as any,
    busy: false,
    error: '',
    currentStationId: '',
    terminalLog: [] as { command: string; output: string[]; accepted: boolean }[]
  }),
  getters: {
    stations: (state) => state.progress?.stations ?? [],
    operationsUnlocked: (state) => Boolean(state.progress?.operationsUnlocked),
    completedCount: (state) => state.progress?.completedStations ?? 0
  },
  actions: {
    async enter(name: string) {
      this.busy = true; this.error = ''
      try {
        const { data } = await api.post('/players', { name })
        this.player = data
        await this.loadProgress()
      } catch (e: any) {
        this.error = e.response?.data?.message || 'Não foi possível iniciar. Tente novamente.'
        const details = e.response?.data?.details
        if (details?.length) this.error = details.join(' ')
        throw e
      } finally { this.busy = false }
    },
    async loadProgress() {
      if (!this.player) return
      const { data } = await api.get(`/players/${this.player.id}/progress`)
      this.progress = data
    },
    async runCommand(stationId: string, command: string) {
      if (!this.player) return
      const { data } = await api.post(`/players/${this.player.id}/stations/${stationId}/commands`, { command })
      this.terminalLog.push({ command, output: data.output ?? [], accepted: data.accepted })
      await this.loadProgress()
      return data
    },
    resetTerminal() { this.terminalLog = [] }
  }
})