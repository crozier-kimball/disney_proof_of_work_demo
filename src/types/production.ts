export interface Department {
  name: string
  budget: number
  actual: number
  committed: number
}

export interface Milestone {
  name: string
  planned: string
  actual: string | null
  status: 'complete' | 'delayed' | 'projected'
}

export interface Deliverable {
  id: string
  name: string
  status: 'approved' | 'in-revision' | 'pending'
  revisionCycles: number
  submittedDate: string | null
}

export interface Production {
  id: string
  name: string
  phase: 'Pre-Production' | 'Production' | 'Post-Production'
  weekNumber: number
  totalWeeks: number
  budget: {
    total: number
    departments: Department[]
  }
  schedule: {
    milestones: Milestone[]
    daysAheadBehind: number
  }
  quality: {
    deliverables: Deliverable[]
    weeklyAcceptanceRate: number[]
  }
}

export interface ProductionDataset {
  productions: Production[]
}
