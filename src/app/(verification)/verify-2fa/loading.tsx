import { initLingui } from "@/shared/lib/i18n/server";
import { Trans } from "@lingui/react/macro";
import NavigationLoading from "@/shared/components/NavigationProgress/NavigationLoading";

import { LoaderCircle } from "lucide-react";

export default async function Loading() {
  await initLingui();
  return (
    <NavigationLoading>
      <main
        className="mx-auto flex min-h-screen w-full max-w-md flex-1 items-center justify-center gap-3 px-6 py-16"
        role="status"
        aria-busy="true"
      >
        <LoaderCircle
          className="size-5 shrink-0 text-accent-text motion-safe:animate-spin"
          aria-hidden="true"
        />
        <p className="section-description">
          <Trans>Checking your sign-in...</Trans>
        </p>
      </main>
    </NavigationLoading>
  );
}
