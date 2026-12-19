import { initLingui } from "@/shared/lib/i18n/server";
import { Trans } from "@lingui/react/macro";
import NavigationProgress from "@/shared/components/NavigationProgress/NavigationProgress";
import type { ReactNode } from "react";

export default async function NavigationLoading({
  children,
}: {
  children?: ReactNode;
}) {
  await initLingui();
  return (
    <>
      <div className="flex-1 md:hidden" role="status" aria-busy="true">
        <NavigationProgress />
        <span className="sr-only">
          <Trans>Loading page...</Trans>
        </span>
      </div>
      {children && <div className="hidden md:contents">{children}</div>}
    </>
  );
}
