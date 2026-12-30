import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { shoesData } from "@/data/shoes-data"
import About from "@/pages/About"
import Location from "@/pages/About/Location"
import Member from "@/pages/About/Member"
import Detail from "@/pages/Detail"
import Home from "@/pages/Home"
import NotFound from "@/pages/NotFound"
import type { Shoe } from "@/types/shoes"
import { useState, useEffect } from "react"
import { Route, Routes, useNavigate } from "react-router-dom"
import axios from 'axios'
import useUserStore from "@/store/useUserStore"
import Cart from "@/pages/Cart"

const urls = [
  'https://zzzmini.github.io/js/react_data_01.json',
  'https://zzzmini.github.io/js/react_data_02.json',
]

function App() {
  // useEffect는 훅 : 컴포넌트가 실행될 때 자동으로 불리워지는 
  // useEffect(() => {
  //   console.log("1. 매 랜더링 마다 실행")
  // })

  // useEffect(() => {
  //   console.log("2. 딱 한번만 찍어요")
  // }, [])

  // // 상태(스테이트)가 바뀔 때 마다 실행(처음 실행)
  // const [count, setCount] = useState(1)

  // useEffect(() => {
  //   console.log("3. count 변경 : ", count)
  // }, [count])
  const user = useUserStore((state) => state.user)
  const setUser = useUserStore((state) => state.setUser)

  const navigate = useNavigate()

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => listener.subscription.unsubscribe()
  }, [setUser])

  async function handleLogin() {
    await supabase.auth.signInWithOAuth({ provider: 'google' })
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/')
  }


  // 신발 정보를 저장할 스테이트
  const [products, setProducts] = useState<Shoe[]>(shoesData)
  const [loadingCount, setLoadingCount] = useState(0)
  const [loading, setLoading] = useState(false)

  // 신발 더 가져오기 함수
  async function loadMore() {
    if (loadingCount >= urls.length) {
      alert('데이터가 더 없습니다.')
      return
    }
    setLoading(true)
    try {
      const res = await axios.get<Shoe[]>(urls[loadingCount])
      // set 함수는 prev 라는 인자로 앞전 데이터를 가리킨다.
      setProducts((prev) => [...prev, ...res.data])
      setLoadingCount((prev) => prev + 1)
    } catch (e) {
      console.error('가져오기 실패', e)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {/* <Button onClick={() => { setCount(count + 1) }}>
        증가
      </Button> */}
      {/* 상단 메뉴 - 시작 */}
      <header className="sticky top-0 z-10 flex items-center gap-4 bg-black px-6 py-3 text-white">
        <span className="text-lg font-bold">Sneakers Shop</span>
        <nav className="flex gap-1">
          <Button variant="ghost" onClick={() => { navigate('/') }}>Home</Button>
          {/* <Button variant="ghost" onClick={() => { navigate('/detail') }}>Detail</Button> */}
          {user && (
            <Button variant="ghost" onClick={() => navigate('/cart')}>Cart</Button>
          )}
          <Button variant="ghost" onClick={() => { navigate('/about') }}>About</Button>
        </nav>
        <div className="ml-auto flex items-center gap-2 text-sm">
          {user ? (
            <>
              <img
                src={user.user_metadata.avatar_url}
                alt={user.user_metadata.full_name}
                className="h-8 w-8 rounded-full"
              />
              <span>{user.user_metadata.full_name}님 접속 중...</span>
              <Button variant="secondary" size="sm" onClick={handleLogout}>
                LogOut
              </Button>
            </>
          ) : (
            <Button variant="secondary" size="sm" onClick={handleLogin}>
              LogIn
            </Button>
          )}
        </div>
      </header>
      {/* 상단 메뉴 - 끝 */}
      {/* 라우터 달기 - 스프링의 컨트롤러 달기 */}
      <Routes>
        <Route path="/" element={<Home
          loadMore={loadMore}
          loading={loading}
          products={products} />} />
        <Route path="/details/:id" element={<Detail products={products} />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/about" element={<About />} >
          <Route path="member" element={<Member />} />
          <Route path="location" element={<Location />} />
        </Route>
        {/* 페이지 없음은 맨 Route의 맨 밑에 붙인다. */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

// // axios 확인
// async function 주문() {
//   // 1. 햄버거 주문
//   const res = await axios.get('https://zzzmini.github.io/js/react_data_01.json')
//   // 2. 햄버거 먹기
//   console.log(res.data)
// }
// // 주문함수는 나와 상관없는 비동기 실행
// 주문()

export default App
