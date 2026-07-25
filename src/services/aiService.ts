interface GeminiResponse {
  candidates: {
    content: {
      parts: { text: string }[]
    }
  }[]
}

const API_KEY = String(import.meta.env.VITE_GEMINI_API_KEY ?? '')
const MODEL_NAME = 'gemini-flash-latest'
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`

const callGeminiAPI = async (prompt: string) => {
  const response = await fetch(GEMINI_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  })

  if (!response.ok) {
    throw new Error(`Erro na requisição: ${response.status}`)
  }

  return (await response.json()) as GeminiResponse
}

export interface InsightData {
  feasibility: {
    status: 'viable' | 'needs_adjustment' | 'unfeasible'
    content: string
  }
  diagnosis: { content: string }
  suggestions: { items: string[] }
  extraIncome: { items: string[] }
  investment: { items: string[] }
  motivation: { content: string }
}

function extractJson(text: string): string {
  // Remove eventuais blocos de código markdown que a IA às vezes retorna
  return text
    .replace(/```json/g, '')
    .replace(/```/g, '')
    .trim()
}

export const getInsight = async (prompt: string) => {
  if (!API_KEY) {
    throw new Error(
      'Chave de API do Gemini não configurada. Adicione VITE_GEMINI_API_KEY no arquivo .env.local',
    )
  }

  const response = await callGeminiAPI(prompt)
  const rawText = response.candidates[0].content.parts[0].text
  const json = extractJson(rawText)
  return JSON.parse(json) as InsightData
}

export const getChatAnswer = async (prompt: string): Promise<string> => {
  if (!API_KEY) {
    throw new Error(
      'Chave de API do Gemini não configurada. Adicione VITE_GEMINI_API_KEY no arquivo .env.local',
    )
  }

  const response = await callGeminiAPI(prompt)
  return response.candidates[0].content.parts[0].text.trim()
}
