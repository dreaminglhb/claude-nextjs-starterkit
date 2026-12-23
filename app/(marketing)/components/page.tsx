"use client"

import * as React from "react"
import { toast } from "sonner"
import { Info } from "lucide-react"

import { Container } from "@/components/common/container"
import { CopyButton } from "@/components/common/copy-button"
import { PageHeader } from "@/components/common/page-header"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// 설치된 shadcn 컴포넌트를 한눈에 보는 예시 페이지입니다.
export default function ComponentsPage() {
  const [checked, setChecked] = React.useState(true)

  return (
    <Container className="flex flex-col gap-12 py-12">
      <PageHeader
        title="컴포넌트"
        description="components/ui의 shadcn 컴포넌트와 공용 컴포넌트 예시입니다."
      />

      <Section title="버튼 · 배지">
        <div className="flex flex-wrap gap-2">
          <Button>기본</Button>
          <Button variant="secondary">보조</Button>
          <Button variant="outline">외곽선</Button>
          <Button variant="ghost">고스트</Button>
          <Button variant="destructive">삭제</Button>
          <Button variant="link">링크</Button>
          <Button disabled>
            <Spinner /> 처리 중
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge>기본</Badge>
          <Badge variant="secondary">보조</Badge>
          <Badge variant="outline">외곽선</Badge>
          <Badge variant="destructive">경고</Badge>
        </div>
      </Section>

      <Section title="입력">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="demo-input">텍스트</Label>
            <Input id="demo-input" placeholder="입력하세요" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="demo-textarea">여러 줄</Label>
            <Textarea id="demo-textarea" placeholder="내용을 입력하세요" />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="demo-check" checked={checked} onCheckedChange={(v) => setChecked(v === true)} />
            <Label htmlFor="demo-check">체크박스</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="demo-switch" />
            <Label htmlFor="demo-switch">스위치</Label>
          </div>
          <RadioGroup defaultValue="a" className="flex gap-4">
            <div className="flex items-center gap-2">
              <RadioGroupItem value="a" id="demo-r-a" />
              <Label htmlFor="demo-r-a">옵션 A</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="b" id="demo-r-b" />
              <Label htmlFor="demo-r-b">옵션 B</Label>
            </div>
          </RadioGroup>
        </div>
      </Section>

      <Section title="피드백">
        <Alert>
          <Info />
          <AlertTitle>안내</AlertTitle>
          <AlertDescription>알림 문구는 이 영역에 표시됩니다.</AlertDescription>
        </Alert>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => toast.success("저장되었습니다")}>
            성공 토스트
          </Button>
          <Button variant="outline" onClick={() => toast.error("오류가 발생했습니다")}>
            오류 토스트
          </Button>
        </div>
        <div className="flex items-center gap-4">
          <Skeleton className="size-10 rounded-full" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-4 w-32" />
          </div>
        </div>
      </Section>

      <Section title="오버레이">
        <div className="flex flex-wrap gap-2">
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>대화상자 열기</DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>대화상자</DialogTitle>
                <DialogDescription>필요한 확인이나 입력을 받을 때 사용합니다.</DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Popover>
            <PopoverTrigger render={<Button variant="outline" />}>팝오버</PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>팝오버 제목</PopoverTitle>
                <PopoverDescription>가벼운 추가 정보를 보여줍니다.</PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>

          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" />}>툴팁</TooltipTrigger>
            <TooltipContent>마우스를 올리면 보입니다</TooltipContent>
          </Tooltip>
        </div>
      </Section>

      <Section title="데이터 표시">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>카드</CardTitle>
              <CardDescription>제목, 설명, 본문으로 구성됩니다.</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>KH</AvatarFallback>
              </Avatar>
              <span className="text-sm">아바타 예시</span>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>복사 버튼</CardTitle>
              <CardDescription>클립보드 복사는 @mantine/hooks를 사용합니다.</CardDescription>
            </CardHeader>
            <CardContent>
              <CopyButton value="npm run dev" />
            </CardContent>
          </Card>
        </div>
        <Accordion>
          <AccordionItem value="one">
            <AccordionTrigger>아코디언 항목 1</AccordionTrigger>
            <AccordionContent>펼쳐지는 내용입니다.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="two">
            <AccordionTrigger>아코디언 항목 2</AccordionTrigger>
            <AccordionContent>여러 항목을 접고 펼 수 있습니다.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </Section>

      <Section title="탭">
        <Tabs defaultValue="one">
          <TabsList>
            <TabsTrigger value="one">첫 번째</TabsTrigger>
            <TabsTrigger value="two">두 번째</TabsTrigger>
          </TabsList>
          <TabsContent value="one" className="pt-4 text-sm">첫 번째 탭 내용</TabsContent>
          <TabsContent value="two" className="pt-4 text-sm">두 번째 탭 내용</TabsContent>
        </Tabs>
      </Section>

      <Separator />
      <p className="text-sm text-muted-foreground">
        명령어: <code>npm run dev</code> · <code>npm run build</code> · <code>npm run typecheck</code>
      </p>
    </Container>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      {children}
    </section>
  )
}
