import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type StatCardProps = {
  title: string
  value: string
  change?: string
}

export function StatCard({ title, value, change }: StatCardProps) {
  const negative = change?.startsWith("-")
  return (
    <Card>
      <CardHeader>
        <CardDescription>{title}</CardDescription>
        <CardTitle className="text-2xl">{value}</CardTitle>
      </CardHeader>
      {change && (
        <CardContent>
          <p
            className={
              negative
                ? "text-xs text-destructive"
                : "text-xs text-emerald-600 dark:text-emerald-400"
            }
          >
            전월 대비 {change}
          </p>
        </CardContent>
      )}
    </Card>
  )
}
