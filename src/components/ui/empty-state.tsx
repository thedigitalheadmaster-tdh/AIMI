import { cn } from "@/lib/utils"
import { Button } from "./button"
import { Loader2 } from "lucide-react"

interface EmptyStateProps {
  icon?: React.ReactNode
  title: string
  description?: string
  action?: {
    label: string
    onClick: () => void
  }
  loading?: boolean
  className?: string
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  loading,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-12 text-center",
        className
      )}
    >
      {loading && (
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground mb-4" />
      )}
      {!loading && icon && (
        <div className="mb-4 text-muted-foreground">{icon}</div>
      )}
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      {description && (
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
          {description}
        </p>
      )}
      {action && !loading && (
        <Button onClick={action.onClick} className="mt-4">
          {action.label}
        </Button>
      )}
    </div>
  )
}