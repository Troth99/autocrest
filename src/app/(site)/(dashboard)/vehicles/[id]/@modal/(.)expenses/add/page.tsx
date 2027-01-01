import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import AddExpenseModal from "@/features/garage/components/vehicle-details/components/add-expense/AddExpenseModal";
import { getExpenseReturnHref } from "@/features/garage/utils/expense-filter-params";

export default async function AddServiceModalPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  const { id } = await params;

  return (
    <AddExpenseModal
      vehicleId={id}
      title={t(msg`Add expense`)}
      returnHref={getExpenseReturnHref(id, await searchParams)}
    />
  );
}
