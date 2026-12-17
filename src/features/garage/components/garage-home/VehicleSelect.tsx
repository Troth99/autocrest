"use client";
import { Trans, useLingui } from "@lingui/react/macro";

import Link from "next/link";
import { CarFront, Check, ChevronDown } from "lucide-react";
import type { Vehicle } from "@/features/garage/types/vehicle";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";

type Props = {
    vehicles: Vehicle[];
    selectedVehicle: Vehicle;
    query?: string;
};

export default function VehicleSelect({
    vehicles,
    selectedVehicle,
    query = "",
}: Props) {
  const { t } = useLingui();
    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                aria-label={t`Choose vehicle`}
                className="button-base panel-card max-w-full cursor-pointer gap-3 rounded-xl px-4 py-2.5 text-text-primary hover:translate-y-0 hover:border-accent"
            >
                <CarFront className="size-5 shrink-0" aria-hidden="true" />

                <span className="min-w-0 text-left">
                    <span className="block text-xs font-medium text-muted"><Trans>Your vehicle</Trans></span>
                    <span className="block max-w-44 truncate text-base">
                        {selectedVehicle.make} {selectedVehicle.model}
                    </span>
                </span>

                {selectedVehicle.isPrimary && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent px-2 py-1 text-xs font-semibold text-ink">
                        <Check className="size-3.5" aria-hidden="true" />
                        <Trans>Primary</Trans>
                    </span>
                )}

                <ChevronDown className="size-5 shrink-0" aria-hidden="true" />
            </DropdownMenuTrigger>

            <DropdownMenuContent
                align="start"
                sideOffset={8}
                className="w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-line p-2"
            >
                {vehicles.map((vehicle) => (
                    <DropdownMenuItem
                        key={vehicle.id}
                        
                        render={
                            <Link
                                href={{
                                    pathname: "/garrage",
                                    query: query ? { q: query, vehicle: vehicle.id } : { vehicle: vehicle.id },
                                }}
                                scroll={false}
                                aria-current={vehicle.id === selectedVehicle.id ? "true" : undefined}
                            />
                        }
                        className={`cursor-pointer gap-3 rounded-xl px-3 py-3 ${vehicle.id === selectedVehicle.id ? "bg-info-soft" : ""}`}
                    >
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-line">
                            <CarFront className="size-5" aria-hidden="true" />
                        </span>

                        <div className="min-w-0 flex-1">
                            <p className="truncate font-medium">
                                {vehicle.make} {vehicle.model}
                            </p>

                            <p className="mt-1 text-xs text-muted">
                                {vehicle.plate}
                            </p>
                        </div>

                        {vehicle.isPrimary && (
                            <span className="shrink-0 rounded-full bg-accent px-2 py-1 text-[11px] font-semibold text-ink">
                                <Trans>Primary</Trans>
                            </span>
                        )}

                        {vehicle.id === selectedVehicle.id && (
                            <>
                                <Check className="size-4 text-info" aria-hidden="true" />
                                <span className="sr-only"><Trans>Selected</Trans></span>
                            </>
                        )}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
