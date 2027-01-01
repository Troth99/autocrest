import { initLingui } from "@/shared/lib/i18n/server";
import { msg } from "@lingui/core/macro";
import AddServiceModal from "@/features/garage/components/vehicle-details/components/add-service/AddServiceModal";

export default async function AddServiceModalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);

  return <AddServiceModal vehicleId={id} title={t(msg`Add car service`)} />;
}
