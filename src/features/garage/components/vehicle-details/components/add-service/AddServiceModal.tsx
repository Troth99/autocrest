"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import Modal from "@/shared/components/Modal/Modal";

export default function AddServiceModal({
    children,
}: {
    children: ReactNode;
}) {
    const router = useRouter();

    function handleClose() {
        router.back();
    }

    return (
        <Modal
            isOpen
            onClose={handleClose}
            title="Add car service"
            popupProps={{
                className:
                    "modal-position w-[calc(100%-2rem)] max-h-[calc(100dvh-2rem)] max-w-4xl overflow-y-auto rounded-2xl border border-line bg-background p-6 text-text-primary",
            }}
        >
            {children}
        </Modal>
    );
}