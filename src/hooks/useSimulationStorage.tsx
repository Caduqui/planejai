import type { SimulationFormData } from '@/data/simulation'
import type { InsightData } from '@/services/aiService'

const LOCAL_STORAGE_KEY = 'simulation-data'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

export type SimulationRecord = SimulationFormData & {
  id: string
  createdAt: string
  insight?: InsightData
  chatHistory?: ChatMessage[]
}

function readAll(): SimulationRecord[] {
  const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
  return storage ? (JSON.parse(storage) as SimulationRecord[]) : []
}

function writeAll(records: SimulationRecord[]) {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(records))
}

export const useSimulationStorage = () => {
  const saveFormData = (formData: SimulationFormData) => {
    const id = crypto.randomUUID()
    const record: SimulationRecord = {
      ...formData,
      id,
      createdAt: new Date().toISOString(),
    }

    writeAll([...readAll(), record])

    return id
  }

  const getFormData = (id: string): SimulationRecord | null => {
    return readAll().find((record) => record.id === id) || null
  }

  const getAllSimulations = (): SimulationRecord[] => {
    return readAll().sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
  }

  const updateSimulationInsight = (id: string, insight: InsightData) => {
    const updated = readAll().map((record) =>
      record.id === id
        ? ({ ...record, insight } as SimulationRecord)
        : record,
    )
    writeAll(updated)
  }

  const deleteSimulation = (id: string) => {
    writeAll(readAll().filter((record) => record.id !== id))
  }

  const getChatHistory = (id: string): ChatMessage[] => {
    return getFormData(id)?.chatHistory ?? []
  }

  const saveChatHistory = (id: string, chatHistory: ChatMessage[]) => {
    const updated = readAll().map((record) =>
      record.id === id
        ? ({ ...record, chatHistory } as SimulationRecord)
        : record,
    )
    writeAll(updated)
  }

  return {
    saveFormData,
    getFormData,
    getAllSimulations,
    updateSimulationInsight,
    deleteSimulation,
    getChatHistory,
    saveChatHistory,
  }
}

