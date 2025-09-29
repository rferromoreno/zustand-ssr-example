import { createStore } from 'zustand/vanilla'

export const initAccountStore = () => {
  return { account: null }
}

export const defaultInitState = {
  count: null,
}

export const createAccountStore = (
  initState = defaultInitState,
) => {
  return createStore()((set) => ({
    ...initState,
    setAccount: (account) => set(() => ({ account })),
  }))
}