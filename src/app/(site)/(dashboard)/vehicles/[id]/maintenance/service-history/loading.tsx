import { initLingui } from "@/shared/lib/i18n/server";
import { Trans } from "@lingui/react/macro";
import NavigationLoading from "@/shared/components/NavigationProgress/NavigationLoading";
import ScrollReset from "@/shared/components/ScrollReset/ScrollReset";

import { LoaderCircle } from "lucide-react";

export default async function Loading() {
  await initLingui();
  return (
    <NavigationLoading>
      <main className="page-shell flex h-full min-h-[50svh] items-center justify-center">
        <ScrollReset />
        <div
          role="status"
          aria-busy="true"
          className="flex flex-col items-center justify-center gap-3"
        >
          <LoaderCircle
            className="size-6 text-accent motion-safe:animate-spin"
            aria-hidden="true"
          />
          <p className="text-sm text-muted">
            <Trans>Getting your service history…</Trans>
          </p>
        </div>
      </main>
    </NavigationLoading>
  );
}
