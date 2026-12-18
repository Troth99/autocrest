"use client";
import { useLingui } from "@lingui/react/macro";

import { useFormStatus } from "react-dom";
import { Button } from "@/shared/components/ui/button";

export default function SendResetLinkButton() {
  const { t } = useLingui();
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      className="button-base button-primary h-12 cursor-pointer"
    >
      {pending ? t`Sending link...` : t`Send reset link`}
    </Button>
  );
}
