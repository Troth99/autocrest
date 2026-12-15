import { initLingui } from "@/shared/lib/i18n/server";
import { t } from "@lingui/core/macro";
import LoadingSpinner from "@/shared/components/Loader/Loader";

export default async function ExpensesTableLoading() {
  const i18n = await initLingui();
  return <LoadingSpinner message={t(i18n)`Loading expenses...`} />;
}
