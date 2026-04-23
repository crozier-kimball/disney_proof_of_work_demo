import type { DrillDownAxis } from '../ArcReactorChart/ArcReactorChart'
import type { Production } from '../../types/production'
import type { PeriodFilter } from '../Header/Header'
import type { PeriodWindow } from '../../utils/periodMetrics'
import CostDrillDown from './CostDrillDown'
import QualityDrillDown from './QualityDrillDown'
import ScheduleDrillDown from './ScheduleDrillDown'

type DrillDownPanelProps = {
  production: Production
  activeAxis: DrillDownAxis
  period: PeriodFilter
  periodWindow: PeriodWindow
}

function DrillDownPanel({
  production,
  activeAxis,
  period,
  periodWindow,
}: DrillDownPanelProps) {
  if (activeAxis === 'cost') {
    return (
      <CostDrillDown
        production={production}
        period={period}
        periodWindow={periodWindow}
      />
    )
  }

  if (activeAxis === 'schedule') {
    return (
      <ScheduleDrillDown
        production={production}
        period={period}
        periodWindow={periodWindow}
      />
    )
  }

  return (
    <QualityDrillDown
      production={production}
      period={period}
      periodWindow={periodWindow}
    />
  )
}

export default DrillDownPanel
