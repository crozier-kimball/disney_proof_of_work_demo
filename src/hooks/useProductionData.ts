import { useMemo, useState } from 'react'

import type { DrillDownAxis } from '../components/ArcReactorChart/ArcReactorChart'
import type { PeriodFilter } from '../components/Header/Header'
import productionsData from '../data/productions.json'
import type { ProductionDataset } from '../types/production'
import { calculateIronTriangleScores } from '../utils/healthScores'

function useProductionData() {
  const dataset = productionsData as ProductionDataset

  const [selectedProductionId, setSelectedProductionId] = useState(
    dataset.productions[0]?.id ?? '',
  )
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodFilter>('week')
  const [activeAxis, setActiveAxis] = useState<DrillDownAxis>('cost')

  const activeProduction = useMemo(
    () =>
      dataset.productions.find(
        (production) => production.id === selectedProductionId,
      ) ?? dataset.productions[0],
    [dataset.productions, selectedProductionId],
  )

  const scores = useMemo(
    () => (activeProduction ? calculateIronTriangleScores(activeProduction) : null),
    [activeProduction],
  )

  return {
    productions: dataset.productions,
    selectedProductionId,
    setSelectedProductionId,
    selectedPeriod,
    setSelectedPeriod,
    activeAxis,
    setActiveAxis,
    activeProduction,
    scores,
  }
}

export default useProductionData
