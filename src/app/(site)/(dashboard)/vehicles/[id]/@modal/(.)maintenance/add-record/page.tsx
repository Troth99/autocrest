import { initLingui } from "@/shared/lib/i18n/server";
import { msg } from "@lingui/core/macro";
import AddService from "@/features/garage/components/vehicle-details/components/add-service/AddServices";
import Modal from "@/shared/components/Modal/Modal";


export default async function AddServiceModalPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const i18n = await initLingui();
  const t = i18n._.bind(i18n);

    return (
        <Modal
            isOpen
            title={t(msg`Add car service`)}
            popupProps={{
                className:
                    "modal-position h-dvh w-full max-w-4xl overflow-y-auto bg-background p-4 text-text-primary sm:h-auto sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)] sm:rounded-2xl sm:border sm:border-line sm:p-6",
            }}
        >
            <AddService vehicleId={id} inModal />
        </Modal>
    );
}
