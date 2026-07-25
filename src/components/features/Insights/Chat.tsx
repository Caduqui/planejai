import { Send } from 'lucide-react'
import { type SyntheticEvent, useEffect, useRef, useState } from 'react'

import { Button } from '@/components/shared/Button'
import { useChat } from '@/hooks/useChat'

interface ChatProps {
  simulationId: string
}

export function Chat({ simulationId }: ChatProps) {
  const { messages, isLoading, error, sendMessage } = useChat(simulationId)
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Rola automaticamente para a última mensagem sempre que a conversa muda
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!inputValue.trim() || isLoading) {
      return
    }

    const question = inputValue
    setInputValue('')
    void sendMessage(question)
  }

  return (
    <div className="border-border mt-6 border-t pt-6">
      <div className="mb-3 flex items-center gap-1.5">
        <span>💬</span>
        <span className="text-primary text-xs font-semibold tracking-widest uppercase">
          Converse com o Educador Financeiro
        </span>
      </div>

      {messages.length === 0 && !isLoading && (
        <p className="text-muted-foreground mb-3 text-sm">
          Tem alguma dúvida sobre o seu diagnóstico? Pergunte abaixo.
        </p>
      )}

      {messages.length > 0 && (
        <div className="mb-3 flex max-h-80 flex-col gap-3 overflow-y-auto pr-1">
          {messages.map((message) => (
            <div
              key={message.id}
              className={
                message.role === 'user'
                  ? 'flex justify-end'
                  : 'flex justify-start'
              }
            >
              <div
                className={
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground max-w-[85%] rounded-2xl rounded-br-sm px-4 py-2.5 text-sm leading-relaxed'
                    : 'bg-secondary-button text-foreground max-w-[85%] rounded-2xl rounded-bl-sm px-4 py-2.5 text-sm leading-relaxed'
                }
              >
                {message.content}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-secondary-button flex items-center gap-1.5 rounded-2xl rounded-bl-sm px-4 py-3.5">
                <span className="bg-muted-foreground h-1.5 w-1.5 animate-bounce rounded-full [animation-delay:-0.3s]" />
                <span className="bg-muted-foreground h-1.5 w-1.5 animate-bounce rounded-full [animation-delay:-0.15s]" />
                <span className="bg-muted-foreground h-1.5 w-1.5 animate-bounce rounded-full" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      )}

      {error && <p className="mb-3 text-sm text-red-500">⚠️ {error}</p>}

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Pergunte algo sobre sua simulação..."
          className="bg-input text-foreground placeholder:text-muted-foreground flex-1 rounded-xl px-4 py-2.5 text-sm outline-none"
          disabled={isLoading}
        />
        <Button
          type="submit"
          variant="primary"
          icon={Send}
          disabled={isLoading || !inputValue.trim()}
          aria-label="Enviar pergunta"
        />
      </form>
    </div>
  )
}
