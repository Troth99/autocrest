import { redirectAuthenticatedUser } from "@/features/auth/services/session.service";
import "@/features/auth/styles/components.css";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await redirectAuthenticatedUser();
  return <>{children}</>;
}
