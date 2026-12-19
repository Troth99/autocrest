"use client";
import { Trans } from "@lingui/react/macro";

import { ChevronDown, Plus } from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";

export default function AddVehicleButton() {
  const router = useRouter();

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        // Prepare the selected vehicle type before navigation.
        onPointerEnter={() => router.prefetch("/vehicles/add-vehicle?type=car")}
        onFocus={() => router.prefetch("/vehicles/add-vehicle?type=car")}
        className="action-button cursor-pointer"
      >
        <Plus className="size-4" aria-hidden="true" />
        <Trans>Add vehicle</Trans>
        <ChevronDown className="size-4" aria-hidden="true" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start" sideOffset={8} className="w-64">
        <DropdownMenuItem
          render={<Link href="/vehicles/add-vehicle?type=car" prefetch />}
          className="cursor-pointer px-4 py-2.5"
        >
          <Trans>Car</Trans>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="my-1" />
        <DropdownMenuItem disabled className="cursor-pointer px-4 py-2.5">
          <Trans>Motorcycle</Trans>
          <span className="ml-auto text-xs text-muted">
            <Trans>Coming soon</Trans>
          </span>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="my-1" />
        <DropdownMenuItem disabled className="cursor-pointer px-4 py-2.5">
          <Trans>ATV</Trans>
          <span className="ml-auto text-xs text-muted">
            <Trans>Coming soon</Trans>
          </span>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="my-1" />
        <DropdownMenuItem disabled className="cursor-pointer px-4 py-2.5">
          <Trans>Van</Trans>
          <span className="ml-auto text-xs text-muted">
            <Trans>Coming soon</Trans>
          </span>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="my-1" />
        <DropdownMenuItem disabled className="cursor-pointer px-4 py-2.5">
          <Trans>Truck</Trans>
          <span className="ml-auto text-xs text-muted">
            <Trans>Coming soon</Trans>
          </span>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="my-1" />
        <DropdownMenuItem disabled className="cursor-pointer px-4 py-2.5">
          <Trans>Camper</Trans>
          <span className="ml-auto text-xs text-muted">
            <Trans>Coming soon</Trans>
          </span>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="my-1" />
        <DropdownMenuItem disabled className="cursor-pointer px-4 py-2.5">
          <Trans>Trailer</Trans>
          <span className="ml-auto text-xs text-muted">
            <Trans>Coming soon</Trans>
          </span>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="my-1" />
        <DropdownMenuItem disabled className="cursor-pointer px-4 py-2.5">
          <Trans>Other</Trans>
          <span className="ml-auto text-xs text-muted">
            <Trans>Coming soon</Trans>
          </span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
