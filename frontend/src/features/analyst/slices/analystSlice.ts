import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Risk {
  id: string
  title: string
  description: string
  clause: string
}

export interface AnalysisResult {
  score: number
  highRisks: Risk[]
  mediumRisks: Risk[]
  summary: string
}

export type AnalysisStatus = 'idle' | 'analyzing' | 'done'

interface AnalystState {
  fileName: string | null
  status: AnalysisStatus
  result: AnalysisResult | null
}

const initialState: AnalystState = {
  fileName: null,
  status: 'idle',
  result: null,
}

const analystSlice = createSlice({
  name: 'analyst',
  initialState,
  reducers: {
    setFile(state, action: PayloadAction<string | null>) {
      state.fileName = action.payload
      state.status = 'idle'
      state.result = null
    },
    startAnalysis(state) {
      state.status = 'analyzing'
    },
    setResult(state, action: PayloadAction<AnalysisResult>) {
      state.status = 'done'
      state.result = action.payload
    },
    resetAnalyst(state) {
      state.fileName = null
      state.status = 'idle'
      state.result = null
    },
  },
})

export const { setFile, startAnalysis, setResult, resetAnalyst } = analystSlice.actions
export default analystSlice.reducer
