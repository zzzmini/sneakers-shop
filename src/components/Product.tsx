import { Card, CardContent } from "@/components/ui/card"
import type { Shoe } from "@/types/shoes"
import { useNavigate } from "react-router-dom"

type ProductProps = {
  shoe: Shoe
}

function Product({ shoe }: ProductProps) {
  const navigate = useNavigate()
  return (
    <Card key={shoe.id}>
      <CardContent className="text-center">
        <img
          onClick={() => navigate(`/details/${shoe.id}`)}
          src={`https://zzzmini.github.io/images/shoes${shoe.id + 1}.jpg`} className="mx-auto w-4/5" />
        <h4 className="mt-2 font-bold">{shoe.title}</h4>
        <p>{shoe.content}</p>
      </CardContent>
    </Card>
  )
}
export default Product