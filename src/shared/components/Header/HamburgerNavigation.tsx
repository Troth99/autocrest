"use client";

import { useState, type MouseEvent } from "react";
import { Trans, useLingui } from "@lingui/react/macro";
import { AppUser } from "@/shared/types/currentUser";
import {
    Sheet,
    SheetTrigger,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetClose,
} from "@/shared/components/ui/sheet";
import { Menu, Compass, Route, CircleHelp, Mail, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import GarageHeaderTools from "@/features/garage/components/garrage-header/GarageHeaderTools";
import UserMenu from "@/shared/components/Header/UserMenu/UserMenu";
import InstallAppButton from "@/shared/components/Header/InstallAppButton";

export default function HamburgerNavigation({ user }: { user: AppUser | null }) {
    const { t } = useLingui();
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    function handleNavigationClick(event: MouseEvent<HTMLDivElement>) {
        if (event.target instanceof Element && event.target.closest("a[href]")) {
            setIsOpen(false);
        }
    }

    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger
                aria-label={t`Open navigation menu`}
                className="rounded-lg p-2 md:hidden"
            >
                <Menu aria-hidden="true" className="size-6" />
            </SheetTrigger>

            <SheetContent
                side="right"
                closeLabel={t`Close navigation menu`}
                className="header-mobile-menu"
                onClick={handleNavigationClick}
            >
                <SheetHeader className="border-b border-line p-6 pr-14">
                    <div className="flex items-center gap-3">
                        <Image src="/icon-192.png" alt="" width={40} height={40} className="rounded-xl" />
                        <div>
                            <SheetTitle className="text-lg font-semibold tracking-tight">AutoCrest</SheetTitle>
                            <p className="mt-0.5 text-xs text-muted"><Trans>Your garage, all in one place.</Trans></p>
                        </div>
                    </div>
                </SheetHeader>

                <nav aria-label={t`Mobile navigation`} className="flex flex-col gap-1.5 px-4">
                    <p className="px-3 pb-2 pt-2 text-[0.6875rem] font-semibold tracking-widest text-subtle uppercase"><Trans>Explore</Trans></p>
                    <SheetClose
                        nativeButton={false}
                        render={<Link href="/why-autocrest" className="header-mobile-link" aria-current={pathname.startsWith("/why-autocrest") ? "page" : undefined} />}
                    >
                        <span className="header-mobile-icon"><Compass aria-hidden="true" className="size-4" /></span>
                        <span className="flex-1"><Trans>Why AutoCrest</Trans></span>
                        <ChevronRight aria-hidden="true" className="size-4 opacity-40" />
                    </SheetClose>
                    <SheetClose
                        nativeButton={false}
                        render={<Link href="/how-it-works" className="header-mobile-link" aria-current={pathname.startsWith("/how-it-works") ? "page" : undefined} />}
                    >
                        <span className="header-mobile-icon"><Route aria-hidden="true" className="size-4" /></span>
                        <span className="flex-1"><Trans>How it works</Trans></span>
                        <ChevronRight aria-hidden="true" className="size-4 opacity-40" />
                    </SheetClose>
                    <SheetClose
                        nativeButton={false}
                        render={<Link href="/help" className="header-mobile-link" aria-current={pathname.startsWith("/help") ? "page" : undefined} />}
                    >
                        <span className="header-mobile-icon"><CircleHelp aria-hidden="true" className="size-4" /></span>
                        <span className="flex-1"><Trans>Help</Trans></span>
                        <ChevronRight aria-hidden="true" className="size-4 opacity-40" />
                    </SheetClose>
                    <SheetClose
                        nativeButton={false}
                        render={<Link href="/contacts" className="header-mobile-link" aria-current={pathname.startsWith("/contacts") ? "page" : undefined} />}
                    >
                        <span className="header-mobile-icon"><Mail aria-hidden="true" className="size-4" /></span>
                        <span className="flex-1"><Trans>Contacts</Trans></span>
                        <ChevronRight aria-hidden="true" className="size-4 opacity-40" />
                    </SheetClose>
                </nav>
                <div className="px-4">
                    <InstallAppButton />
                </div>
                {user && (
                    <div className="mx-4 mt-auto flex flex-col gap-4 border-t border-line py-5">
                        <div className="grid grid-cols-[1fr_auto] items-center gap-3 [&>a]:col-span-2">
                            <GarageHeaderTools />
                        </div>
                        <div className="flex items-center gap-3 border-t border-line pt-4">
                            <UserMenu
                                username={user.username || t`Account`}
                                email={user.email ?? ""}
                                avatarUrl={user.avatarUrl || null}
                            />
                            <div className="min-w-0">
                                <p className="truncate text-sm font-medium text-text-primary">
                                    {user.username || t`Account`}
                                </p>
                                <p className="truncate text-xs text-muted">{user.email}</p>
                            </div>
                        </div>
                    </div>
                )}
                {!user && (
                    <div className="mx-4 mt-auto flex flex-col gap-3 border-t border-line py-5">
                        <p className="text-sm font-semibold text-text-primary"><Trans>Create your garage</Trans></p>
                        <p className="-mt-1 text-xs leading-5 text-muted"><Trans>Keep your vehicles and their history together.</Trans></p>
                        <SheetClose
                            nativeButton={false}
                            render={<Link href="/login" className="button-secondary button-base px-4 py-3 text-sm" />}
                        >
                            <Trans>Sign in</Trans>
                        </SheetClose>

                        <SheetClose
                            nativeButton={false}
                            render={
                                <Link
                                    href="/register"
                                    className="button-primary button-base px-4 py-2.5 text-sm shadow-none"
                                />
                            }
                        >
                            <Trans>Start your garage</Trans>
                        </SheetClose>
                    </div>
                )}
            </SheetContent>
        </Sheet>
    );
}
