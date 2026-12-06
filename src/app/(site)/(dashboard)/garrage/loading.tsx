import NavigationLoading from "@/shared/components/NavigationProgress/NavigationLoading";

import { LoaderCircle, Warehouse } from "lucide-react";

export default function Loading() {
  return (
    <NavigationLoading>
    <main
      className="mx-auto flex min-h-dvh w-full max-w-7xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6"
      role="status"
      aria-busy="true"
    >
      <span className="mb-6 flex size-16 items-center justify-center rounded-2xl border border-line bg-panel text-accent-text">
        <Warehouse className="size-8 stroke-[1.5]" aria-hidden="true" />
      </span>
      <h1 className="text-xl font-semibold tracking-tight text-text-primary">
        Opening your garage...
      </h1>
      <p className="section-description mt-2">Getting your vehicles ready.</p>
      <LoaderCircle
        className="mt-6 size-5 text-muted motion-safe:animate-spin"
        aria-hidden="true"
      />
    </main>
  </NavigationLoading>
  );
}
