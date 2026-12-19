"use client";

import Link from "next/link";
import { Trans, useLingui } from "@lingui/react/macro";
import { Button } from "@/shared/components/ui/button";
import { PasswordField } from "./PasswordField";
import { FieldError } from "@/shared/components/FieldError/FieldError";
import useRegisterForm from "@/features/auth/hooks/useRegisterForm";

export default function RegisterForm() {
  const { t } = useLingui();
  const { formAction, errors, isSubmitting } = useRegisterForm();

  return (
    <section className="auth-form-card" aria-labelledby="register-title">
      <div className="mb-7">
        <span className="eyebrow">
          <Trans>AUTOCREST ACCOUNT</Trans>
        </span>
        <h1 id="register-title" className="auth-form-title">
          <Trans>
            Create your <span className="text-accent-text">account</span>
          </Trans>
        </h1>
        <p className="mt-3.5 text-[0.9375rem] leading-[1.55] text-muted">
          <Trans>
            Keep your vehicles, service history, and maintenance plans in one
            place.
          </Trans>
        </p>
      </div>

      <form
        className="grid gap-4"
        action={formAction}
        // Keep entered values when validation or authentication fails.
        onReset={(event) => event.preventDefault()}
      >
        <div className="grid gap-2">
          <label className="field-label" htmlFor="username">
            <Trans>Username</Trans>
          </label>
          <input
            id="username"
            type="text"
            placeholder={t`yourname`}
            autoComplete="username"
            minLength={3}
            className="form-input"
            name="username"
            disabled={isSubmitting}
          />
          <FieldError message={errors.username} />
        </div>

        <div className="grid gap-2">
          <label className="field-label" htmlFor="email">
            <Trans>Email address</Trans>
          </label>
          <input
            id="email"
            type="email"
            placeholder={t`you@example.com`}
            autoComplete="email"
            className="form-input"
            name="email"
            disabled={isSubmitting}
          />
          <FieldError message={errors.email} />
        </div>

        <PasswordField
          id="password"
          label={t`Password`}
          autoComplete="new-password"
          error={errors.password}
          name="password"
          disabled={isSubmitting}
        />
        <PasswordField
          id="confirm-password"
          label={t`Confirm Password`}
          autoComplete="new-password"
          error={errors.confirmPassword}
          name="confirmPassword"
          disabled={isSubmitting}
        />

        <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-[1.45] text-muted">
          <input
            className="mt-px size-4 accent-accent"
            name="terms"
            disabled={isSubmitting}
            type="checkbox"
            required
          />
          <span>
            <Trans>I agree to the Terms and Privacy Policy.</Trans>
          </span>
        </label>

        <Button
          className="button-base mt-1 h-auto w-full px-4 py-3.5 text-sm cursor-pointer"
          type="submit"
          size="lg"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <Trans>Creating account...</Trans>
          ) : (
            <Trans>Create account</Trans>
          )}
        </Button>
      </form>

      <p className="mt-5 text-center text-[0.8125rem] text-muted">
        <Trans>Already have an account?</Trans>{" "}
        <Link
          href="/login"
          className="font-semibold text-info hover:text-info-strong"
        >
          <Trans>Sign in</Trans>{" "}
        </Link>
      </p>
    </section>
  );
}
