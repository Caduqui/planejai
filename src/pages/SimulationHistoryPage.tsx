import { Clock, TrendingUp } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { HistoryCard } from '@/components/features/History/HistoryCard'
import { Button } from '@/components/shared/Button'
import { PageHero } from '@/components/shared/PageHero'
import { useSimulationStorage } from '@/hooks/useSimulationStorage'

export function SimulationHistoryPage() {
  const navigate = useNavigate()
  const { getAllSimulations, deleteSimulation } = useSimulationStorage()

  const [simulations, setSimulations] = useState(() => getAllSimulations())

  const handleView = (id: string) => {
    void navigate(`/resultado/${id}`)
  }

  const handleDelete = (id: string) => {
    deleteSimulation(id)
    setSimulations((current) => current.filter((sim) => sim.id !== id))
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <PageHero
        title="Histórico de simulações"
        subtitle="Reveja suas simulações anteriores ou exclua as que não precisa mais."
      />

      {simulations.length === 0 ? (
        <div className="bg-card flex flex-col items-center gap-4 rounded-2xl p-10 text-center shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)]">
          <div className="bg-primary flex h-14 w-14 items-center justify-center rounded-full">
            <Clock size={24} className="text-primary-foreground" />
          </div>
          <div>
            <p className="text-foreground font-semibold">
              Você ainda não fez nenhuma simulação
            </p>
            <p className="text-muted-foreground mt-1 text-sm">
              Comece agora e receba um diagnóstico financeiro personalizado.
            </p>
          </div>
          <Button
            variant="primary"
            icon={TrendingUp}
            onClick={() => void navigate('/')}
          >
            Fazer minha primeira simulação
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {simulations.map((simulation) => (
            <HistoryCard
              key={simulation.id}
              simulation={simulation}
              onView={handleView}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </main>
  )
}
