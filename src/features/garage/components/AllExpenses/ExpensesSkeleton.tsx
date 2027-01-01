import { Trans } from "@lingui/react/macro";

export default function ExpensesSkeleton({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <div role="status" aria-busy="true">
      <span className="sr-only"><Trans>Loading expenses...</Trans></span>
      <div aria-hidden="true" className="space-y-6 motion-safe:animate-pulse">
        {showHeader && (
          <>
            <div className="h-4 w-32 rounded expense-skeleton-block" />
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-3">
                <div className="h-10 w-52 rounded-lg expense-skeleton-block" />
                <div className="h-4 w-64 max-w-full rounded expense-skeleton-block" />
              </div>
              <div className="h-10 w-36 rounded-xl expense-skeleton-block" />
            </div>
          </>
        )}
        <div className="flex gap-10 border-y border-border-input py-5 dark:border-line/60">
          {[0, 1].map((item) => (
            <div key={item} className="space-y-3">
              <div className="h-4 w-28 rounded expense-skeleton-block" />
              <div className="h-9 w-24 rounded expense-skeleton-block" />
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-3">
            <div className="h-5 w-28 rounded expense-skeleton-block" />
            <div className="h-4 w-36 rounded expense-skeleton-block" />
          </div>
          <div className="h-10 w-64 max-w-full rounded-xl expense-skeleton-block" />
        </div>
        <div className="space-y-3 pt-6">
          {[0, 1, 2].map((item) => (
            <div key={item} className="flex items-center gap-4 rounded-xl border border-line bg-panel p-5">
              <div className="size-10 shrink-0 rounded-lg expense-skeleton-block" />
              <div className="h-4 w-40 max-w-full rounded expense-skeleton-block" />
              <div className="ml-auto hidden h-6 w-20 rounded-full expense-skeleton-block sm:block" />
              <div className="ml-auto h-4 w-16 shrink-0 rounded expense-skeleton-block" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
