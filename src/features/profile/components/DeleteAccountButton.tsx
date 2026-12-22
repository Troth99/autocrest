"use client";

import { useLingui } from "@lingui/react/macro";
import { useFormStatus } from "react-dom";
import { Button } from "@/shared/components/ui/button";

type Props = {
  isConfirmed: boolean;
};

export default function DeleteAccountButton({ isConfirmed }: Props) {
  const { t } = useLingui();
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      variant="destructive"
      disabled={pending || !isConfirmed}
      className="cursor-pointer"
    >
      {pending ? t`Deleting...` : t`Delete permanently`}
    </Button>
  );
}
