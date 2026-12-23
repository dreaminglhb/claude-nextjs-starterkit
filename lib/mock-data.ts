// 대시보드 예시 데이터입니다. 실제 API 데이터로 교체하세요.
export type OrderStatus = "완료" | "처리중" | "취소"

export type Order = {
  id: string
  customer: string
  amount: number
  status: OrderStatus
  date: string // ISO 형식으로 고정해 서버와 클라이언트 결과를 맞춥니다.
}

export const orders: Order[] = [
  { id: "ORD-1024", customer: "김하늘", amount: 129000, status: "완료", date: "2026-12-18" },
  { id: "ORD-1023", customer: "이준호", amount: 58000, status: "처리중", date: "2026-12-19" },
  { id: "ORD-1022", customer: "박서연", amount: 240000, status: "완료", date: "2026-12-20" },
  { id: "ORD-1021", customer: "최민재", amount: 37000, status: "취소", date: "2026-12-20" },
  { id: "ORD-1020", customer: "정유진", amount: 99000, status: "처리중", date: "2026-12-21" },
]

export const stats = [
  { title: "총 매출", value: "₩12,480,000", change: "+12.5%" },
  { title: "신규 회원", value: "1,284", change: "+4.1%" },
  { title: "주문", value: "356", change: "+8.2%" },
  { title: "전환율", value: "3.2%", change: "-0.4%" },
]
