export const saveToLocal = (key: string, value: any) => {
  if (typeof window === 'undefined') return
  localStorage.setItem(key, JSON.stringify(value))
}
export const loadFromLocal = (key: string) => {
  if (typeof window === 'undefined') return null
  const v = localStorage.getItem(key)
  return v ? JSON.parse(v) : null
}
