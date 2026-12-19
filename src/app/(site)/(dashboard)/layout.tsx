import { requireVerifiedSession } from "@/features/auth/services/session.service";
import AccountNavigation from "@/shared/components/AccountNavigation/AccountNavigation";

export default async function IsDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireVerifiedSession();
  return (
    <div className="flex w-full flex-1 flex-col lg:flex-row">
      <AccountNavigation />
      <div className="min-h-[calc(100dvh-4rem)] min-w-0 flex-1 pb-24">
        {children}
      </div>
    </div>
  );
}
