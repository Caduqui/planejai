import { useState } from 'react'

import { buildChatPrompt } from '@/data/aiPrompt'
import {
  type ChatMessage,
  useSimulationStorage,
} from '@/hooks/useSimulationStorage'
import { getChatAnswer } from '@/services/aiService'

export function useChat(simulationId: string) {
  const { getFormData, getChatHistory, saveChatHistory } =
    useSimulationStorage()

  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    getChatHistory(simulationId),
  )
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const sendMessage = async (question: string) => {
    const trimmedQuestion = question.trim()

    if (!trimmedQuestion || isLoading) {
      return
    }

    const simulation = getFormData(simulationId)

    if (!simulation) {
      setError('Simulação não encontrada.')
      return
    }

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: trimmedQuestion,
      timestamp: new Date().toISOString(),
    }

    const historyBeforeQuestion = messages
    const messagesWithQuestion = [...historyBeforeQuestion, userMessage]

    setMessages(messagesWithQuestion)
    saveChatHistory(simulationId, messagesWithQuestion)
    setIsLoading(true)
    setError(null)

    try {
      const prompt = buildChatPrompt(
        simulation,
        historyBeforeQuestion,
        trimmedQuestion,
      )
      const answer = await getChatAnswer(prompt)

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: answer,
        timestamp: new Date().toISOString(),
      }

      const messagesWithAnswer = [...messagesWithQuestion, assistantMessage]
      setMessages(messagesWithAnswer)
      saveChatHistory(simulationId, messagesWithAnswer)
    } catch {
      setError('Erro ao obter resposta. Tente novamente.')
    } finally {
      setIsLoading(false)
    }
  }

  return { messages, isLoading, error, sendMessage }
}
