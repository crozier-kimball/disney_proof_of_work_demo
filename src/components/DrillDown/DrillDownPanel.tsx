import type { DrillDownAxis } from '../ArcReactorChart/ArcReactorChart'
import type { Production } from '../../types/production'
import CostDrillDown from './CostDrillDown'
import QualityDrillDown from './QualityDrillDown'
import ScheduleDrillDown from './ScheduleDrillDown'

type DrillDownPanelProps = {
  production: Production
  activeAxis: DrillDownAxis
}

function DrillDownPanel({ production, activeAxis }: DrillDownPanelProps) {
  if (activeAxis === 'cost') {
    return <CostDrillDown production={production} />
  }

  if (activeAxis === 'schedule') {
    return <ScheduleDrillDown production={production} />
  }

  return <QualityDrillDown production={production} />
}

export default DrillDownPanel
