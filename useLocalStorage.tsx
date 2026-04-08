import { useState, useCallback } from 'react'

type LocalStorageSetValue = string;
type LocalStorageReturnValue = LocalStorageSetValue | null;

type UseLocalStorage = (key: string) => [
  value: LocalStorageReturnValue,
  {
    setItem: (value: LocalStorageSetValue) => void;
    removeItem: () => void;
  },
];

export function useLocalStorage(key: string): ReturnType<UseLocalStorage>{
  const [value, setValue] = useState<LocalStorageReturnValue>(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })

 const setItem = useCallback((newValue: LocalStorageSetValue) => {
  try {
    localStorage.setItem(key, newValue) 
  } catch (err) {
    console.error('useLocalStorage setItem error:', err)
  }
}, [key])

  const removeItem = useCallback(() => {
    try {
      setValue(null)
      localStorage.removeItem(key)
    } catch (err) {
      console.error('useLocalStorage removeItem error:', err)
    }
  }, [key])

  return [value, { setItem, removeItem }]
}