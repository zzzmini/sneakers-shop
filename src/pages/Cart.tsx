// src/pages/Cart.tsx
import { useMemo } from 'react'
import { Button } from '@/components/ui/button'
import useCartStore from '@/store/useCartStore'
import { formatKRW } from '@/components/formatKRW'
import useUserStore from '@/store/useUserStore'
import { Navigate } from 'react-router-dom'

function Cart() {
  const user = useUserStore((state) => state.user)
  const loading = useUserStore((state) => state.loading)
  const { cartData, plusCount, minusCount, removeItem, clearAll } = useCartStore()
  // useMemo : 부모가 바뀌어도 나는 화면을 다시 그리지 않겠다.
  const total = useMemo(
    () => cartData.reduce((sum, it) => sum + it.price * it.count, 0),
    [cartData]
  )

  if (loading) return <p className="p-6">로그인 확인 중...</p>
  if (!user) return <Navigate to="/" replace />
  return (
    <div className="mx-auto max-w-3xl p-6">
      <h2 className="mb-4 text-2xl font-bold">장바구니</h2>

      {/* 필드 제목 */}
      <div className="grid grid-cols-3 border-b-2 border-black py-2 font-bold">
        <span>상품명</span>
        <span className="text-center">수량</span>
        <span className="text-right">변경</span>
      </div>

      {cartData.map((item) => (
        <div key={item.id} className="grid grid-cols-3 items-center border-b py-2">
          <span>{item.title}</span>
          <span className="text-center">{item.count}개</span>
          <div className="flex justify-end gap-1">
            <Button size="sm" onClick={() => plusCount(item.id)}>+</Button>
            <Button size="sm" onClick={() => minusCount(item.id)} disabled={item.count <= 1}>
              -
            </Button>
            <Button size="sm" variant="destructive" onClick={() => removeItem(item.id)}>
              삭제
            </Button>
          </div>
        </div>
      ))}
      <div className="mt-4 text-right font-bold">합계 {formatKRW(total)}</div>
      <Button variant="destructive" onClick={clearAll} disabled={cartData.length === 0}>
        전체 삭제
      </Button>
    </div>
  )
}

export default Cart