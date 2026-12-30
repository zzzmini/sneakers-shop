// src/utils/recent.ts
const KEY = 'recent'
const MAX = 3

// 저장된 id 배열을 꺼낸다. 없으면 빈 배열
export function getRecent(): number[] {
  const raw = localStorage.getItem(KEY)
  if (!raw) return []
  return JSON.parse(raw)
}

// id를 맨 앞에 추가한다. 같은 id가 있으면 지우고 앞으로 옮긴다
export function addRecent(id: number) {
  const saved = getRecent()
  const others = saved.filter((x) => x !== id)
  const updated = [id, ...others]
  const limited = updated.slice(0, MAX)
  localStorage.setItem(KEY, JSON.stringify(limited))
}
