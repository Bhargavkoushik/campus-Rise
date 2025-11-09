import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { OpportunityType, RoleCategory } from '@/types'
import { loadLS, saveLS } from '@/utils/storage'

interface Filters {
  search: string
  type: OpportunityType | 'all'
  category: RoleCategory | 'all'
}

interface AppCtx {
  filters: Filters
  setFilters: (f: Partial<Filters>) => void
}

const defaultFilters: Filters = { search: '', type: 'all', category: 'all' }
const Ctx = createContext<AppCtx | undefined>(undefined)

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [filters, setFiltersState] = useState<Filters>(() => loadLS('filters', defaultFilters))

  useEffect(() => {
    saveLS('filters', filters)
  }, [filters])

  const value = useMemo<AppCtx>(() => ({
    filters,
    setFilters: (f) => setFiltersState(prev => ({ ...prev, ...f }))
  }), [filters])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useApp = () => {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
