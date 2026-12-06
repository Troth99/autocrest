import NavigationProgress from "@/shared/components/NavigationProgress/NavigationProgress";
import type { ReactNode } from "react";

export default function NavigationLoading({ children }: { children?: ReactNode }) {
  return (
    <>
      <div className="flex-1 md:hidden" role="status" aria-busy="true">
        <NavigationProgress />
        <span className="sr-only">Loading page...</span>
      </div>
      {children && <div className="hidden md:contents">{children}</div>}
    </>
  );
}
