import { CalendarClock, ChevronRight, Goal, Trash2 } from 'lucide-react'

import { Button } from '@/components/shared/Button'
import type { SimulationRecord } from '@/hooks/useSimulationStorage'
import { formatCurrency } from '@/utils/currency'
import { calcMonthlySavings } from '@/utils/simulation'

interface HistoryCardProps {
  simulation: SimulationRecord
  onView: (id: string) => void
  onDelete: (id: string) => void
}

const statusStyles = {
  viable: {
    label: 'Viável',
    className:
      'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  },
  needs_adjustment: {
    label: 'Ajuste necessário',
    className:
      'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  },
  unfeasible: {
    label: 'Inviável',
    className: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  },
}

export function HistoryCard({
  simulation,
  onView,
  onDelete,
}: HistoryCardProps) {
  const monthlySavings = calcMonthlySavings(simulation)
  const status = simulation.insight
    ? statusStyles[simulation.insight.feasibility.status]
    : null

  const formattedDate = new Date(simulation.createdAt).toLocaleDateString(
    'pt-BR',
    { day: '2-digit', month: 'short', year: 'numeric' },
  )

  return (
    <div className="bg-card flex flex-col gap-4 rounded-2xl p-6 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)] sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <div className="bg-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
          <Goal size={20} className="text-primary-foreground" />
        </div>
        <div>
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <h3 className="text-foreground text-base font-semibold">
              {simulation.goalName}
            </h3>
            {status && (
              <span
                className={`w-fit rounded-full px-2 py-0.5 text-xs font-semibold ${status.className}`}
              >
                {status.label}
              </span>
            )}
          </div>
          <p className="text-muted-foreground text-sm">
            Meta de {simulation.goalAmount} em {simulation.goalDeadline} meses
            · economia necessária de R$ {formatCurrency(monthlySavings)}/mês
          </p>
          <p className="text-muted-foreground mt-1 flex items-center gap-1 text-xs">
            <CalendarClock size={12} />
            Simulado em {formattedDate}
          </p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2 self-end sm:self-auto">
        <Button
          variant="ghost"
          onClick={() => onDelete(simulation.id)}
          aria-label="Excluir simulação"
        >
          <Trash2 size={16} className="text-red-500" />
        </Button>
        <Button
          variant="secondary"
          onClick={() => onView(simulation.id)}
        >
          Ver detalhes
          <ChevronRight size={16} />
        </Button>
      </div>
    </div>
  )
}
