'use client'

import { createContext, useRef, useContext } from 'react'
import { useStore } from 'zustand'

import {
  createAccountStore,
  initAccountStore,
} from '@/stores/account'

export const AccountStoreContext = createContext(
  undefined,
)

export const AccountStoreProvider = ({
  children,
  initialValues
}) => {
  const storeRef = useRef(null)
  if (storeRef.current === null) {
    storeRef.current = createAccountStore(initAccountStore(initialValues))
  }

  if (storeRef && storeRef.current.getState() !== initialValues) {
    storeRef.current.setState(initialValues);
  }

  return (
    <AccountStoreContext.Provider value={storeRef.current}>
      {children}
    </AccountStoreContext.Provider>
  )
}

export const useAccountStore = (
  selector
) => {
  const accountStoreContext = useContext(AccountStoreContext)

  if (!accountStoreContext) {
    throw new Error(`useAccountStore must be used within AccountStoreProvider`)
  }

  return useStore(accountStoreContext, selector)
}