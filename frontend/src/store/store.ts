import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'

type AuthState = { token: string | null }
const initialState: AuthState = { token: null }

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setToken: (s, a: PayloadAction<string | null>) => { s.token = a.payload }
  }
})

export const { setToken } = authSlice.actions

export const store = configureStore({
  reducer: { auth: authSlice.reducer }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
