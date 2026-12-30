// src/store/useUserStore.ts
import { create } from 'zustand'
import type { User } from '@supabase/supabase-js'

type UserState = {
  user: User | null // 로그인한 사용자. 로그인 안 했으면 null
  loading: boolean // 로그인 여부를 아직 확인 중이면 true
  setUser: (user: User | null) => void
}

const useUserStore = create<UserState>((set) => ({
  user: null,
  loading: true,
  setUser: (user) => set({ user, loading: false }),
}))

export default useUserStore
