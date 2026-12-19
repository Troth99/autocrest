"use client";

import { Trans, useLingui } from "@lingui/react/macro";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { FieldError } from "@/shared/components/FieldError/FieldError";
import { useState, type ComponentPropsWithoutRef, type ReactNode } from "react";

type PasswordFieldProps = ComponentPropsWithoutRef<"input"> & {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
};

export function PasswordField({
  id,
  label,
  error,
  hint = <Trans>At least 8 characters</Trans>,
  ...props
}: PasswordFieldProps) {
  const { t } = useLingui();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="grid gap-2">
      <div className="field-row">
        <label htmlFor={id}>{label}</label>
        {hint && <span className="field-hint">{hint}</span>}
      </div>
      <div className="relative">
        <input
          id={id}
          type={showPassword ? "text" : "password"}
          placeholder={t`Create a strong password`}
          autoComplete="new-password"
          className="form-input pr-12"
          {...props}
          aria-invalid={Boolean(error) || props["aria-invalid"]}
          aria-describedby={error ? `${id}-error` : props["aria-describedby"]}
        />
        <Button
          type="button"
          tabIndex={-1}
          variant="ghost"
          size="icon"
          aria-label={showPassword ? t`Hide password` : t`Show password`}
          onClick={() => setShowPassword((visible) => !visible)}
          className="absolute right-1 bottom-2.5 top-auto cursor-pointer"
        >
          {showPassword ? <EyeOff /> : <Eye />}
        </Button>
      </div>
      {error && (
        <div id={`${id}-error`} role="alert">
          <FieldError message={error} />
        </div>
      )}
    </div>
  );
}
