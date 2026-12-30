// src/components/StarRating.tsx
import { Star } from 'lucide-react'

type StarRatingProps = {
  value: number
  onChange?: (n: number) => void
}

function StarRating({ value, onChange }: StarRatingProps) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" aria-label={`${n}점`}
          onClick={() => onChange?.(n)}>
          <Star
            className={`h-5 w-5 ${n <= value ?
              'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
          />
        </button>
      ))}
    </div>
  )
}

export default StarRating