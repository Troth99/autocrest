import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ExpensesLink({ vehicleId }: { vehicleId: string }) {
    return (
        <Link
            href={`/vehicles/${vehicleId}/expenses`}
            scroll={false}
            className="button-base button-secondary mt-5 w-full gap-2 border-border-input bg-panel px-4 py-3 text-sm shadow-sm dark:border-line sm:w-auto"
        >
            View all expenses <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
    );
}
