import { Button } from "@/components/ui/button"
import type { Shoe } from "@/types/shoes"
import { ShoppingCart } from "lucide-react"
import { useParams, useNavigate } from "react-router-dom"  // /details/:id
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import DetailInfo from "@/pages/Detail/DetailInfo"
import SizeGuide from "@/pages/Detail/SizeGuide"
import Shipping from "@/pages/Detail/Shipping"
import { useState, useEffect } from "react"
import type { Review } from "@/types/review"
import axios from 'axios'
import ReviewComp from "@/pages/Detail/ReviewComp"
import useCartStore from "@/store/useCartStore"
import { addRecent } from "@/components/recent"

type DetailProps = {
  products: Shoe[]
}

function Detail({ products }: DetailProps) {
  const navigate = useNavigate()
  // 파라미터는 무조건 string으로 받는다.
  const { id } = useParams<{ id: string }>()

  const addItem = useCartStore((state) => state.addItem)
  // 장바구니에 이미 있는지 확인(some: 하나라도 있으면)
  const inCart = useCartStore((state) =>
    state.cartData.some((item) => item.id === Number(id))
  )


  // 리뷰를 담을 스테이트
  const [reviews, setReviews] = useState<Review[]>([])

  // 상세페이지가 열리면 최근본 상품을 바꾼다.
  useEffect(() => {
    addRecent(Number(id))
  }, [id])

  useEffect(() => {
    async function fetchReviews() {
      try {
        const res = await axios.get<Review[]>
          ('https://zzzmini.github.io/js/shoesReview.json')
        const filtered = res.data.filter((r) => r.productId === Number(id))
        setReviews(filtered)
      } catch (e) {
        console.error('리뷰 가져오기 실패', e)
      }
    }
    fetchReviews()
  }, [id])

  const avgPoint = reviews.length > 0
    ? Math.round(reviews.reduce((sum, r) => sum + r.point, 0) / reviews.length)
    : 0

  // useEffect 아래에 추가
  function addReview(newReview: Review) {
    setReviews((prev) => [newReview, ...prev])
  }


  // products에서 id에 해당하는 제품만 찾기
  const shoe = products.find(item => item.id === Number(id))
  if (!shoe) {
    return (
      <div className="space-y-4 p-6 text-center">
        <p>찾는 상품이 없습니다.</p>
        <Button variant={"outline"} onClick={() => navigate(-1)}>
          뒤로 가기
        </Button>
      </div>
    )
  }

  const shoeImage = `https://zzzmini.github.io/images/shoes${shoe.id + 1}.jpg`
  return (
    <div className="mx-auto max-w-5xl p-6">
      <div className="grid grid-cols-2 items-center gap-8">
        <img src={shoeImage} className="w-full" />
        <div className="space-y-2">
          <h4 className="text-xl font-bold">{shoe.title}</h4>
          <p>{shoe.content}</p>
          <p>{shoe.price.toLocaleString()}원</p>
          {inCart ? (
            <Button variant="outline" onClick={() => navigate('/cart')}>
              <ShoppingCart className="h-4 w-4" /> 장바구니로 이동
            </Button>
          ) : (
            <Button variant="destructive" onClick={() => addItem(shoe)}>
              <ShoppingCart className="h-4 w-4" /> 주문하기
            </Button>
          )}
        </div>
      </div>
      <Tabs defaultValue="info" className="mx-auto mt-10 max-w-2xl">
        <TabsList className="mx-auto">
          <TabsTrigger value="info">상세정보</TabsTrigger>
          <TabsTrigger value="size">사이즈 가이드</TabsTrigger>
          <TabsTrigger value="shipping">배송/교환</TabsTrigger>
          <TabsTrigger value="review">
            리뷰({reviews.length}) {'★'.repeat(avgPoint)}{'☆'.repeat(5 - avgPoint)}
          </TabsTrigger>
        </TabsList>
        <TabsContent value="info">
          <DetailInfo product={shoe} />
        </TabsContent>
        <TabsContent value="size">
          <SizeGuide />
        </TabsContent>
        <TabsContent value="shipping">
          <Shipping />
        </TabsContent>
        <TabsContent value="review">
          <ReviewComp product={shoe} reviews={reviews} onAddReview={addReview} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
export default Detail