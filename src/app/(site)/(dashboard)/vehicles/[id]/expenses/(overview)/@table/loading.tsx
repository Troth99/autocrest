import { initLingui } from "@/shared/lib/i18n/server";
import { msg } from "@lingui/core/macro";
import LoadingSpinner from "@/shared/components/Loader/Loader";

export default async function ExpensesTableLoading() {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  return <LoadingSpinner message={t(msg`Loading expenses...`)} />;
}
