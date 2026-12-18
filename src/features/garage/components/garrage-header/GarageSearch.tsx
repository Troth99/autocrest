import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { Search } from "lucide-react";
import { initLingui } from "@/shared/lib/i18n/server";

export async function GarageSearch() {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  return (
    <form
      action="/garrage"
      role="search"
      className="w-full"
    >
      <label htmlFor="garage-search" className="sr-only">
        <Trans>Search your garage by vehicle name or plate</Trans>
      </label>
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
        <input
          id="garage-search"
          name="q"
          type="search"
          maxLength={100}
          placeholder={t(msg`Search your garage…`)}
          className="form-input py-2.5 pl-12 pr-14"
        />
        <button
          type="submit"
          aria-label={t(msg`Search garage`)}
          className="garage-search-submit"
        >
          <Search className="size-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
