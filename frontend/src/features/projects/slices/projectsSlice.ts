import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface ProjectRecord {
  id: string
  name: string
  date: string
  type: 'Residential' | 'Commercial' | 'Addendum'
  score: number
}

interface ProjectsState {
  projects: ProjectRecord[]
}

const mockProjects: ProjectRecord[] = [
  { id: '1', name: 'Oak Avenue Lease Agreement.pdf', date: '2026-04-14', type: 'Residential', score: 72 },
  { id: '2', name: 'Downtown Loft Rental Contract.pdf', date: '2026-04-12', type: 'Commercial', score: 45 },
  { id: '3', name: 'Subletting Addendum - Unit 4B.pdf', date: '2026-04-10', type: 'Addendum', score: 81 },
  { id: '4', name: 'Maple Street Tenancy 2026.pdf', date: '2026-04-08', type: 'Residential', score: 33 },
  { id: '5', name: 'Commercial Suite 902 Lease.pdf', date: '2026-04-05', type: 'Commercial', score: 60 },
  { id: '6', name: 'Pet Policy Addendum - Thornberry.pdf', date: '2026-04-01', type: 'Addendum', score: 28 },
]

const initialState: ProjectsState = {
  projects: mockProjects,
}

const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    addProject(state, action: PayloadAction<ProjectRecord>) {
      state.projects.unshift(action.payload)
    },
  },
})

export const { addProject } = projectsSlice.actions
export default projectsSlice.reducer
