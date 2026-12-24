export function ProductCardSkeleton() {
  return (
    <div className="fe-card overflow-hidden">
      <div className="h-44 animate-pulse bg-slate-200 dark:bg-navy-700" />
      <div className="space-y-3 p-4">
        <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200 dark:bg-navy-700" />
        <div className="h-3 w-full animate-pulse rounded bg-slate-200 dark:bg-navy-700" />
        <div className="flex items-center justify-between pt-2">
          <div className="h-5 w-20 animate-pulse rounded bg-slate-200 dark:bg-navy-700" />
          <div className="h-8 w-8 animate-pulse rounded-lg bg-slate-200 dark:bg-navy-700" />
        </div>
      </div>
    </div>
  )
}

export function CardGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }, (_, i) => <ProductCardSkeleton key={i} />)}
    </div>
  )
}

export function TableSkeleton({ rows = 6 }) {
  return (
    <div className="fe-card overflow-hidden">
      <div className="space-y-4 p-5">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="flex items-center gap-4">
            <div className="h-10 w-10 animate-pulse rounded-xl bg-slate-200 dark:bg-navy-700" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-1/3 animate-pulse rounded bg-slate-200 dark:bg-navy-700" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-slate-200 dark:bg-navy-700" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
