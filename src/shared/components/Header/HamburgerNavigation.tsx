"use client";

import { useState, type MouseEvent } from "react";
import { AppUser } from "@/shared/types/currentUser";
import {
    Sheet,
    SheetTrigger,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetClose,
} from "@/shared/components/ui/sheet";
import { Menu } from "lucide-react";
import Link from "next/link";
import GarageHeaderTools from "@/features/garage/components/garrage-header/GarageHeaderTools";
import UserMenu from "@/shared/components/Header/UserMenu/UserMenu";

export default function HamburgerNavigation({ user }: { user: AppUser | null }) {
    const [isOpen, setIsOpen] = useState(false);

    function handleNavigationClick(event: MouseEvent<HTMLDivElement>) {
        if (event.target instanceof Element && event.target.closest("a[href]")) {
            setIsOpen(false);
        }
    }

    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger
                aria-label="Open navigation menu"
                className="rounded-lg p-2 md:hidden"
            >
                <Menu aria-hidden="true" className="size-6" />
            </SheetTrigger>

            <SheetContent
                side="right"
                className="overflow-y-auto"
                onClick={handleNavigationClick}
            >
                <SheetHeader>
                    <SheetTitle>Navigation</SheetTitle>
                </SheetHeader>

                <nav aria-label="Mobile navigation" className="flex flex-col gap-2 px-4">

                    <SheetClose
                        nativeButton={false}
                        render={<Link href="/why-autocrest" className="header-nav-link" />}>
                        Why AutoCrest
                    </SheetClose>

                    <SheetClose
                        nativeButton={false}
                        render={<Link href="/how-it-works" className="header-nav-link" />}>
                        How it works
                    </SheetClose>

                    <SheetClose
                        nativeButton={false}
                        render={<Link href="/help" className="header-nav-link" />}>
                        Help
                    </SheetClose>

                    <SheetClose
                        nativeButton={false}
                        render={<Link href="/contacts" className="header-nav-link" />}>
                        Contacts
                    </SheetClose>
                </nav>
                {user && (
                    <div className="mx-4 flex flex-col gap-4 border-t border-line py-4">
                        <div className="grid grid-cols-[1fr_auto] items-center gap-3 [&>a]:col-span-2">
                            <GarageHeaderTools />
                        </div>
                        <div className="flex items-center gap-3 border-t border-line pt-4">
                            <UserMenu
                                username={user.username || "Account"}
                                email={user.email ?? ""}
                                avatarUrl={user.avatarUrl || null}
                            />
                            <div className="min-w-0">
                                <p className="truncate text-sm font-medium text-text-primary">
                                    {user.username || "Account"}
                                </p>
                                <p className="truncate text-xs text-muted">{user.email}</p>
                            </div>
                        </div>
                    </div>
                )}
                {!user && (
                    <div className="mx-4 flex flex-col gap-3 border-t border-line py-4">
                        <SheetClose
                            nativeButton={false}
                            render={<Link href="/login" className="header-nav-link" />}
                        >
                            Sign in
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
                            Start your garage
                        </SheetClose>
                    </div>
                )}
            </SheetContent>
        </Sheet>
    );
}
