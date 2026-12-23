import { format } from "date-fns"

import { PageHeader } from "@/components/common/page-header"
import { StatCard } from "@/components/common/stat-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { orders, stats, type OrderStatus } from "@/lib/mock-data"

export const metadata = { title: "대시보드" }

const statusVariant: Record<OrderStatus, "default" | "secondary" | "destructive"> = {
  완료: "default",
  처리중: "secondary",
  취소: "destructive",
}

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="개요"
        description="최근 30일 요약입니다."
        actions={<Button size="sm">리포트 내보내기</Button>}
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.title} title={s.title} value={s.value} change={s.change} />
        ))}
      </section>

      <Tabs defaultValue="orders" className="gap-4">
        <TabsList>
          <TabsTrigger value="orders">주문</TabsTrigger>
          <TabsTrigger value="activity">최근 활동</TabsTrigger>
        </TabsList>

        <TabsContent value="orders" className="flex flex-col gap-4">
          <div className="overflow-hidden rounded-xl border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>주문번호</TableHead>
                  <TableHead>고객</TableHead>
                  <TableHead>날짜</TableHead>
                  <TableHead className="text-right">금액</TableHead>
                  <TableHead>상태</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((o) => (
                  <TableRow key={o.id}>
                    <TableCell className="font-medium">{o.id}</TableCell>
                    <TableCell>{o.customer}</TableCell>
                    <TableCell>{format(new Date(o.date), "yyyy.MM.dd")}</TableCell>
                    <TableCell className="text-right">
                      ₩{o.amount.toLocaleString("ko-KR")}
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusVariant[o.status]}>{o.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <Pagination className="justify-end">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </TabsContent>

        <TabsContent value="activity">
          <Empty className="border">
            <EmptyHeader>
              <EmptyTitle>아직 활동이 없습니다</EmptyTitle>
              <EmptyDescription>새로운 활동이 생기면 여기에 표시됩니다.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </TabsContent>
      </Tabs>
    </>
  )
}
